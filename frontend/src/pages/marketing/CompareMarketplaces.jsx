import React from "react";
import { IMG } from "@/components/marketing/images";
import { InfoBlock, InfoCtas, InfoShell, NOT_CARGO_ONE } from "@/components/marketing/InfoPage";

const ROWS = [
  ["CargoOne", "Bid Jobs, Fixed Price Jobs, ASAP Transport and ASAP Recovery", "Courier, man and van, removals, large items, pallets, vehicle transport and recovery", "Booking fee by card; driver's price paid to the driver on delivery"],
  ["Shiply", "Post your job and transport providers bid", "Removals, furniture, vehicles and other goods", "-"],
  ["uShip", "Post your shipment and providers send quotes", "-", "Booking deposit online; balance paid to the provider"],
  ["AnyVan", "Get a price online and book; specialist jobs can receive quotes", "Removals, furniture, man and van, vehicles and more", "-"],
  ["Compare the Man and Van", "Request quotes from movers and book online", "House moves, furniture delivery, student and storage moves", "-"],
  ["Clicktrans", "Post your job free and transport companies send quotes", "Removals, cars, motorcycles and other goods", "-"],
  ["Delivery Quote Compare", "Request quotes from transport providers and accept the one you choose", "Vehicles, furniture and general deliveries", "-"],
];
const DIFF = [
  "Choose how you book: receive offers, set your own price, or book ASAP",
  "ASAP Recovery for breakdowns and non-runners",
  "Book 24/7",
  "Document-checked drivers",
  "Post your job free",
];

export default function CompareMarketplaces() {
  return (
    <InfoShell
      seo={{ title: "Compare UK Transport Marketplaces: Shiply, uShip, AnyVan & More | CargoOne", description: "How CargoOne, Shiply, uShip, AnyVan, Clicktrans, Delivery Quote Compare and Compare the Man and Van work, side by side.", path: "/compare-transport-marketplaces", image: IMG.heroServices }}
      hero={{ bgImage: IMG.heroServices, eyebrow: "COMPARE", title: "Comparing UK transport marketplaces", subtitle: "How some of the best-known UK platforms work, side by side." }}
    >
      <InfoBlock testId="compare-intro">
        <p>There are several ways to book transport online in the UK. Here&apos;s how some of the best-known platforms work, so you can pick what suits your job.</p>
        <div className="overflow-x-auto rounded-[16px] border border-[#E5E7EB]">
          <table className="w-full min-w-[640px] text-left text-[14px]" data-testid="compare-table">
            <thead className="bg-[#F4F4F4] text-[#111111]">
              <tr>{["Platform", "How you book", "Services", "Payment"].map((h) => <th key={h} className="px-4 py-3 font-bold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r[0]} className="border-t border-[#E5E7EB] align-top">
                  {r.map((c, i) => <td key={i} className={`px-4 py-3 ${i === 0 ? "font-bold text-[#111111]" : ""}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[12px] text-[#6B7280]" data-testid="compare-disclaimer">
          Information about other platforms is based on their public websites, checked 30 November 2026. Their services and terms may change, so check their websites for current details. All trademarks belong to their owners.
        </p>
      </InfoBlock>
      <InfoBlock title="What's different about CargoOne" testId="compare-different" bg="#F4F4F4">
        <ul className="list-disc space-y-1 pl-5">{DIFF.map((d) => <li key={d}>{d}</li>)}</ul>
      </InfoBlock>
      <InfoBlock title="Not cargo.one" testId="compare-not-cargo-one">
        <p>{NOT_CARGO_ONE}</p>
        <InfoCtas asap={false} />
      </InfoBlock>
    </InfoShell>
  );
}
