import { jobAccess, jobDates, jobLoad, jobPrice, jobVehicleName, ukDate } from "../src/jobDisplay";

describe("job display helpers", () => {
  test("ukDate is day first", () => {
    expect(ukDate("2026-12-17")).toBe("17-12-2026");
    expect(ukDate("2026-12-17T23:30:00.000Z")).toBe("17-12-2026");
    expect(ukDate("")).toBe("");
    expect(ukDate(null)).toBe("");
  });
  test("jobDates are empty for ASAP jobs", () => {
    const d = { collection_date: "2026-12-17", delivery_date: "2026-12-18" };
    expect(jobDates(d)).toEqual({ collection: "17-12-2026", delivery: "18-12-2026" });
    expect(jobDates({ ...d, service_timing: "asap" })).toEqual({ collection: "", delivery: "" });
    expect(jobDates(null)).toEqual({ collection: "", delivery: "" });
  });
  test("jobLoad shows cm and a singular item", () => {
    expect(jobLoad({ weight_kg: 36, item_count: 1, dimensions_l_m: 0.6, dimensions_w_m: 0.595, dimensions_h_m: 1.2 }))
      .toEqual({ weight: "36 kg", items: "1 item", size: "60 × 59.5 × 120 cm" });
    expect(jobLoad({ item_count: 3 })).toEqual({ weight: "", items: "3 items", size: "" });
  });
  test("jobPrice says Max only when the customer set one", () => {
    expect(jobPrice({ pricing_type: "fixed", fixed_price: 90 })).toEqual({ amount: 90, text: "£90.00", label: "Fixed" });
    expect(jobPrice({ pricing_type: "bidding", max_budget: 200, suggested_price: 129.8 }).label).toBe("Max");
    expect(jobPrice({ pricing_type: "bidding", max_budget: null, suggested_price: 129.8 }))
      .toEqual({ amount: 129.8, text: "£129.80", label: "Estimate" });
    expect(jobPrice({ pricing_type: "bidding" })).toEqual({ amount: null, text: "—", label: "No estimate" });
  });
  test("jobAccess hides the parking note until paid", () => {
    const job = { access: { pickup_floor: 2, pickup_lift: false, dropoff_floor: 0, dropoff_lift: false, parking: "Bay 4" } };
    expect(jobAccess(job, true)).toEqual({ pickup: "Floor 2, no lift", dropoff: "Ground floor", parking: "Bay 4" });
    expect(jobAccess(job, false).parking).not.toContain("Bay 4");
    expect(jobAccess({ access: { pickup_lift: false, dropoff_lift: true } }, false))
      .toEqual({ pickup: "", dropoff: "Lift available", parking: "" });
    expect(jobAccess({}, true)).toEqual({ pickup: "", dropoff: "", parking: "" });
  });
  test("jobVehicleName never shows a raw code", () => {
    expect(jobVehicleName({ vehicle_required: "7_5_tonne" }, { "7_5_tonne": "7.5 Tonne Lorry" })).toBe("7.5 Tonne Lorry");
    expect(jobVehicleName({ vehicle_required: "7_5_tonne" }, {})).toBe("7.5 Tonne");
    expect(jobVehicleName({ recommended_vehicle: "Small Van" }, {})).toBe("Small Van");
  });
});
