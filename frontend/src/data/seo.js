// Data for /services/{slug} landing pages. Copy is original; no prices, ratings or volume claims.
export const SERVICE_PAGES = [
  {
    slug: "man-and-van",
    seoTitle: "Man and Van Prices UK 2027 | Free Quotes | CargoOne",
    seoDescription: "See what shapes your man and van price: van size, loading help, distance and access. Post your job free and compare driver prices.",
    name: "Man and Van",
    image: "single_items",
    intro:
      "CargoOne is a UK marketplace for man and van jobs: post your job free, compare prices from local drivers on Bid Jobs, or book a fixed price. Ideal for a few boxes to a new flat, a sofa from a showroom or a run to the tip.",
    moves: ["Small flat and student moves", "Single bulky items like sofas, beds and fridges", "Boxes, suitcases and storage unit runs", "Shop and showroom collections", "Office kit and IT equipment", "Clear-outs and recycling centre runs"],
    vehicles: ["Small Van", "Short Wheelbase Van", "Long Wheelbase Van", "Luton Van"],
    related: ["furniture-delivery", "house-removals", "marketplace-collection"],
    faqs: [
      { q: "Will the driver help with loading?", a: "Tell us when you post the job. You can say whether you'll load yourself, want the driver to help, or need a second person, and drivers see this before they take the job." },
      { q: "How big a van do I need?", a: "Describe the items and we suggest a suitable vehicle. As a rough guide, a few boxes and a chair fit a small van, while a one-bedroom flat usually needs a large van or Luton." },
      { q: "Can I book a man and van for today?", a: "Yes. Choose ASAP to have your job offered to nearby available drivers straight away, or pick a date and time if you want to plan ahead." },
      { q: "Do I need to be there at both ends?", a: "Someone should be at pickup and drop-off to hand over and receive the items. You can add contact details for another person if you can't be there yourself." },
      { q: "What if my items don't fit?", a: "List your items as accurately as you can, including anything heavy or awkward. If something changes, message your driver in the app before they set off." },
    ],
  },
  {
    slug: "furniture-delivery",
    seoTitle: "Furniture Courier UK | CargoOne Furniture",
    seoDescription: "Furniture couriers send you their quotes for your sofa, wardrobe or flat-pack. Post your job free, compare prices and book 24/7.",
    name: "Furniture Delivery",
    image: "furniture",
    intro:
      "CargoOne is a UK transport marketplace where you post your furniture delivery job free and drivers send their price, or you book a fixed price. From a single wardrobe to a corner sofa or full dining set, moved through doorways and up stairs.",
    moves: ["Sofas, corner sofas and armchairs", "Beds, mattresses and headboards", "Wardrobes, drawers and sideboards", "Dining tables and chairs", "Flat-pack furniture from retail stores", "Antique and vintage pieces"],
    vehicles: ["Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift"],
    related: ["man-and-van", "marketplace-collection", "house-removals"],
    faqs: [
      { q: "Can the driver take furniture upstairs?", a: "Yes, if you say so in the job. Add the floor, whether there's a lift, and any tight stairways so drivers can plan the right help." },
      { q: "Will my furniture be protected?", a: "Mark fragile or valuable pieces in the job and say if you need blankets or wrapping. Drivers see this before they accept, so they can come prepared." },
      { q: "Can you collect from a shop or warehouse?", a: "Yes. Add the store's address and any collection reference. Many customers use CargoOne to bring home items they've bought in store." },
      { q: "Do you assemble or dismantle furniture?", a: "Assembly isn't included as standard. If an item needs to be taken apart to fit through a door, it's best to do this before the driver arrives." },
      { q: "How do I know when it's delivered?", a: "You can follow the driver live on the map, and they upload photo proof of delivery when the job is done." },
    ],
  },
  {
    slug: "same-day-courier",
    seoTitle: "Same Day Courier & Delivery UK | Book 24/7 | CargoOne",
    seoDescription: "Book a same day courier online, 24/7, 365 days a year. Use ASAP Transport for urgent jobs, or post a Bid Job free and compare prices.",
    name: "Same Day Courier",
    image: "same_day",
    intro:
      "CargoOne is a UK transport marketplace for same day courier jobs: post an ASAP job and it's offered to available drivers near the pickup, 24/7. One driver, one job, straight from A to B with no depot stops.",
    moves: ["Urgent documents and contracts", "Spare parts for a breakdown or job site", "Samples and prototypes", "Forgotten items and personal belongings", "Medical and lab supplies (non-hazardous)", "Last-minute event and shop stock"],
    vehicles: ["Motorcycle Courier", "Small Van", "Short Wheelbase Van", "Long Wheelbase Van"],
    related: ["parcel-delivery", "pallet-delivery", "man-and-van"],
    faqs: [
      { q: "How quickly will a driver be assigned?", a: "ASAP jobs are offered to nearby online drivers as soon as you pay the deposit. You'll see when a driver accepts, and then their live location on the way to you." },
      { q: "Is it a direct delivery?", a: "Yes. Your driver goes straight from pickup to drop-off with your items, rather than via a sorting depot." },
      { q: "Can I send something long distance on the same day?", a: "Yes, as long as the journey can be completed within the day. The quote takes the distance into account." },
      { q: "What can't I send?", a: "We don't carry illegal, dangerous or hazardous goods, cash or live animals. If you're unsure, contact support before you book." },
      { q: "How will I know it arrived?", a: "The driver uploads photo proof of delivery and you get a notification as soon as the job is complete." },
    ],
  },
  {
    slug: "house-removals",
    seoTitle: "Compare Removal Quotes | House Removals UK | CargoOne",
    seoDescription: "Compare house removal quotes from UK drivers. Post your move free, get prices from removal drivers and choose the one that suits you.",
    name: "House Removals",
    image: "house_moves",
    intro:
      "CargoOne is a UK marketplace for house removals: post your move free and compare prices from removal drivers on Bid Jobs, or book a fixed price. From a studio flat to a family house, on your moving day or at short notice.",
    moves: ["Studio, flat and house moves", "Furniture, white goods and appliances", "Boxed belongings and wardrobes", "Garden furniture and equipment", "Moves into and out of storage", "Part-loads and partial moves"],
    vehicles: ["Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift", "7.5 Tonne Lorry"],
    related: ["furniture-delivery", "man-and-van", "car-transport"],
    faqs: [
      { q: "How far in advance should I book?", a: "Book as soon as you know your moving date to get the most choice of drivers. Short-notice moves are possible too, depending on who's available." },
      { q: "How many helpers will come?", a: "Say how many people you need when you post the job. Drivers can see this before they accept, so you get someone who can bring the help you asked for." },
      { q: "Should I pack before the driver arrives?", a: "Yes. Have everything boxed and ready to go, with fragile boxes labelled, to keep the move quick and safe." },
      { q: "Can you move me to another city?", a: "Yes. We handle local and long-distance moves across the UK, and the quote reflects the journey." },
      { q: "What happens if there's a problem on the day?", a: "You can message your driver in the app, and our support team can help if anything goes wrong." },
    ],
  },
  {
    slug: "car-transport",
    seoTitle: "Car Transport UK | CargoOne Vehicles",
    seoDescription: "Car transport drivers send you their quotes for your job. Post free, compare prices and choose your driver. Book 24/7.",
    name: "Car Transport",
    image: "vehicles",
    heroImage: "/images/car-transporter-hero.webp",
    intro:
      "CargoOne is a UK transport marketplace where you post your car transport job free and drivers send their price, or you book a fixed price or ASAP. Move a car after buying online, for a dealer transfer, or get a non-runner home, 24/7.",
    recovery247: true,
    moves: ["Cars bought online or at auction", "Dealer-to-dealer transfers", "Classic and project cars", "Non-runners and SORN vehicles", "Cars going to or from storage", "Small vans and 4x4s"],
    vehicles: ["Car Transporter", "Enclosed Trailer Van", "Light Recovery Van", "Pickup Recovery", "3.5T Recovery Truck", "7.5T Recovery Truck", "10–18T Recovery", "Heavy Recovery / Lowloader"],
    related: ["vehicle-recovery", "motorbike-transport", "boat-transport"],
    faqs: [
      { q: "Does the car need to be driveable?", a: "No. Tell us if it's a non-runner, has flat tyres or no keys, so drivers bring the right equipment such as a winch." },
      { q: "Can I book car transport at night or at the weekend?", a: "Yes. You can book 24/7, every day of the year, and ASAP jobs go to drivers available around the clock near the pickup." },
      { q: "Can you collect from a dealer or auction house?", a: "Yes. Add the collection address and any release reference or paperwork the site needs to hand the car over." },
      { q: "What details do I need to give?", a: "The make and model, whether it runs, its rough size, and any access restrictions at pickup or drop-off." },
      { q: "Can I track the car?", a: "Yes. Once the driver sets off you can follow them on the map, and you'll get photo proof at delivery." },
    ],
  },
  {
    slug: "vehicle-recovery",
    seoTitle: "Vehicle Recovery UK | ASAP Recovery 24/7 | CargoOne",
    seoDescription: "Broken down or need a non-runner moved? Book ASAP Recovery 24/7, or post a Bid Job free and compare recovery drivers' prices.",
    heroImage: "/images/recovery-truck-hero.webp",
    name: "Vehicle Recovery",
    image: "vans",
    intro:
      "CargoOne is a UK transport marketplace for vehicle recovery: post an ASAP Recovery job for urgent help, or a Bid Job or Fixed Price Job for a planned move, 24/7. Get a broken-down, damaged or non-running vehicle to a garage, home or scrapyard.",
    recovery247: true,
    moves: ["Breakdowns needing a tow to a garage", "Non-runners and project vehicles", "Accident-damaged cars", "Vans up to 3.5 tonnes", "Vehicles going for scrap or salvage", "Moves to and from MOT and repair shops"],
    vehicles: ["Light Recovery Van", "Pickup Recovery", "Motorcycle Recovery", "3.5T Recovery Truck", "7.5T Recovery Truck", "10–18T Recovery", "26T Recovery", "32T Recovery", "Heavy Recovery / Lowloader", "Heavy Articulated Recovery", "Heavy 6×4 / 8×4 Recovery", "Heavy Tractor Recovery", "Car Transporter"],
    related: ["car-transport", "motorbike-transport", "machinery-haulage"],
    faqs: [
      { q: "Can I get a recovery right now, day or night?", a: "Yes. Recovery can be booked 24/7, 365 days a year. Choose ASAP and your job goes to nearby recovery drivers who are online, and you can follow your driver live once one accepts." },
      { q: "Do I need to stay with the vehicle?", a: "If you can, yes. If you can't stay, add the location, how to access the vehicle and where the keys are." },
      { q: "Can you recover from a motorway?", a: "For safety, vehicles on a live motorway should first be moved by the official services. We can then collect from a safe place such as a recovery yard." },
      { q: "What if the wheels don't turn?", a: "Say so in the job. Drivers with winches or skates can then be matched to it." },
      { q: "Will I get proof of delivery?", a: "Yes. The driver uploads photos at drop-off so you have a record of the vehicle's condition when it arrived." },
    ],
  },
  {
    slug: "motorbike-transport",
    seoTitle: "Motorcycle Transport UK | CargoOne Motorbikes",
    seoDescription: "Motorbike transport made easy. Tell us about your bike and transport drivers send their quotes. Post free and compare prices.",
    name: "Motorbike Transport",
    image: "motorcycles",
    intro:
      "CargoOne is a UK transport marketplace where you post your motorbike transport job free and drivers send their price, or you book a fixed price or ASAP. Bikes, scooters and mopeds are strapped down on a suitable trailer or van, 24/7.",
    recovery247: true,
    moves: ["Road bikes and sports bikes", "Scooters and mopeds", "Off-road, trail and motocross bikes", "Classic and vintage motorcycles", "Non-running bikes", "Quad bikes"],
    vehicles: ["Motorcycle Recovery", "Motorcycle Trailer", "Enclosed Trailer Van", "Light Recovery Van", "Pickup Recovery"],
    related: ["car-transport", "vehicle-recovery", "marketplace-collection"],
    faqs: [
      { q: "How is the bike secured?", a: "Drivers strap the bike down so it stays upright and stable for the journey. Mention anything unusual about the bike so they come prepared." },
      { q: "Can you move a bike that doesn't run?", a: "Yes. Mention it in the job so the driver knows to bring a ramp or a second person to help load it." },
      { q: "Can you collect from a private seller?", a: "Yes. Add the seller's address and phone number, and make sure the sale is agreed before the driver arrives." },
      { q: "Do I need to remove luggage or accessories?", a: "It's best to remove loose items like top boxes or panniers, or say if they're staying on." },
      { q: "My bike has broken down. Can someone come now?", a: "You can book 24/7. Choose ASAP and the job goes to motorcycle recovery drivers available around the clock near you, or pick a date if it can wait." },
    ],
  },
  {
    slug: "pallet-delivery",
    seoTitle: "Pallet Delivery for Businesses UK | CargoOne",
    seoDescription: "Pallet delivery across the UK for businesses. Post your pallet job free, compare driver prices and track it live. Book 24/7.",
    name: "Pallet Delivery",
    image: "pallets",
    intro:
      "CargoOne is a UK transport marketplace where businesses post pallet delivery jobs free and drivers send their price, or book a fixed price. Send one pallet or a full load direct from collection to delivery, in a vehicle chosen for the size and weight.",
    moves: ["Standard UK and Euro pallets", "Half and quarter pallets", "Stock for shops and warehouses", "Building and trade materials", "Event and exhibition kit on pallets", "Multi-pallet business deliveries"],
    vehicles: ["Luton Van with Tail Lift", "Curtain Side Vehicle", "7.5 Tonne Lorry", "18 Tonne Lorry"],
    related: ["parcel-delivery", "machinery-haulage", "same-day-courier"],
    faqs: [
      { q: "Do I need a forklift at collection?", a: "Not always. If there's no forklift or loading bay, say so and choose a vehicle with a tail lift." },
      { q: "How should the pallet be prepared?", a: "Shrink-wrap the goods securely, keep them within the pallet's edges, and add the weight and height when you post the job." },
      { q: "Can you deliver pallets the same day?", a: "Yes, depending on vehicle availability near the pickup. Choose ASAP for urgent loads." },
      { q: "Is my pallet delivered directly?", a: "Yes. Your pallet goes straight from collection to delivery with one driver, rather than through a pallet network hub." },
      { q: "Can businesses book regular pallet runs?", a: "Yes. You can post jobs as often as you need. See our business page for more on using CargoOne for your company." },
    ],
  },
  {
    slug: "marketplace-collection",
    name: "Marketplace Collection",
    image: "auction_marketplace",
    intro:
      "Bought something on eBay, Facebook Marketplace, Gumtree or at an auction that you can't collect yourself? A local driver can pick it up and bring it to your door.",
    moves: ["Furniture from online sellers", "Appliances and white goods", "Bikes, gym equipment and garden items", "Auction lots and house-clearance buys", "Collectables and antiques", "Large items from private sellers"],
    vehicles: ["Small Van", "Short Wheelbase Van", "Long Wheelbase Van", "Luton Van"],
    related: ["furniture-delivery", "man-and-van", "motorbike-transport"],
    faqs: [
      { q: "Do I need to pay the seller first?", a: "Yes. Agree the sale and payment with the seller before the driver arrives. The driver only collects and delivers." },
      { q: "What information should I give?", a: "The seller's address and contact number, a description or photos of the item, and any collection times the seller has given you." },
      { q: "Can the driver check the item?", a: "The driver can take photos at collection so you can see the item before it's on its way. They can't test or inspect it for faults." },
      { q: "What if the seller isn't there?", a: "Your driver will try to contact the seller and keep you updated in the app. Always confirm a collection time with the seller first." },
      { q: "Can you collect from an auction house?", a: "Yes. Add the lot number and any collection reference the auction house needs." },
    ],
  },
  {
    slug: "parcel-delivery",
    seoTitle: "Send Parcels with UK Delivery & Courier Service | CargoOne",
    seoDescription: "Send parcels across the UK with CargoOne. Post your job free, compare courier prices and track your delivery live. Book 24/7.",
    name: "Parcel Delivery",
    image: "parcels",
    intro:
      "Send parcels and packages with a dedicated driver rather than a sorting network, so your item goes straight to its destination, today or on a date you choose.",
    moves: ["Boxes and packages", "Fragile parcels that need careful handling", "Business samples and returns", "Gifts and personal items", "Multiple parcels in one run", "Items that won't fit a standard courier size"],
    vehicles: ["Motorcycle Courier", "Small Van", "Short Wheelbase Van"],
    related: ["same-day-courier", "pallet-delivery", "marketplace-collection"],
    faqs: [
      { q: "Is my parcel delivered directly?", a: "Yes. The driver who collects your parcel delivers it, with no depot or sorting centre in between." },
      { q: "How should I package it?", a: "Use a sturdy box with enough padding for the contents, and seal it well. Add the size and weight when you post the job." },
      { q: "Can I send several parcels at once?", a: "Yes. List them all in one job, or post separate jobs for different addresses." },
      { q: "Can I send fragile items?", a: "Yes. Mark the job as fragile and package the item carefully. Drivers see this before they accept." },
      { q: "Will I get proof of delivery?", a: "Yes. The driver uploads a photo, and the recipient's signature where available, when the parcel is delivered." },
    ],
  },
  {
    slug: "boat-transport",
    seoTitle: "Boat Transport UK | CargoOne Boats",
    seoDescription: "Get your boat moved by road. Post your job free and boat transport drivers send their quotes. Compare prices and choose.",
    name: "Boat Transport",
    image: "boats",
    intro:
      "Move a small boat, dinghy, jet ski or boat on its own trailer between home, marina, storage or a boatyard, with a driver who has a suitable tow vehicle.",
    moves: ["Dinghies and small sailing boats", "RIBs and small motor boats", "Jet skis and personal watercraft", "Boats on their own road trailers", "Kayaks and canoes in bulk", "Moves to boatyards and storage"],
    vehicles: ["Flatbed Truck", "Recovery Truck", "Other (tow vehicle with trailer)"],
    related: ["car-transport", "machinery-haulage", "vehicle-recovery"],
    faqs: [
      { q: "Does the boat need its own trailer?", a: "If it's already on a road-legal trailer, a driver with a suitable tow vehicle can move it. If not, say so and describe the boat so a driver with the right equipment can take the job." },
      { q: "What details do you need?", a: "The boat's length, its approximate weight with the trailer, the pickup and drop-off locations, and any slipway or marina access details." },
      { q: "Can you collect from a marina?", a: "Yes. Add the marina's name and any booking or gate information the driver needs to get in." },
      { q: "Do I need to prepare the boat?", a: "Secure or remove loose items, covers and equipment, and check the trailer's lights and tyres are in working order." },
      { q: "Can I track the move?", a: "Yes. You can follow the driver live, and they'll upload photos when the boat is delivered." },
    ],
  },
  {
    slug: "machinery-haulage",
    seoTitle: "Machinery Transport UK | CargoOne Heavy Haulage",
    seoDescription: "Machinery transport for diggers, JCBs, dumpers and plant across the UK. Post your job free and compare heavy haulage drivers' prices. Book 24/7.",
    name: "Machinery Haulage",
    image: "machinery",
    intro:
      "Transport plant, machinery and heavy equipment between sites, depots and customers, on flatbed trucks, lorries or Hiab crane vehicles for loading.",
    moves: ["Mini diggers and small excavators", "Dumpers, rollers and compact plant", "Generators and compressors", "Workshop and factory machinery", "Agricultural equipment", "Access equipment and scissor lifts"],
    vehicles: ["Flatbed Truck", "Hiab Crane Vehicle", "7.5 Tonne Lorry", "18 Tonne Lorry"],
    related: ["pallet-delivery", "vehicle-recovery", "boat-transport"],
    faqs: [
      { q: "What information do you need for machinery?", a: "The make and model, weight, dimensions, and whether it can be driven or needs lifting on and off." },
      { q: "Can the driver load it with a crane?", a: "Yes, if you choose a vehicle with a crane. Say whether there's a forklift or crane on site, or if the driver needs to bring one." },
      { q: "Can you move machinery to a building site?", a: "Yes. Add any site rules, access times and a contact for the site manager so the delivery runs smoothly." },
      { q: "Is the load secured for the journey?", a: "Drivers are responsible for securing the load for the journey. Give accurate weight and dimensions so they can bring the right restraints." },
      { q: "Can you handle very large loads?", a: "For abnormal loads that need permits or escorts, contact us first so we can check what's possible." },
    ],
  },
];

export const SERVICE_BY_SLUG = Object.fromEntries(SERVICE_PAGES.map((s) => [s.slug, s]));

const PAY_FAQ = {
  q: "How do I pay?",
  a: "You pay CargoOne's booking fee by card through Stripe to confirm the booking. It's a percentage of the driver's price, tiered by job value, and you see it before you pay. The driver's price itself is paid directly to the driver on delivery.",
};

const cancelFaq = (what) => ({
  q: "Can I cancel?",
  a: `Before a driver accepts, you can cancel free of charge and your booking fee is refunded in full. After a driver accepts, you can still cancel in the app until ${what} collected. A cancellation fee (currently 20% of the booking fee) is kept and the rest goes back to your card, and the app shows the exact amounts before you confirm. Once ${what} collected, the booking can't be cancelled in the app, so contact support@cargoone.co.uk.`,
});

// Data for /how-it-works/{slug} booking-type pages. Copy mirrors how the app works today.
export const BOOKING_TYPES = [
  {
    slug: "bid-jobs",
    name: "Bid Jobs",
    image: "heroSeoBoxes",
    intro:
      "Post a scheduled job and let document-checked drivers send you their offers. Compare each driver's price, rating and reviews, then accept the one that suits you.",
    steps: [
      { title: "Post your job", body: "Add pickup, drop-off, a date and what you're moving. You can set a maximum budget if you want to." },
      { title: "Drivers send offers", body: "Document-checked drivers who can do the job send you a price, often with a short message." },
      { title: "Compare and accept", body: "See each driver's price, rating and number of reviews side by side, then accept the offer you want." },
      { title: "Pay the booking fee", body: "Pay CargoOne's booking fee by card to confirm. The driver's price is paid to the driver on delivery." },
      { title: "Track and get proof", body: "Follow your driver live on the day, chat in the app and get photo proof of delivery." },
    ],
    bestFor: [
      "Planned moves where you'd like to compare offers",
      "House removals and multi-item furniture jobs",
      "Unusual or awkward loads where drivers price the detail",
      "Anyone who wants to choose a driver by rating and reviews",
    ],
    related: ["house-removals", "furniture-delivery", "man-and-van"],
    faqs: [
      { q: "How long do I have to wait for offers?", a: "It depends on the job, the route and how many drivers are available for your date. You'll be notified as offers come in, and you can accept one whenever you're ready." },
      { q: "Do I have to accept an offer?", a: "No. Posting a job is free and you only pay the booking fee once you accept an offer." },
      { q: "What can I see about each driver?", a: "Each offer shows the driver's price, their rating and how many reviews they have, so you can compare before you choose." },
      PAY_FAQ,
      cancelFaq("your items are"),
    ],
  },
  {
    slug: "fixed-price-jobs",
    name: "Fixed Price Jobs",
    image: "heroServices",
    intro:
      "Set your price up front and post the job. Drivers see exactly what the job pays, and a suitable driver accepts it. No bidding and no back and forth.",
    steps: [
      { title: "Post your job with a price", body: "Add the job details and set a fixed price. We show a suggested price as a guide." },
      { title: "A suitable driver accepts", body: "Drivers see your price up front. A document-checked driver whose vehicle suits the job accepts it." },
      { title: "Pay the booking fee", body: "Pay CargoOne's booking fee by card to confirm. The driver's price is paid to the driver on delivery." },
      { title: "Track and get proof", body: "Follow your driver live on the day and get photo proof when it's delivered." },
    ],
    bestFor: [
      "Regular or routine jobs where you know the going rate",
      "Businesses that want a set cost for each delivery",
      "Simple A to B moves like parcels, pallets and single items",
      "Anyone who'd rather not compare offers",
    ],
    related: ["pallet-delivery", "parcel-delivery", "marketplace-collection"],
    faqs: [
      { q: "Who sets the fixed price?", a: "You do. When you post the job we show a suggested price as a guide, and you choose the price drivers will see." },
      { q: "What's the difference from a Bid Job?", a: "With a Bid Job, drivers send you offers to compare. With a Fixed Price Job, the price is set before you post it and the first suitable driver to accept takes the job." },
      { q: "What if no driver accepts my price?", a: "Your job stays open to drivers until one accepts. No booking fee is taken before then, so if it isn't being picked up you can cancel it free of charge and post it again as a Bid Job." },
      PAY_FAQ,
      cancelFaq("your items are"),
    ],
  },
  {
    slug: "asap-transport",
    description: "Need it moved now? Get a price for ASAP Transport, book 24/7 and track a nearby driver live, with drivers available around the clock.",
    name: "ASAP Transport",
    image: "same_day",
    intro:
      "Need something moved now? Get a price, pay the booking fee, and your job is sent straight to available drivers nearby. Book 24/7, with drivers available around the clock.",
    steps: [
      { title: "Get a price", body: "Enter pickup, drop-off and what you're moving, then choose a vehicle. The price is shown straight away." },
      { title: "Pay the booking fee", body: "Pay CargoOne's booking fee by card. The driver's price is paid to the driver on delivery." },
      { title: "Nearby drivers are alerted", body: "Available drivers near the pickup are alerted first, and the search widens if needed. The first suitable driver to accept is assigned." },
      { title: "Track it live", body: "See your driver on the map from the moment they accept, through collection to drop-off." },
      { title: "Get proof of delivery", body: "The driver uploads photo proof when the job is done and you get a notification." },
    ],
    bestFor: [
      "Urgent same-day deliveries",
      "Last-minute collections from shops and sellers",
      "Business jobs that can't wait until tomorrow",
      "Jobs that come up at night or at the weekend",
    ],
    related: ["same-day-courier", "man-and-van", "parcel-delivery"],
    faqs: [
      { q: "When can I book ASAP Transport?", a: "You can book 24/7, every day of the year. ASAP jobs go to drivers who are online and available at that moment." },
      { q: "How is a driver chosen?", a: "Available drivers near the pickup with a suitable vehicle are alerted first. If needed, the search widens to drivers further away. The first suitable driver to accept is assigned to your job." },
      { q: "What if no driver has accepted yet?", a: "While your job is still waiting for a driver, you can cancel it in the app and your booking fee is refunded in full." },
      PAY_FAQ,
      cancelFaq("your items are"),
    ],
  },
  {
    slug: "asap-recovery",
    description: "24/7 ASAP Recovery for breakdowns and non-runners. Get a price, book 24/7 and track your recovery driver live.",
    name: "ASAP Recovery",
    image: "vehicles",
    intro:
      "Broken down or stuck with a non-runner? Book 24/7 and your recovery job is sent straight to recovery drivers available around the clock near you, with live tracking from acceptance to drop-off.",
    vehiclesFrom: "vehicle-recovery",
    heroImage: "/images/recovery-truck-hero.webp",
    steps: [
      { title: "Tell us about the vehicle", body: "Add where the vehicle is, where it's going, and whether it runs, has keys or has wheels that won't turn." },
      { title: "Get a price", body: "Choose a suitable recovery vehicle and see the price straight away." },
      { title: "Pay the booking fee", body: "Pay CargoOne's booking fee by card. The driver's price is paid to the driver on delivery." },
      { title: "Recovery drivers are alerted", body: "Recovery drivers near you are alerted first, and the search widens if needed. The first suitable driver to accept is assigned." },
      { title: "Track the recovery live", body: "Follow the recovery truck on the map, and get photos when the vehicle is dropped off." },
    ],
    bestFor: [
      "Urgent breakdowns at home, at work or by the roadside",
      "Non-runners that need moving to a garage or home",
      "Accident-damaged vehicles that can't be driven",
      "Cars, vans, motorbikes and heavier vehicles",
    ],
    related: ["vehicle-recovery", "car-transport", "motorbike-transport"],
    faqs: [
      { q: "Can I book a recovery at night or on a bank holiday?", a: "Yes. You can book 24/7, 365 days a year. Your job goes to recovery drivers who are online at that moment." },
      { q: "What if my vehicle is on a motorway?", a: "For safety, vehicles on a live motorway should first be moved by the official services. You can then book a recovery from a safe place such as a recovery yard." },
      { q: "Do I need to stay with the vehicle?", a: "If you can, yes. If you can't, add the exact location, how to access the vehicle and where the keys are." },
      PAY_FAQ,
      cancelFaq("the vehicle is"),
    ],
  },
];

export const BOOKING_TYPE_BY_SLUG = Object.fromEntries(BOOKING_TYPES.map((b) => [b.slug, b]));

export const SITE_URL = "https://cargoone.co.uk";

export const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CargoOne",
  alternateName: ["Cargo One UK", "cargoone.co.uk"],
  url: SITE_URL,
  logo: `${SITE_URL}/email/cargoone-logo.png`,
  image: `${SITE_URL}/favicon-512.png`,
  description: "CargoOne is a UK marketplace for courier, man and van, removals, vehicle transport and recovery. Customers post jobs free and choose from document-checked drivers, using Bid Jobs, Fixed Price Jobs, ASAP Transport or ASAP Recovery. Book 24/7.",
  slogan: "Your transport. Your choice. Your price.",
  email: "admin@cargoone.co.uk",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Suite RA01, 195–197 Wood Street",
    addressLocality: "London",
    postalCode: "E17 3NU",
    addressCountry: "GB",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "admin@cargoone.co.uk",
    areaServed: "GB",
    availableLanguage: "English",
  },
  areaServed: { "@type": "Country", name: "United Kingdom" },
  sameAs: [
    "https://apps.apple.com/app/cargoone-courier-delivery/id6822449616",
    "https://apps.apple.com/gb/app/cargoone-driver-courier-jobs/id6822450098",
    "https://play.google.com/store/apps/details?id=co.uk.cargoone.customer",
    "https://play.google.com/store/apps/details?id=co.uk.cargoone.driver",
    "https://www.facebook.com/1374410459097149",
    "https://www.instagram.com/cargoone.uk/",
    "https://www.tiktok.com/@cargoone.uk",
  ],
};

export const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CargoOne",
  alternateName: "Cargo One UK",
  url: SITE_URL,
};

export const SAME_AS_CARGO_ONE_FAQ = {
  q: "Is CargoOne the same as cargo.one or Cargo One Ltd?",
  a: "No. CargoOne (cargoone.co.uk) is a UK transport and recovery marketplace. We are not connected with cargo.one, the air cargo booking platform, or with any company registered as Cargo One Ltd or Cargo One Limited.",
};

// Existing marketing pages (mirrors each page's <SEO> props) — used by the build-time prerender.
export const MARKETING_ROUTES = [
  { path: "/how-it-works", img: "heroHow", title: "How It Works | CargoOne", h1: "How it works", description: "How CargoOne works: post your job free, get quotes from document-checked drivers, pay the booking fee by card and track your driver live. Book 24/7." },
  { path: "/services", img: "heroServices", title: "Delivery Services | CargoOne", h1: "Delivery services", description: "Courier, man and van, removals, pallets, vehicle transport and recovery with CargoOne. Post your job free and choose a document-checked driver. Book 24/7." },
  { path: "/business", img: "heroBusiness", title: "Business Accounts | CargoOne", h1: "CargoOne for Business", description: "CargoOne business accounts are coming soon. Post your jobs free today with Bid Jobs, Fixed Price Jobs, ASAP Transport or ASAP Recovery." },
  { path: "/drivers", img: "heroDrivers", title: "Become a Driver | CargoOne", h1: "Drive with CargoOne", description: "Drive with CargoOne. Choose your jobs, set your own price on Bid Jobs and go online for ASAP Transport and ASAP Recovery. No commission on your price." },
  { path: "/faq", img: "heroFaq", title: "FAQ – Booking Couriers, Man & Van and Recovery | CargoOne", h1: "Frequently asked questions", description: "Answers about CargoOne: posting jobs free, Bid Jobs, Fixed Price Jobs, ASAP Transport, ASAP Recovery, payments and document-checked drivers." },
  { path: "/contact", img: "heroContact", title: "Contact Us | CargoOne", h1: "Contact us", description: "Contact CargoOne by email at admin@cargoone.co.uk or by WhatsApp message on 07983 299049. Customer support, driver support and business enquiries." },
  { path: "/trust-safety", img: "heroTrust", title: "Trust & Safety | CargoOne", h1: "Trust & Safety", description: "How CargoOne keeps jobs safe: document-checked drivers, secure card payments by Stripe, live tracking, photo proof of delivery and careful data handling." },
  { path: "/about", img: "heroAbout", title: "About CargoOne – UK Courier, Removals & Recovery Marketplace", h1: "About CargoOne", description: "About CargoOne, the UK marketplace for courier, man and van, removals, vehicle transport and recovery. Post jobs free and choose document-checked drivers." },
  { path: "/terms", title: "Terms & Conditions", h1: "Terms & Conditions", description: "CargoOne Terms & Conditions." },
  { path: "/privacy", title: "Privacy Policy", h1: "Privacy Policy", description: "CargoOne Privacy Policy." },
  { path: "/cookies", title: "Cookie Policy", h1: "Cookie Policy", description: "CargoOne Cookie Policy." },
  { path: "/what-is-cargoone", img: "heroAbout", title: "What is CargoOne? UK Transport & Recovery Marketplace | CargoOne", h1: "What is CargoOne?", description: "CargoOne is a UK marketplace for courier, man and van, removals, vehicle transport and recovery. Post your job free and choose your driver.", faqs: [SAME_AS_CARGO_ONE_FAQ], cta: ["Post your job free", "/auth/register?role=customer"] },
  { path: "/compare-transport-marketplaces", img: "heroServices", title: "Compare UK Transport Marketplaces: Shiply, uShip, AnyVan & More | CargoOne", h1: "Comparing UK transport marketplaces", description: "How CargoOne, Shiply, uShip, AnyVan, Clicktrans, Delivery Quote Compare and Compare the Man and Van work, side by side." },
];

export function serviceSeo(service) {
  return {
    path: `/services/${service.slug}`,
    title: service.seoTitle || `${service.name} – Book 24/7 | CargoOne`,
    h1: `${service.name} – book 24/7`,
    description: service.seoDescription || `${service.intro.split(". ")[0].replace(/\.$/, "")}. Get a quote and book a document-checked UK driver with live tracking.`,
  };
}

export function serviceJsonLd(service) {
  const url = `${SITE_URL}/services/${service.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      serviceType: service.name,
      description: service.intro,
      url,
      provider: { "@type": "Organization", name: "CargoOne", url: SITE_URL },
      areaServed: { "@type": "Country", name: "United Kingdom" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: service.name, item: url },
      ],
    },
  ];
}

export function bookingTypeSeo(type) {
  return {
    path: `/how-it-works/${type.slug}`,
    title: `${type.name} – How Booking Works | CargoOne`,
    h1: `${type.name} on CargoOne`,
    description: type.description || `${type.intro.split(". ")[0].replace(/\.$/, "")}. See how it works, who it suits, and how payment works.`,
  };
}

export function bookingTypeJsonLd(type) {
  return [
    faqJsonLd(type.faqs),
    breadcrumbJsonLd([
      ["Home", "/"],
      ["How it works", "/how-it-works"],
      [type.name, `/how-it-works/${type.slug}`],
    ]),
  ];
}

function faqJsonLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
  };
}

// ---------- Driver recruitment pages (/drivers/{slug} and /drivers/jobs/{city}) ----------
export const DRIVER_SIGNUP_HREF = "/auth/register?role=driver";

export const DRIVER_PAY_LINE = "CargoOne takes no commission from your price — the booking fee is paid by the customer.";

export const DRIVER_WORK_FLOW = [
  { title: "Live Mode: ASAP Transport", body: "Go online in the driver app and share your location. ASAP Transport offers are sent to online drivers nearby with a suitable vehicle, 24/7. The first suitable driver to accept gets the job." },
  { title: "Live Mode: ASAP Recovery", body: "With a recovery vehicle on your profile, you can also receive ASAP Recovery offers for breakdowns and non-runners, around the clock. Go offline whenever you want to stop." },
  { title: "Bid Jobs", body: "Customers post scheduled jobs and you send your own price. The customer compares offers and accepts the one they want." },
  { title: "Fixed Price Jobs", body: "Some customers set a price up front. If the job and price suit you, accept it. There's no bidding." },
];

export const DRIVER_DOCUMENTS = [
  "Driving licence",
  "Insurance for the work you do (for example goods-in-transit and public liability where required)",
  "Vehicle registration document (V5C)",
  "Photos of your vehicle",
  "A profile photo",
  "Proof of address",
];

export const DRIVER_PAY_STEPS = [
  "You set your price on Bid Jobs, or see the price before you accept Fixed Price Jobs and ASAP offers.",
  "The customer pays CargoOne's booking fee by card to confirm the booking.",
  "The customer pays your price directly to you on delivery, unless the booking screen says otherwise.",
  DRIVER_PAY_LINE,
];

const DRIVER_PAY_FAQ = {
  q: "How do I get paid?",
  a: `The customer pays your price directly to you on delivery, unless the booking screen says otherwise. ${DRIVER_PAY_LINE}`,
};

const DRIVER_DOCS_FAQ = {
  q: "What do I need to sign up?",
  a: "Register as a driver and upload your driving licence, insurance, V5C vehicle registration, vehicle photos, a profile photo and proof of address. CargoOne reviews each document and your account is activated once they're all approved.",
};

export const DRIVER_TYPES = [
  {
    slug: "van-drivers",
    name: "Van Drivers",
    h1: "Van driver jobs",
    image: "heroDrivers",
    intro: "Use your small van, SWB, LWB or Luton for local and long-distance jobs, from single items and parcels to house moves. Go online for ASAP work or bid on scheduled jobs.",
    vehicles: ["Small Van", "Short Wheelbase Van", "Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift"],
    suits: ["Owner-drivers with their own van", "Man and van operators", "Drivers who want ASAP work between planned jobs", "Small removal firms"],
    faqs: [
      { q: "What van do I need?", a: "Any van you can register on your profile, from a small van up to a Luton with tail lift. Jobs are matched to vehicles that suit them." },
      { q: "Can I pick which jobs I do?", a: "Yes. You choose which Bid Jobs to price, which Fixed Price Jobs to accept, and whether to accept ASAP offers when you're online." },
      { q: "Do I need a helper?", a: "Some customers ask for a second person in the job details. You can see this before you bid or accept." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "self-employed",
    name: "Self-Employed Drivers",
    h1: "Self-employed courier work",
    image: "heroDrivers",
    intro: "CargoOne is a UK marketplace for courier, man and van, removals, vehicle transport and recovery jobs. Self-employed drivers choose their hours, set their own price on Bid Jobs, accept Fixed Price Jobs and go online for ASAP Transport when it suits them.",
    vehicles: ["Motorcycle Courier", "Small Van", "Long Wheelbase Van", "Luton Van", "Recovery Truck", "7.5 Tonne Lorry"],
    suits: ["Independent couriers", "Drivers building their own transport business", "Part-time drivers fitting work around other commitments", "Drivers who prefer to set their own prices"],
    faqs: [
      { q: "Am I employed by CargoOne?", a: "No. Drivers on CargoOne are independent and responsible for their own vehicle, licence, insurance, tax and legal compliance, as set out in our Terms." },
      { q: "Can I choose my own hours?", a: "Yes. Go online in Live Mode when you want ASAP offers and go offline when you're done. Scheduled jobs are ones you choose to bid on or accept." },
      { q: "Who sets the price?", a: "On Bid Jobs you send your own price. On Fixed Price Jobs and ASAP offers you see the price before you accept." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "car-transporters",
    name: "Car Transporters",
    h1: "Car transporter jobs",
    image: "vehicles",
    heroImage: "/images/car-transporter-hero.webp",
    intro: "CargoOne is a UK transport marketplace where customers post car transport jobs free. Car transporter drivers send their own price on Bid Jobs, accept Fixed Price Jobs, or go online for ASAP Transport and ASAP Recovery, 24/7.",
    vehicles: ["Car Transporter", "Enclosed Trailer Van", "Light Recovery Van", "Pickup Recovery", "Heavy Recovery / Lowloader"],
    suits: ["Single and multi-car transporter operators", "Enclosed trailer owners moving classic or prestige cars", "Recovery operators with transporter capacity", "Drivers doing trade plate and dealer work"],
    faqs: [
      { q: "What vehicles count as car transport?", a: "Car transporters, enclosed trailer vans and recovery vehicles. Add the vehicles you use to your profile so jobs are matched to them." },
      { q: "Do customers say whether the car runs?", a: "Customers add vehicle details and notes to the job, such as whether it runs or rolls. Read them before you bid or accept." },
      { q: "Can I take long-distance jobs?", a: "Yes. Scheduled Bid Jobs and Fixed Price Jobs can be anywhere in the UK, and you choose which ones to take." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "recovery-trucks",
    name: "Recovery Truck Drivers",
    h1: "Work for recovery truck drivers",
    image: "vehicles",
    heroImage: "/images/recovery-truck-hero.webp",
    intro: "Receive ASAP Recovery offers for breakdowns and non-runners 24/7 when you're online, plus scheduled recovery and transport jobs to bid on or accept.",
    vehicles: ["Light Recovery Van", "Pickup Recovery", "Motorcycle Recovery", "3.5T Recovery Truck", "7.5T Recovery Truck", "10–18T Recovery", "26T Recovery", "32T Recovery", "Heavy Recovery / Lowloader", "Heavy Articulated Recovery", "Heavy 6×4 / 8×4 Recovery", "Heavy Tractor Recovery"],
    suits: ["Independent recovery operators", "Garages with a recovery vehicle", "Night and weekend recovery drivers", "Heavy recovery operators"],
    faqs: [
      { q: "How do ASAP Recovery offers reach me?", a: "Go online in Live Mode with a recovery vehicle on your profile. Offers go to online recovery drivers nearby, and the search widens if needed. The first suitable driver to accept gets the job." },
      { q: "Can I work nights and weekends?", a: "Yes. Customers can book 24/7, and you decide when you're online." },
      { q: "Do I see the job before I accept?", a: "Yes. You see the pickup area, drop-off, vehicle details and price before you accept. Full addresses and contact details are shared once the booking is confirmed." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "hgv",
    name: "HGV Drivers",
    h1: "HGV driver jobs",
    image: "freight",
    heroImage: "/images/driver-hgv-hero.webp",
    intro: "Use your rigid, curtain-sider, crane or artic for pallets, machinery and bulk loads. Bid on scheduled jobs, accept fixed-price work, or go online for ASAP jobs.",
    vehicles: ["7.5 Tonne Lorry", "18 Tonne Lorry", "Curtain Side Vehicle", "Articulated HGV", "Hiab Crane Vehicle", "Refrigerated Vehicle"],
    suits: ["Owner-operators with a rigid or artic", "Hiab and crane operators", "Hauliers filling return loads", "Refrigerated vehicle operators"],
    faqs: [
      { q: "What licence do I need?", a: "The licence category for the vehicle you drive. Upload your driving licence when you sign up and CargoOne reviews it with your other documents." },
      { q: "Can I use CargoOne for return loads?", a: "Yes. Scheduled Bid Jobs and Fixed Price Jobs show the route before you bid or accept, so you can pick work that fits your journey." },
      { q: "Do customers give load details?", a: "Customers add what they're moving, with weights, sizes and access notes where they can. Check these before you bid." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "7-5-tonne-lorry",
    name: "7.5 Tonne Lorry Drivers",
    h1: "7.5 tonne lorry driver jobs",
    image: "freight",
    heroImage: "/images/driver-7-5-tonne-lorry-hero.webp",
    seoTitle: "7.5 tonne lorry driver jobs | Drive with CargoOne",
    seoDescription: "Use your 7.5 tonne lorry for removals, pallets and larger loads across England, Scotland, Wales and Northern Ireland. Sign up to drive with CargoOne.",
    intro: "Use your 7.5 tonne lorry for removals, pallets and larger loads across England, Scotland, Wales and Northern Ireland. Bid on scheduled jobs or go online for ASAP Transport.",
    vehicles: ["7.5 Tonne Lorry", "7.5 Tonne with Tail Lift", "7.5 Tonne Curtainside", "7.5 Tonne Box"],
    suits: ["Owner-drivers with their own 7.5 tonne lorry", "Small removal and delivery firms", "C1 licence holders", "Drivers who want larger loads than a van can carry"],
    faqs: [
      { q: "What licence do I need for a 7.5 tonne lorry?", a: "A C1 or C licence, depending on when you passed and the vehicle you drive. Upload your driving licence when you sign up and CargoOne reviews it with your other documents." },
      { q: "Are there tail lift jobs?", a: "Customers say in the job details when a tail lift is needed. Add a tail lift vehicle to your profile so you can see and bid on those jobs." },
      { q: "Can I take removals and pallet work?", a: "Yes. Customers post house moves, office moves and pallet jobs. You choose which Bid Jobs to price and which Fixed Price Jobs to accept." },
      { q: "When will my account be approved?", a: "We check your documents first. Drivers are approved area by area as customer jobs grow, and we'll message you when your area opens." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "heavy-recovery",
    name: "Heavy Recovery Operators",
    h1: "Heavy recovery and 7.5 tonne+ recovery jobs",
    image: "vehicles",
    heroImage: "/images/recovery-truck-hero.webp",
    seoTitle: "Heavy recovery and 7.5 tonne+ recovery jobs | Drive with CargoOne",
    seoDescription: "Recover vans, LCVs, lorries and HGVs with your heavy recovery vehicle. Sign up to drive with CargoOne.",
    intro: "Recover vans, LCVs, lorries and HGVs with your heavy recovery vehicle. Go online for ASAP Recovery offers or bid on planned recovery work. Book 24/7.",
    vehicles: ["7.5T Recovery Truck", "10–18T Recovery", "26T Recovery", "32T Recovery", "Heavy Recovery / Lowloader"],
    suits: ["Heavy recovery operators", "Commercial vehicle recovery firms", "24/7 recovery businesses", "Operators with spec-lift or underlift capacity"],
    faqs: [
      { q: "How do ASAP Recovery offers work?", a: "When you're online in Live Mode, ASAP Recovery jobs near you that suit your vehicle are offered to you. You see the job and the price before you accept." },
      { q: "Can I recover vans, LCVs and HGVs?", a: "Yes. Add each recovery vehicle you run to your profile, and jobs are matched to the vehicles that can carry or tow them." },
      { q: "Are there spec-lift and underlift jobs?", a: "Customers describe the vehicle and its condition in the job details. You decide whether your spec-lift or underlift suits the job before you bid or accept." },
      { q: "When will my account be approved?", a: "We check your documents first. Drivers are approved area by area as customer jobs grow, and we'll message you when your area opens." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "low-loader",
    name: "Low Loader Operators",
    h1: "Low loader and plant haulage jobs",
    image: "vehicles",
    heroImage: "/images/driver-low-loader-hero.webp",
    seoTitle: "Low loader and plant haulage jobs | Drive with CargoOne",
    seoDescription: "Move plant, machinery and agricultural equipment with your low loader, step frame or beavertail. Sign up to drive with CargoOne.",
    intro: "Move plant, machinery and agricultural equipment with your low loader, step frame or beavertail. Bid on scheduled Bid Jobs or accept Fixed Price Jobs that fit your route.",
    vehicles: ["Low Loader", "Step Frame Trailer", "Beavertail Plant Lorry", "Tilt-and-Slide"],
    suits: ["Plant hauliers", "Machinery movers", "Agricultural transport operators", "Owner-operators with a beavertail or tilt-and-slide"],
    faqs: [
      { q: "Are there machinery and plant jobs?", a: "Customers post jobs for diggers, rollers, tractors and other machinery. Read the job details and choose the ones your vehicle suits." },
      { q: "Who handles abnormal loads?", a: "If a load needs notifications, permits or escorts, the driver is responsible for arranging them. Check the weight and size before you bid." },
      { q: "What details do customers give?", a: "Customers add what they're moving, with weight, dimensions and access notes where they can. Ask questions on the job before you bid if anything is unclear." },
      { q: "When will my account be approved?", a: "We check your documents first. Drivers are approved area by area as customer jobs grow, and we'll message you when your area opens." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "hiab",
    name: "HIAB Operators",
    h1: "HIAB and crane lorry jobs",
    image: "freight",
    heroImage: "/images/driver-hiab-hero.webp",
    seoTitle: "HIAB and crane lorry jobs | Drive with CargoOne",
    seoDescription: "Use your HIAB or crane lorry for cabins, containers and building materials. Sign up to drive with CargoOne.",
    intro: "Use your HIAB or crane lorry for cabins, containers and building materials. Bid on scheduled jobs or accept Fixed Price Jobs across England, Scotland, Wales and Northern Ireland.",
    vehicles: ["Hiab Crane Vehicle", "Rigid with Crane", "Artic with Crane"],
    suits: ["HIAB operators", "Builders' merchants' drivers", "Container and cabin movers", "Owner-operators with a crane lorry"],
    faqs: [
      { q: "Who is responsible for lifting?", a: "The operator is responsible for safe lifting, lift planning and holding the right certificates for the crane and the operator." },
      { q: "What kind of loads are posted?", a: "Customers post cabins, containers, building materials and other loads that need a crane to load or unload." },
      { q: "Do jobs include site access notes?", a: "Customers add access notes where they can, such as ground conditions, overhead cables and where you can set up. Check these before you bid." },
      { q: "When will my account be approved?", a: "We check your documents first. Drivers are approved area by area as customer jobs grow, and we'll message you when your area opens." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "haulage",
    name: "Haulage Owner-Operators",
    h1: "Haulage and HGV owner-operator jobs",
    image: "freight",
    heroImage: "/images/driver-haulage-hero.webp",
    seoTitle: "Haulage and HGV owner-operator jobs | Drive with CargoOne",
    seoDescription: "Fill empty miles and find loads for your artic, rigid, flatbed or tipper. Sign up to drive with CargoOne.",
    intro: "Hauliers, HGV owner drivers and subcontractors: fill empty miles and find loads for your artic, rigid, flatbed or tipper. Bid on scheduled Bid Jobs or accept Fixed Price Jobs that suit your route.",
    vehicles: ["Articulated HGV", "Curtain Side Vehicle", "Flatbed", "18 Tonne Rigid", "26 Tonne Rigid", "Tipper"],
    suits: ["HGV owner-operators", "Small hauliers filling return loads", "O-licence holders", "Drivers who want to choose their own loads"],
    faqs: [
      { q: "Do you take on owner drivers and subcontractors?", a: "Yes. CargoOne is for self-employed owner drivers and small hauliers, from light haulage in vans to HGVs. You choose the jobs you want, set your own price on Bid Jobs and work as your own business." },
      { q: "Can I find return loads and backloads?", a: "Yes. Scheduled jobs show the route before you bid or accept, so you can pick work that fits your journey home." },
      { q: "Are there pallet and bulk loads?", a: "Customers post pallets, bulk loads and part loads. They add weights and sizes where they can, so check the details before you bid." },
      { q: "Who handles the operator licence and insurance?", a: "You do. Drivers are responsible for their own operator licence, goods in transit and other insurance, as set out in our Terms." },
      { q: "When will my account be approved?", a: "We check your documents first. Drivers are approved area by area as customer jobs grow, and we'll message you when your area opens." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "refrigerated",
    name: "Refrigerated Vehicle Drivers",
    h1: "Refrigerated vehicle jobs",
    image: "freight",
    heroImage: "/images/driver-refrigerated-hero.webp",
    seoTitle: "Refrigerated vehicle jobs | Drive with CargoOne",
    seoDescription: "Use your refrigerated van, rigid or reefer trailer for chilled and frozen deliveries. Sign up to drive with CargoOne.",
    intro: "Use your refrigerated van, rigid or reefer trailer for chilled and frozen deliveries. Bid on scheduled jobs or go online for ASAP Transport same-day work.",
    vehicles: ["Refrigerated Van", "Refrigerated Rigid", "Reefer Trailer"],
    suits: ["Chilled and frozen delivery operators", "Owner-drivers with a refrigerated van", "Small food delivery firms", "Reefer trailer operators"],
    faqs: [
      { q: "Are there temperature-controlled jobs?", a: "Customers say in the job details when goods need to be kept chilled or frozen. Add your refrigerated vehicle to your profile to see those jobs." },
      { q: "Who is responsible for food hygiene?", a: "The driver is responsible for keeping the load at the right temperature and following food hygiene rules for the goods they carry." },
      { q: "Can I take same-day work?", a: "Yes. Go online in Live Mode for ASAP Transport offers near you, or bid on scheduled jobs that fit your day." },
      { q: "When will my account be approved?", a: "We check your documents first. Drivers are approved area by area as customer jobs grow, and we'll message you when your area opens." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "removals",
    name: "Removals Teams",
    h1: "Removals team jobs",
    image: "freight",
    heroImage: "/images/driver-removals-hero.webp",
    seoTitle: "Removals team jobs | Drive with CargoOne",
    seoDescription: "Take house and office moves with your Luton, tail lift van or 7.5 tonne lorry. Sign up to drive with CargoOne.",
    intro: "Take house and office moves with your Luton, tail lift van or 7.5 tonne lorry. Bid on scheduled removals or accept Fixed Price Jobs across England, Scotland, Wales and Northern Ireland.",
    vehicles: ["Luton Van", "Luton with Tail Lift", "7.5 Tonne Lorry", "Two Person Crew"],
    suits: ["Removal companies", "Man and van teams", "House and office movers", "Drivers who work with a helper"],
    faqs: [
      { q: "Are there two-person jobs?", a: "Customers say in the job details when they need two people. You can see this before you bid or accept." },
      { q: "Can I take house and office moves?", a: "Yes. Customers post flat, house and office moves with the rooms or items listed, so you can price the job properly." },
      { q: "What about packing and dismantling?", a: "If a customer needs packing, dismantling or reassembly, they note it in the job details. Include it in your price before you bid." },
      { q: "When will my account be approved?", a: "We check your documents first. Drivers are approved area by area as customer jobs grow, and we'll message you when your area opens." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "motorcycle-couriers",
    name: "Motorcycle Couriers",
    h1: "Motorcycle courier jobs",
    image: "vehicles",
    heroImage: "/images/driver-motorcycle-hero.webp",
    seoTitle: "Motorcycle courier jobs | Drive with CargoOne",
    seoDescription: "Carry documents and small parcels on your motorcycle or scooter. Sign up to drive with CargoOne.",
    intro: "Carry documents and small parcels on your motorcycle or scooter. Go online for ASAP Transport same-day jobs or bid on scheduled work.",
    vehicles: ["Motorcycle", "Scooter"],
    suits: ["Motorcycle couriers", "Same-day document riders", "Small-parcel riders", "Riders who want to choose their own hours"],
    faqs: [
      { q: "What can I carry?", a: "Documents, small parcels and other items that fit safely on a motorcycle or scooter. Check the size and weight in the job details." },
      { q: "Are there same-day jobs?", a: "Yes. Go online in Live Mode to receive ASAP Transport offers near you. You see the job and the price before you accept." },
      { q: "Who arranges insurance for courier work?", a: "You do. Riders are responsible for having insurance that covers courier work, as set out in our Terms." },
      { q: "When will my account be approved?", a: "We check your documents first. Drivers are approved area by area as customer jobs grow, and we'll message you when your area opens." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "caravan-towing",
    name: "Caravan and Trailer Towers",
    h1: "Caravan, motorhome and trailer towing jobs",
    image: "vehicles",
    heroImage: "/images/driver-caravan-towing-hero.webp",
    seoTitle: "Caravan, motorhome and trailer towing jobs | Drive with CargoOne",
    seoDescription: "Tow caravans and trailers or deliver motorhomes for dealers and private owners. Sign up to drive with CargoOne.",
    intro: "Tow caravans and trailers or deliver motorhomes for dealers and private owners. Bid on scheduled Bid Jobs or accept Fixed Price Jobs that suit your route.",
    vehicles: ["Tow Vehicle", "Caravan Transport", "Static Caravan Transport", "Motorhome Delivery Driver"],
    suits: ["Caravan towers", "Static caravan hauliers", "Motorhome delivery drivers", "Drivers who tow trailers for others"],
    faqs: [
      { q: "What licence do I need to tow?", a: "You need the right licence for the weight you tow, which may be B+E. Upload your driving licence when you sign up and CargoOne reviews it with your other documents." },
      { q: "Can I move static caravans?", a: "Static caravans need a specialist vehicle and often an escort. Only bid on static caravan jobs if your vehicle and set-up are suitable." },
      { q: "Are there dealer and private jobs?", a: "Yes. Dealers and private owners both post jobs, from caravan collections to motorhome deliveries." },
      { q: "When will my account be approved?", a: "We check your documents first. Drivers are approved area by area as customer jobs grow, and we'll message you when your area opens." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
  {
    slug: "container-haulage",
    name: "Container Hauliers",
    h1: "Container haulage jobs",
    image: "freight",
    heroImage: "/images/driver-container-haulage-hero.webp",
    seoTitle: "Container haulage jobs | Drive with CargoOne",
    seoDescription: "Move shipping containers between ports, depots and sites with your skeletal, flatbed or side loader. Sign up to drive with CargoOne.",
    intro: "Move shipping containers between ports, depots and sites with your skeletal, flatbed or side loader. Bid on scheduled jobs or accept Fixed Price Jobs.",
    vehicles: ["Skeletal Trailer", "Container Flatbed", "Side Loader", "Hiab with Container"],
    suits: ["Container hauliers", "Port and depot drivers", "Side loader operators", "Owner-operators moving storage containers"],
    faqs: [
      { q: "Are there shipping container moves?", a: "Customers post jobs to move shipping and storage containers between ports, depots, yards and sites." },
      { q: "Do jobs need site delivery and lifting?", a: "Some do. Customers say in the job details if the container needs lifting on site. The operator is responsible for safe lifting." },
      { q: "Are there side loader jobs?", a: "Yes. When a customer needs the container placed on the ground, they say so in the job details. Add your side loader to your profile to see those jobs." },
      { q: "When will my account be approved?", a: "We check your documents first. Drivers are approved area by area as customer jobs grow, and we'll message you when your area opens." },
      DRIVER_DOCS_FAQ,
      DRIVER_PAY_FAQ,
    ],
  },
];

const city = (slug, name, region, nearby, areas, routes, note, localFaq) => ({ slug, name, region, nearby, areas, routes, note, localFaq });

export const DRIVER_CITIES = [
  city("london", "London", "Greater London", ["Reading", "Brighton", "Southampton"], ["Park Royal", "Canary Wharf", "Croydon", "Stratford", "around Heathrow"], ["M25", "A406 North Circular", "A13", "M4", "M1"],
    "London jobs range from short central drops to runs out along the M25 to the Home Counties.",
    { q: "Do I need to think about ULEZ or the Congestion Charge?", a: "Yes. London's ULEZ and Congestion Charge apply to many vehicles. Check your vehicle on Transport for London's website and factor any charges into your price." }),
  city("birmingham", "Birmingham", "the West Midlands", ["Coventry", "Leicester", "Nottingham", "Stoke-on-Trent"], ["Digbeth", "the Jewellery Quarter", "Aston", "Tyseley", "around the NEC"], ["M6", "M5", "M42", "A38(M) Aston Expressway"],
    "Birmingham sits where the M6, M5 and M42 meet, so many jobs head out across the Midlands and beyond.",
    { q: "Does Birmingham's Clean Air Zone affect me?", a: "It can. The Clean Air Zone covers the roads inside the A4540 Middleway ring road. Check your vehicle on the government's Clean Air Zone checker before taking city-centre jobs." }),
  city("manchester", "Manchester", "Greater Manchester", ["Liverpool", "Leeds", "Sheffield", "Bradford", "Stoke-on-Trent"], ["Trafford Park", "Salford Quays", "Ancoats", "Stockport", "around Manchester Airport"], ["M60", "M62", "M56", "M6"],
    "The M60 ring road links Manchester's industrial estates, and the M62 runs east to Yorkshire and west to Merseyside.",
    { q: "Can I do trans-Pennine jobs from Manchester?", a: "Yes. Bid Jobs and Fixed Price Jobs can run along the M62 to Leeds and Bradford, or over to Sheffield. You choose which ones to take." }),
  city("leeds", "Leeds", "West Yorkshire", ["Bradford", "Sheffield", "Manchester"], ["Leeds city centre", "Cross Green", "Holbeck", "Headingley", "Thorpe Park"], ["M1", "M62", "M621", "A64"],
    "Leeds is where the M1 meets the M62, with jobs across West Yorkshire and out to York along the A64.",
    { q: "Are there student move jobs in Leeds?", a: "Customers post all kinds of moves, including flat and student moves around areas like Headingley. Jobs vary through the year, so check Live Mode and new Bid Jobs regularly." }),
  city("liverpool", "Liverpool", "Merseyside", ["Manchester", "Stoke-on-Trent"], ["the docks at Seaforth and Bootle", "Speke", "the Baltic Triangle", "Knowsley"], ["M62", "M57", "M58", "the Mersey tunnels"],
    "Liverpool work can include runs around the docks, across to the Wirral through the tunnels and east along the M62.",
    { q: "Do I need to pay the Mersey tunnel tolls?", a: "The Queensway and Kingsway tunnels charge tolls. If a job uses them, include the cost in your price." }),
  city("sheffield", "Sheffield", "South Yorkshire", ["Leeds", "Nottingham", "Manchester", "Bradford"], ["Meadowhall", "the Lower Don Valley", "Kelham Island", "Hillsborough"], ["M1", "Sheffield Parkway", "A61", "A57"],
    "Sheffield sits beside the M1, with routes west over the Pennines towards Manchester.",
    { q: "Are hilly routes a problem for heavier vehicles?", a: "Sheffield and the Pennine routes are hilly. Read the access notes and check your route before you bid on heavier loads." }),
  city("bristol", "Bristol", "the South West", ["Cardiff", "Reading", "Southampton"], ["Avonmouth", "Temple Meads", "Cribbs Causeway", "Clifton"], ["M5", "M4", "M32", "M49"],
    "Bristol connects the M5 and M4, so work can head into South Wales, London and the South West.",
    { q: "Does Bristol's Clean Air Zone affect me?", a: "It can. Bristol has a Clean Air Zone in the city centre. Check your vehicle on the government's Clean Air Zone checker before taking central jobs." }),
  city("newcastle", "Newcastle", "the North East", ["Edinburgh", "Leeds"], ["the Quayside", "Team Valley in Gateshead", "around the Metrocentre", "Cobalt Business Park"], ["A1(M)", "A19", "A69", "the Tyne Tunnel"],
    "Newcastle jobs run along the A1 and A19 across Tyne and Wear, with longer runs north to Scotland and south to Yorkshire.",
    { q: "Does Newcastle have a Clean Air Zone?", a: "Yes, there's a Clean Air Zone in the city centre. Check your vehicle on the government's Clean Air Zone checker before taking central jobs." }),
  city("nottingham", "Nottingham", "the East Midlands", ["Leicester", "Sheffield", "Birmingham", "Coventry"], ["the Lace Market", "Beeston", "Colwick", "around East Midlands Airport"], ["M1", "A52", "A453", "A610"],
    "Nottingham sits between the M1 and the A52, close to the East Midlands logistics corridor.",
    { q: "Can I take jobs between Nottingham and Leicester?", a: "Yes. Bid Jobs and Fixed Price Jobs can be anywhere, and runs along the M1 corridor are one option. You choose which ones to take." }),
  city("leicester", "Leicester", "the East Midlands", ["Nottingham", "Coventry", "Birmingham"], ["Leicester city centre", "Fosse Park", "Beaumont Leys", "around Magna Park near Lutterworth"], ["M1", "M69", "A46", "A6"],
    "Leicester is close to the Midlands distribution parks, with the M1 and M69 a short drive away.",
    { q: "Is there warehouse and pallet work near Leicester?", a: "Customers post pallet and freight jobs too, and Leicester is near several large distribution parks. Check new Bid Jobs and Fixed Price Jobs for work that fits your vehicle." }),
  city("glasgow", "Glasgow", "Scotland", ["Edinburgh"], ["the Merchant City", "Finnieston", "Hillington Park", "the Clyde waterfront"], ["M8", "M74", "M77", "M80"],
    "Glasgow jobs connect the M8 to Edinburgh, the M74 south and the M80 north.",
    { q: "Does Glasgow's Low Emission Zone affect me?", a: "It can. Glasgow has a Low Emission Zone in the city centre. Check your vehicle meets the rules before taking central jobs." }),
  city("edinburgh", "Edinburgh", "Scotland", ["Glasgow", "Newcastle"], ["Leith", "the Old Town", "Sighthill", "Newbridge", "around Edinburgh Airport"], ["A720 City Bypass", "M8", "M9", "A1"],
    "Edinburgh work runs around the City Bypass, west along the M8 and south down the A1.",
    { q: "Does Edinburgh's Low Emission Zone affect me?", a: "It can. Edinburgh has a Low Emission Zone in the city centre. Check your vehicle meets the rules before taking central jobs." }),
  city("cardiff", "Cardiff", "South Wales", ["Bristol"], ["Cardiff Bay", "Splott", "Cardiff city centre", "Wentloog"], ["M4", "A470", "A48(M)", "A4232"],
    "Cardiff jobs run along the M4 to Bristol and up the A470 into the valleys.",
    { q: "Can I take jobs over the Severn bridges?", a: "Yes. Runs between Cardiff and Bristol along the M4 are common routes. You choose which jobs to take." }),
  city("belfast", "Belfast", "Northern Ireland", [], ["Belfast Harbour", "the Titanic Quarter", "Duncrue", "Boucher Road"], ["M1", "M2", "A2", "the Westlink"],
    "Belfast work covers the harbour, city and routes out along the M1 and M2 to Lisburn, Newtownabbey and beyond.",
    { q: "Can I drive for CargoOne in Northern Ireland?", a: "Yes. Sign up with your documents in the usual way. Once they're approved you can go online and take jobs around Belfast and across Northern Ireland." }),
  city("coventry", "Coventry", "the West Midlands", ["Birmingham", "Leicester", "Nottingham"], ["Coventry city centre", "Ansty Park", "Ryton", "Whitley"], ["A45", "A46", "M6", "M69"],
    "Coventry sits between the M6, M69 and A45, close to Birmingham and Leicester.",
    { q: "Is Coventry a good base for Midlands work?", a: "Coventry is close to the M6, M69 and A45, so Midlands jobs are within reach. You choose which jobs to bid on or accept." }),
  city("bradford", "Bradford", "West Yorkshire", ["Leeds", "Manchester", "Sheffield"], ["Bradford city centre", "Euroway", "Shipley", "Keighley"], ["M606", "M62", "A650", "A647"],
    "Bradford links to the M62 via the M606, with Leeds just a few miles east.",
    { q: "Does Bradford have a Clean Air Zone?", a: "Yes. Bradford has a Clean Air Zone. Check your vehicle on the government's Clean Air Zone checker before taking jobs inside it." }),
  city("stoke-on-trent", "Stoke-on-Trent", "Staffordshire", ["Manchester", "Birmingham", "Liverpool"], ["Hanley", "Etruria", "Trentham Lakes", "Burslem", "Longton"], ["A500", "M6", "A50", "A53"],
    "Stoke-on-Trent is made up of six towns linked by the A500, with the M6 running alongside.",
    { q: "Can I reach Manchester and Birmingham jobs from Stoke?", a: "Stoke sits on the M6 between the two, so jobs in either direction are an option. You choose which ones to take." }),
  city("southampton", "Southampton", "Hampshire", ["Reading", "Brighton", "Bristol", "London"], ["the docks", "Southampton city centre", "Nursling", "Hedge End"], ["M27", "M3", "A33", "A36"],
    "Southampton jobs can include runs around the port and along the M27 and M3.",
    { q: "Are there port-related jobs in Southampton?", a: "Customers post all kinds of jobs, which can include collections near the port. Read the access notes on any job near the docks before you bid." }),
  city("reading", "Reading", "Berkshire", ["London", "Southampton", "Bristol"], ["Green Park", "Reading town centre", "Theale", "Thames Valley Park"], ["M4", "A33", "A329(M)", "A4"],
    "Reading sits on the M4 between London and Bristol, with the A33 heading south to the M3.",
    { q: "Can I take London jobs from Reading?", a: "Yes. The M4 links Reading to West London, and you choose which jobs to bid on or accept." }),
  city("brighton", "Brighton", "East Sussex", ["London", "Southampton"], ["the North Laine", "Hove", "Shoreham Port", "Hollingbury"], ["A23", "M23", "A27", "A259"],
    "Brighton work runs along the coast on the A27 and A259, and north to London on the A23 and M23.",
    { q: "Is parking hard for jobs in central Brighton?", a: "Central Brighton has a lot of controlled parking. Check the access notes and plan where you'll stop before you bid." }),
];

export const DRIVER_TYPE_BY_SLUG = Object.fromEntries(DRIVER_TYPES.map((d) => [d.slug, d]));
export const DRIVER_CITY_BY_SLUG = Object.fromEntries(DRIVER_CITIES.map((c) => [c.slug, c]));
export const DRIVER_CITY_BY_NAME = Object.fromEntries(DRIVER_CITIES.map((c) => [c.name, c]));

export function cityFaqs(c) {
  const nearby = c.nearby.length ? `, and runs to places like ${c.nearby.slice(0, 3).join(", ")}` : "";
  return [
    { q: `Can I drive for CargoOne in ${c.name}?`, a: `Yes. Once your documents are approved you can go online in Live Mode in ${c.name} and across ${c.region}, and bid on or accept scheduled jobs.` },
    { q: `What kind of jobs can I take around ${c.name}?`, a: `Customers can post jobs anywhere in and around ${c.name}, including ${c.areas.slice(0, 3).join(", ")}. Work includes ASAP Transport, ASAP Recovery, Bid Jobs and Fixed Price Jobs${nearby}.` },
    c.localFaq,
    DRIVER_DOCS_FAQ,
    DRIVER_PAY_FAQ,
  ];
}

export function driverTypeSeo(d) {
  return {
    path: `/drivers/${d.slug}`,
    title: d.seoTitle || `${d.h1} | Drive with CargoOne`,
    h1: d.h1,
    description: d.seoDescription || `${d.intro.split(". ")[0].replace(/\.$/, "")}. Sign up to drive with CargoOne.`,
  };
}

export function driverCitySeo(c) {
  return {
    path: `/drivers/jobs/${c.slug}`,
    title: `Courier & Driver Jobs in ${c.name} | CargoOne`,
    h1: `Courier jobs in ${c.name}`,
    intro: `Find courier, delivery and recovery work in ${c.name} and across ${c.region}. ${c.note}`,
    description: `Drive with CargoOne in ${c.name} and ${c.region}: ASAP Transport and ASAP Recovery 24/7 in Live Mode, plus Bid Jobs and Fixed Price Jobs.`,
  };
}

export function driverJsonLd(seo, faqs, crumbs) {
  return [faqJsonLd(faqs), breadcrumbJsonLd([["Home", "/"], ["Drivers", "/drivers"], ...crumbs, [seo.h1, seo.path]])];
}

// ---------- Local SEO Wave 1: /couriers/{city} hubs and /services/{service}/{city} ----------
const GOV_CAZ = "https://www.gov.uk/clean-air-zones";

export const LOCAL_CITIES = [
  {
    slug: "london", name: "London", region: "Greater London",
    residential: ["Clapham", "Islington", "Hackney", "Wandsworth", "Ealing", "Walthamstow"],
    retail: ["Westfield White City", "Westfield Stratford City", "Camden Market", "Brent Cross"],
    business: ["the City of London", "Canary Wharf", "Shoreditch", "King's Cross"],
    industrial: ["Park Royal", "Barking", "Brimsdown in Enfield", "the area around Heathrow"],
    roads: ["M25", "A406 North Circular", "A13", "A40 Westway"],
    water: ["Limehouse Basin", "Chelsea Harbour", "the Thames at Brentford", "Little Venice on the Regent's Canal"],
    parking: "Most London streets have controlled parking and many main roads are red routes, so plan where the driver can load before you book.",
    cleanAir: { text: "London has the ULEZ across all boroughs and the Congestion Charge in central London. Check whether your vehicle is affected.", url: "https://tfl.gov.uk/modes/driving/ultra-low-emission-zone", label: "TfL ULEZ checker" },
    character: "From mansion-block flats in the centre to suburban semis inside the M25, London jobs vary hugely in access and distance.",
  },
  {
    slug: "birmingham", name: "Birmingham", region: "the West Midlands",
    residential: ["Moseley", "Harborne", "Edgbaston", "Kings Heath", "Sutton Coldfield", "Erdington"],
    retail: ["the Bullring", "the Mailbox", "Fort Shopping Park", "the Custard Factory"],
    business: ["Colmore Business District", "Brindleyplace", "Paradise", "Snow Hill"],
    industrial: ["Tyseley", "Aston", "Minworth", "Hams Hall"],
    roads: ["M6 at Spaghetti Junction", "M5", "M42", "A38(M) Aston Expressway"],
    water: ["Gas Street Basin", "the Birmingham Canal Navigations", "the Grand Union Canal", "the Worcester and Birmingham Canal"],
    parking: "Loading inside the A4540 Middleway ring road is limited, while suburbs like Moseley and Harborne are usually easier to park in.",
    cleanAir: { text: "Birmingham has a Clean Air Zone in the city centre, inside the A4540 Middleway. Check whether your vehicle is affected.", url: GOV_CAZ, label: "GOV.UK Clean Air Zone checker" },
    character: "Birmingham sits at the heart of the motorway network, so local jobs and longer Midlands runs are both common.",
  },
  {
    slug: "manchester", name: "Manchester", region: "Greater Manchester",
    residential: ["Didsbury", "Chorlton", "Levenshulme", "Fallowfield", "Prestwich", "Sale"],
    retail: ["the Trafford Centre", "the Arndale", "Manchester Fort Shopping Park", "the Northern Quarter"],
    business: ["Spinningfields", "Piccadilly", "MediaCityUK", "St Peter's Square"],
    industrial: ["Trafford Park", "Openshaw", "Newton Heath", "the area around Manchester Airport"],
    roads: ["M60", "M62", "M56", "M602"],
    water: ["Castlefield Basin", "the Bridgewater Canal", "the Rochdale Canal", "Salford Quays"],
    parking: "Loading space is tight in the Northern Quarter and Ancoats, and Metrolink tram lines run through the city centre.",
    cleanAir: null,
    character: "The M60 ring road ties Manchester's suburbs and industrial estates together, with the M62 heading east and west.",
  },
  {
    slug: "leeds", name: "Leeds", region: "West Yorkshire",
    residential: ["Headingley", "Chapel Allerton", "Roundhay", "Horsforth", "Kirkstall", "Meanwood"],
    retail: ["Trinity Leeds", "the Victoria Quarter", "the White Rose Centre", "Kirkgate Market"],
    business: ["Wellington Place", "the South Bank", "Park Square", "Leeds Dock"],
    industrial: ["Cross Green", "Stourton", "Thorpe Park", "Holbeck"],
    roads: ["M1", "M62", "M621", "A64"],
    water: ["Leeds Dock", "Granary Wharf", "the Leeds and Liverpool Canal", "the Aire and Calder Navigation"],
    parking: "The city-centre loop and inner ring road limit where vehicles can stop, and student areas like Headingley have busy terraced streets.",
    cleanAir: null,
    character: "Leeds is where the M1 meets the M62, with terraced suburbs, a compact centre and big distribution sites to the south.",
  },
  {
    slug: "glasgow", name: "Glasgow", region: "the west of Scotland",
    residential: ["the West End", "Shawlands", "Dennistoun", "Partick", "Bearsden", "Govanhill"],
    retail: ["Buchanan Galleries", "St Enoch Centre", "Silverburn", "Braehead"],
    business: ["the International Financial Services District", "the Merchant City", "Blythswood Square", "Finnieston"],
    industrial: ["Hillington Park", "Queenslie", "the Clyde Gateway", "Eurocentral"],
    roads: ["M8", "M74", "M77", "M80"],
    water: ["the River Clyde", "the Forth and Clyde Canal", "Spiers Wharf", "marinas on the Firth of Clyde"],
    parking: "Many tenement streets have controlled parking and shared closes, and the city centre has bus gates to watch for.",
    cleanAir: { text: "Glasgow has a Low Emission Zone in the city centre. Check whether your vehicle is affected.", url: "https://www.lowemissionzones.scot/", label: "Low Emission Zones Scotland" },
    character: "Glasgow's tenement flats, busy centre and Clyde-side industry make access details especially important.",
  },
  {
    slug: "liverpool", name: "Liverpool", region: "Merseyside",
    residential: ["Allerton", "Wavertree", "Woolton", "Crosby", "Aigburth", "West Derby"],
    retail: ["Liverpool ONE", "Bold Street", "the Edge Lane retail parks", "the Baltic Market"],
    business: ["the Commercial District", "the Royal Albert Dock", "the Baltic Triangle", "the Knowledge Quarter"],
    industrial: ["Speke", "Knowsley Industrial Park", "Seaforth", "Bootle"],
    roads: ["M62", "M57", "M58", "the Mersey tunnels"],
    water: ["the Royal Albert Dock", "Liverpool Marina", "the Leeds and Liverpool Canal", "the River Mersey"],
    parking: "Streets around Liverpool ONE have limited loading, and trips to the Wirral use the tolled Mersey tunnels.",
    cleanAir: null,
    character: "Liverpool mixes docklands, a busy waterfront centre and leafy southern suburbs, all linked to the M62.",
  },
  {
    slug: "newcastle", name: "Newcastle", region: "Tyne and Wear",
    residential: ["Jesmond", "Gosforth", "Heaton", "Fenham", "Whitley Bay", "Tynemouth"],
    retail: ["Eldon Square", "the Metrocentre", "Grainger Market", "Silverlink"],
    business: ["the Quayside", "Newcastle Helix", "the area around Central Station", "Cobalt Business Park"],
    industrial: ["Team Valley", "the Port of Tyne", "Benton", "Follingsby"],
    roads: ["A1 Western Bypass", "A19", "A69", "the Tyne Tunnel"],
    water: ["Royal Quays Marina", "St Peter's Marina", "the River Tyne", "the Port of Tyne"],
    parking: "Jesmond and Heaton have resident permit zones, and the Tyne Tunnel is tolled for crossings.",
    cleanAir: { text: "Newcastle has a Clean Air Zone in the city centre. Check whether your vehicle is affected.", url: GOV_CAZ, label: "GOV.UK Clean Air Zone checker" },
    character: "Newcastle jobs run either side of the Tyne, from Gateshead's Team Valley to the coast at Tynemouth.",
  },
  {
    slug: "sheffield", name: "Sheffield", region: "South Yorkshire",
    residential: ["Crookes", "Ecclesall", "Walkley", "Nether Edge", "Hillsborough", "Broomhill"],
    retail: ["Meadowhall", "Fargate", "the Moor Market", "Crystal Peaks"],
    business: ["Kelham Island", "the Heart of the City", "the Cultural Industries Quarter", "Sheffield Business Park"],
    industrial: ["the Lower Don Valley", "Attercliffe", "Tinsley", "the Advanced Manufacturing Park"],
    roads: ["M1 at Tinsley Viaduct", "Sheffield Parkway", "A61", "A57 Snake Pass"],
    water: ["Victoria Quays", "the Sheffield and Tinsley Canal", "the River Don"],
    parking: "Steep hills in Crookes and Walkley and narrow terraced streets mean access is worth checking before the day.",
    cleanAir: { text: "Sheffield has a Clean Air Zone in and around the city centre. Check whether your vehicle is affected.", url: GOV_CAZ, label: "GOV.UK Clean Air Zone checker" },
    character: "Sheffield is built on seven hills, with steelmaking heritage in the Don Valley and the Peak District on its doorstep.",
  },
  {
    slug: "bristol", name: "Bristol", region: "the South West",
    residential: ["Clifton", "Redland", "Bedminster", "Southville", "Bishopston", "Fishponds"],
    retail: ["Cabot Circus", "Cribbs Causeway", "Broadmead", "St Nicholas Market"],
    business: ["Temple Quarter", "Harbourside", "Redcliffe", "Aztec West"],
    industrial: ["Avonmouth", "St Philips Marsh", "Severnside", "Emersons Green"],
    roads: ["M5 at the Avonmouth Bridge", "M4/M5 Almondsbury interchange", "M32", "A4 Portway"],
    water: ["the Floating Harbour", "Bristol Marina", "Portishead Marina", "the Feeder Canal"],
    parking: "Residents' parking zones cover much of central Bristol, and Clifton's streets are steep and narrow.",
    cleanAir: { text: "Bristol has a Clean Air Zone in the city centre. Check whether your vehicle is affected.", url: GOV_CAZ, label: "GOV.UK Clean Air Zone checker" },
    character: "Bristol's harbourside centre, hilly suburbs and the Avonmouth docks each bring different access needs.",
  },
  {
    slug: "nottingham", name: "Nottingham", region: "the East Midlands",
    residential: ["West Bridgford", "Beeston", "Mapperley", "Sherwood", "Arnold", "Lenton"],
    retail: ["the Victoria Centre", "Hockley", "Castle Marina Retail Park", "Riverside Retail Park"],
    business: ["the Lace Market", "Castle Wharf", "Nottingham Science Park", "Trent Basin"],
    industrial: ["Colwick", "Bulwell", "Sherwood Business Park", "the area around East Midlands Airport"],
    roads: ["M1 junctions 24 to 27", "A52", "A610", "the A6514 Ring Road"],
    water: ["Castle Marina", "the Nottingham Canal", "the River Trent", "Trent Lock"],
    parking: "Tram lines and bus lanes in the city centre limit where vehicles can stop, while suburbs like West Bridgford are easier.",
    cleanAir: null,
    character: "Nottingham sits between the M1 and the River Trent, with student areas, a historic centre and busy retail parks.",
  },
];

const ROUTE_ROADS = {
  "birmingham-london": "M40 or M1 and M6", "london-manchester": "M1 and M6", "leeds-london": "M1", "bristol-london": "M4",
  "london-nottingham": "M1", "london-sheffield": "M1", "liverpool-london": "M1 and M6", "london-newcastle": "A1(M)",
  "birmingham-manchester": "M6", "birmingham-bristol": "M5", "birmingham-nottingham": "M42 and M1", "birmingham-liverpool": "M6",
  "birmingham-leeds": "M42 and M1", "birmingham-sheffield": "M42 and M1", "leeds-manchester": "M62", "liverpool-manchester": "M62",
  "manchester-sheffield": "A57 or A628 over the Pennines", "glasgow-manchester": "M6 and M74", "manchester-newcastle": "M62 and A1(M)",
  "bristol-manchester": "M5 and M6", "leeds-sheffield": "M1", "leeds-newcastle": "A1(M)", "leeds-liverpool": "M62",
  "leeds-nottingham": "M1", "glasgow-newcastle": "M74, M6 and A69", "glasgow-liverpool": "M74 and M6",
  "newcastle-sheffield": "A1(M) and M1", "nottingham-sheffield": "M1", "liverpool-sheffield": "M62 and M1",
  "bristol-nottingham": "M5, M42 and M1", "bristol-liverpool": "M5 and M6", "liverpool-newcastle": "M62 and A1(M)",
};

export const LOCAL_CITY_BY_SLUG = Object.fromEntries(LOCAL_CITIES.map((c) => [c.slug, c]));

export function cityRoutes(c) {
  return LOCAL_CITIES.filter((o) => o.slug !== c.slug)
    .map((o) => ({ to: o, roads: ROUTE_ROADS[[c.slug, o.slug].sort().join("-")] }))
    .filter((r) => r.roads);
}

const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0]);

// Which local facts each service uses, and how it describes them.
const SERVICE_LOCAL = {
  "man-and-van": { facet: "residential", lead: (c, a) => `Our ${c.name} man and van drivers work in flats and houses across ${list(a)}, as well as the city centre. Small moves, single items and tip runs can all be booked.` },
  "furniture-delivery": { facet: "retail", lead: (c, a) => `Bought a sofa or wardrobe at ${list(a)}? Book a driver to collect it from the store or a seller and deliver it to homes anywhere in ${c.name}.` },
  "same-day-courier": { facet: "business", lead: (c, a) => `Same-day courier jobs in ${c.name} often start in business areas like ${list(a)}. Book ASAP for an urgent run or schedule it for later today.` },
  "house-removals": { facet: "residential", lead: (c, a) => `Moving home in ${c.name}? Drivers cover areas like ${list(a)}, with vans and lorries for everything from studio flats to family homes.` },
  "car-transport": { facet: "roads", lead: (c, a) => `Car transport in ${c.name} covers private sales, dealer moves and non-runners, with transporters using routes like the ${list(a)}.` },
  "vehicle-recovery": { facet: "roads", lead: (c, a) => `Breakdowns around ${c.name} often happen on busy roads like the ${list(a)}. Book 24/7 and ASAP Recovery jobs go to recovery drivers available around the clock nearby.` },
  "motorbike-transport": { facet: "residential", lead: (c, a) => `Move a motorbike, scooter or moped to or from homes in ${list(a)}, a ${c.name} workshop or an event, strapped down on a suitable vehicle.` },
  "pallet-delivery": { facet: "industrial", lead: (c, a) => `Pallet jobs in ${c.name} often run to and from industrial areas like ${list(a)}, using tail-lift vans and lorries.` },
  "marketplace-collection": { facet: "retail", lead: (c, a) => `Found something on a marketplace in ${c.name}? Drivers can collect from sellers across the city, from shopping areas like ${list(a)} to private homes.` },
  "parcel-delivery": { facet: "business", lead: (c, a) => `Send parcels and boxes across ${c.name}, from offices in ${list(a)} to homes in the suburbs, booked ASAP or scheduled.` },
  "boat-transport": { facet: "water", lead: (c, a) => `Moving a boat in or out of ${c.name}? Local waters include ${list(a)}. Boats and trailers can be moved between home, storage, slipways and marinas.` },
  "machinery-haulage": { facet: "industrial", lead: (c, a) => `Move plant, machinery and workshop equipment to and from sites in ${c.name}, including industrial areas like ${list(a)}.` },
};

export function localService(service, c) {
  const svcIdx = SERVICE_PAGES.findIndex((s) => s.slug === service.slug);
  const cfg = SERVICE_LOCAL[service.slug];
  const pool = cfg.facet === "roads" ? c.residential : c[cfg.facet];
  const areas = pool.map((_, i) => pool[(i + svcIdx) % pool.length]);
  const allRoutes = cityRoutes(c);
  const routes = [0, 1, 2].map((i) => allRoutes[(svcIdx + i) % allRoutes.length]);
  const lead = cfg.lead(c, (cfg.facet === "roads" ? c.roads : areas).slice(0, 4));
  const access = [c.parking, ...(cfg.facet === "roads" ? [] : [`Main roads for ${service.name.toLowerCase()} jobs include the ${list(c.roads.slice(0, 3))}.`])];
  const pick = [svcIdx % 5, (svcIdx + 2) % 5].map((i) => service.faqs[i]);
  const faqs = [
    { q: `Which parts of ${c.name} do you cover for ${service.name.toLowerCase()}?`, a: `Anywhere in ${c.name} and across ${c.region}, including ${list(areas.slice(0, 3))}. Enter your pickup and drop-off to see your price.` },
    { q: `Is there anything to know about access in ${c.name}?`, a: `${c.parking}${c.cleanAir ? ` ${c.cleanAir.text}` : ""} Add access notes to your job so drivers can come prepared.` },
    { q: `Can I book ${service.name.toLowerCase()} from ${c.name} to ${routes[0].to.name}?`, a: `Yes. ${c.name} to ${routes[0].to.name} jobs usually use the ${routes[0].roads}. Book ASAP or schedule it as a Bid Job or Fixed Price Job.` },
    ...pick,
  ];
  return { areas, routes, lead, access, faqs };
}

// Town page title/description style for selected services (23 Dec 2026). Services not listed keep the default.
const LOCAL_DESC_TAIL = "Post your job free, compare quotes from document-checked drivers and track it live.";
const localDescDefault = (lead) => (n, a) => [
  `${lead} in ${n}, covering ${list(a.slice(0, 2))}. ${LOCAL_DESC_TAIL}`,
  `${lead} in ${n}, covering ${a[0]}. ${LOCAL_DESC_TAIL}`,
  `${lead} in ${n}. ${LOCAL_DESC_TAIL}`,
];
const compareTitle = (label) => (n) => [`${label} ${n} – Compare Quotes | CargoOne`, `${label} ${n} | CargoOne`];
const LOCAL_TITLE_STYLE = {
  "man-and-van": { title: compareTitle("Man with a Van"), desc: localDescDefault("Man with a van") },
  "house-removals": { title: compareTitle("House Removals"), desc: localDescDefault("House removals") },
  "furniture-delivery": { title: compareTitle("Furniture Delivery"), desc: localDescDefault("Furniture and large item delivery") },
  "parcel-delivery": { title: compareTitle("Parcel Delivery"), desc: localDescDefault("Parcel and large parcel delivery") },
  "pallet-delivery": { title: compareTitle("Pallet Delivery"), desc: localDescDefault("Pallet delivery") },
  "van-transport": { title: compareTitle("Van Transport"), desc: localDescDefault("Van transport") },
  "non-runner-car-transport": {
    title: (n) => [`Non-Runner Car Transport ${n} – Compare Quotes | CargoOne`, `Non-Runner Car Transport ${n} | CargoOne`, `Non-Runner Transport ${n} | CargoOne`],
    desc: localDescDefault("Non-runner car transport"),
  },
  "same-day-courier": {
    title: (n) => [`Same Day Courier ${n} – Urgent or Book 24/7 | CargoOne`, `Same Day Courier ${n} – Book 24/7 | CargoOne`, `Same Day Courier ${n} | CargoOne`],
    desc: (n, a) => [
      `Urgent same day courier in ${n}, covering ${list(a.slice(0, 2))}. Book ASAP Transport or post your job free and compare quotes. Track it live.`,
      `Urgent same day courier in ${n}, covering ${a[0]}. Book ASAP Transport or post your job free and compare quotes. Track it live.`,
      `Urgent same day courier in ${n}. Book ASAP Transport or post your job free and compare quotes. Track it live.`,
    ],
  },
  "vehicle-recovery": {
    title: (n) => [`Vehicle Recovery ${n} – Car & Van, Book 24/7 | CargoOne`, `Vehicle Recovery ${n} – Book 24/7 | CargoOne`, `Vehicle Recovery ${n} | CargoOne`],
    desc: (n, a) => [
      `Broken down in ${n}? Book ASAP Recovery for cars and vans, or post a Bid Job for a non-runner. Covering ${list(a.slice(0, 2))}. Track it live.`,
      `Broken down in ${n}? Book ASAP Recovery for cars and vans, or post a Bid Job for a non-runner. Covering ${a[0]}. Track it live.`,
      `Broken down in ${n}? Book ASAP Recovery for cars and vans, or post a Bid Job for a non-runner. Track your driver live.`,
    ],
  },
};
const localTitleFor = (service, c, fallbackTitle) => {
  const s = LOCAL_TITLE_STYLE[service.slug];
  return s ? fit(60, ...s.title(c.name)) : fallbackTitle;
};
const localDescFor = (service, c, areas, fallbackDesc) => {
  const s = LOCAL_TITLE_STYLE[service.slug];
  return s ? fit(155, ...s.desc(c.name, areas)) : fallbackDesc;
};

export function serviceCitySeo(service, c) {
  const { areas } = localService(service, c);
  return {
    path: `/services/${service.slug}/${c.slug}`,
    title: localTitleFor(service, c, `${service.name} in ${c.name} – Book 24/7 | CargoOne`),
    h1: `${service.name} in ${c.name} – book 24/7`,
    description: localDescFor(service, c, areas, `${service.name} in ${c.name}, including ${list(areas.slice(0, 2))}. Get a quote, book a document-checked driver and track it live.`),
  };
}

export function serviceCityJsonLd(service, c, faqs) {
  return [
    faqJsonLd(faqs),
    breadcrumbJsonLd([["Home", "/"], ["Services", "/services"], [service.name, `/services/${service.slug}`], [c.name, `/services/${service.slug}/${c.slug}`]]),
  ];
}

export function cityHubFaqs(c) {
  const r = cityRoutes(c);
  return [
    { q: `Which areas of ${c.name} do you cover?`, a: `All of ${c.name} and ${c.region}, from homes in ${list(c.residential.slice(0, 3))} to business and industrial areas like ${list([c.business[0], c.industrial[0]])}.` },
    { q: `Can I book a courier in ${c.name} right now?`, a: `Yes. You can book 24/7. ASAP Transport and ASAP Recovery jobs go to drivers available around the clock near the pickup, and you can follow your driver live once one accepts.` },
    { q: `What should I know about parking and access in ${c.name}?`, a: `${c.parking}${c.cleanAir ? ` ${c.cleanAir.text}` : ""}` },
    { q: `Do you do longer journeys from ${c.name}?`, a: `Yes. Popular runs include ${list(r.slice(0, 3).map((x) => `${x.to.name} via the ${x.roads}`))}.` },
    { q: `Which booking types can I use in ${c.name}?`, a: "ASAP Transport, ASAP Recovery, Bid Jobs and Fixed Price Jobs are all available. Choose the one that fits when you book." },
  ];
}

export function cityHubSeo(c) {
  return {
    path: `/couriers/${c.slug}`,
    title: `Couriers & Man and Van in ${c.name} – Book 24/7 | CargoOne`,
    h1: `Couriers and man and van in ${c.name}`,
    intro: `${c.character} Get a quote for any job in ${c.name} and ${c.region}, book 24/7, and track your document-checked driver live.`,
    description: `Couriers, man and van, removals, recovery and more in ${c.name} and ${c.region}. Get a quote, book 24/7 and track your driver live.`,
  };
}

export function cityHubJsonLd(c, faqs) {
  return [faqJsonLd(faqs), breadcrumbJsonLd([["Home", "/"], ["Couriers", "/couriers"], [c.name, `/couriers/${c.slug}`]])];
}

export const COURIERS_INDEX_SEO = {
  path: "/couriers",
  title: "Couriers & Man and Van by City | CargoOne",
  h1: "Couriers and man and van by city",
  description: "Find couriers, man and van, removals and vehicle recovery in major UK cities. Get a quote, book 24/7 and track your driver live.",
};

// ---------- SEO Phase 3 · Batch 2: extra national service pages (/services/{slug}) ----------
// Kept separate from SERVICE_PAGES so the existing /services index and Wave 1 hubs are unchanged.
const VEHICLE_FAQ_TRACK = { q: "Can I track it?", a: "Yes. Once the driver sets off you can follow them on the map, and you'll get photo proof at delivery." };

export const EXTRA_SERVICE_PAGES = [
  {
    slug: "non-runner-car-transport", name: "Non-Runner Car Transport", heroImage: "/images/recovery-truck-hero.webp", image: "vehicles", recovery247: true,
    intro: "Move a car that won't start, won't drive or isn't road legal, from a driveway, garage, car park or yard. Book 24/7 as an ASAP job, an open bid or a fixed-price booking.",
    moves: ["Cars that won't start", "SORN and untaxed vehicles", "Project and restoration cars", "Cars with flat tyres or seized brakes", "Cars going for repair or scrap", "Vehicles with no keys"],
    vehicles: ["Light Recovery Van", "Pickup Recovery", "3.5T Recovery Truck", "Car Transporter", "Heavy Recovery / Lowloader"],
    related: ["vehicle-recovery", "car-transport", "classic-car-transport"],
    faqs: [
      { q: "What counts as a non-runner?", a: "Any vehicle that can't be driven onto the truck, for example one that won't start, has no keys, or has damaged wheels or brakes." },
      { q: "Will the driver have a winch?", a: "Say in the job whether the car rolls, steers and brakes. Drivers can then bring a winch, skates or a second person if needed." },
      { q: "Can you collect from a tight driveway or underground car park?", a: "Add access notes, including height limits and space to load. Drivers see this before they accept, so they can bring a suitable vehicle." },
      { q: "Can I book a non-runner collection right now?", a: "Yes. You can book 24/7. Choose ASAP and your job goes to recovery drivers available near the pickup, or schedule it for a date that suits you." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "classic-car-transport", name: "Classic Car Transport", image: "vehicles", heroImage: "/images/classic-car-transport-hero.webp",
    intro: "Move a classic, vintage or prestige car to a show, a restorer, a new owner or storage, on an open transporter or an enclosed trailer.",
    moves: ["Classic and vintage cars", "Prestige and sports cars", "Cars going to shows and auctions", "Restoration projects", "Cars going into or out of storage", "Low-clearance vehicles"],
    vehicles: ["Enclosed Trailer Van", "Car Transporter", "Flatbed Truck"],
    related: ["car-transport", "non-runner-car-transport", "vehicle-recovery"],
    faqs: [
      { q: "Can I ask for enclosed transport?", a: "Yes. Choose an enclosed trailer or say so in the job, and only drivers with a suitable vehicle can take it." },
      { q: "My car is low. Will that be a problem?", a: "Add the ground clearance and any spoilers or splitters in the notes so drivers can bring suitable ramps." },
      { q: "Can you deliver to a show or auction?", a: "Yes. Add the venue's address, the arrival time and any entry reference the organisers have given you." },
      { q: "What if the car doesn't run?", a: "Say so in the job. Drivers with a winch can be matched to it." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "van-transport", name: "Van Transport", image: "vans", heroImage: "/images/van-road-hero.webp",
    intro: "Move a van without driving it, whether you've bought one online, need a fleet vehicle moved or have a van that won't run.",
    moves: ["Small and medium vans", "Long wheelbase vans", "Luton and box vans", "Campervan conversions", "Fleet and company vans", "Non-running vans"],
    vehicles: ["Car Transporter", "3.5T Recovery Truck", "7.5T Recovery Truck", "Heavy Recovery / Lowloader"],
    related: ["car-transport", "non-runner-car-transport", "vehicle-recovery"],
    faqs: [
      { q: "What details do I need to give?", a: "The make and model, its rough size and weight, whether it runs, and any access limits at pickup or drop-off." },
      { q: "Can you move a loaded van?", a: "Tell us if anything is inside and how heavy it is. It's usually best to empty the van before it's moved." },
      { q: "Can you collect from a dealer or auction?", a: "Yes. Add the collection address and any release reference the site needs." },
      { q: "Can I book van transport at short notice?", a: "Yes. Choose ASAP and your job goes to nearby drivers who are online, or schedule it for later." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "caravan-transport", name: "Caravan Transport", image: "caravans",
    intro: "Get a touring caravan towed between home, storage, a dealer, a workshop or a site by a driver with a suitable tow vehicle.",
    moves: ["Touring caravans", "Caravans bought privately or from a dealer", "Moves to and from storage", "Trips to service and repair workshops", "Moves to holiday parks and sites", "Trailer tents and folding campers"],
    vehicles: ["Caravan Transport", "Other (tow vehicle with trailer)"],
    related: ["static-caravan-transport", "horsebox-and-trailer-transport", "car-transport"],
    faqs: [
      { q: "What details do you need?", a: "The caravan's length, its weight, the type of hitch, and access details at both ends." },
      { q: "Does the caravan need to be roadworthy?", a: "For towing, the caravan's tyres, brakes and lights need to be safe to use. If they aren't, say so and describe the problem so a suitable driver can take the job." },
      { q: "Can you collect from a storage site?", a: "Yes. Add the site name, opening times and any gate codes or booking reference the driver needs." },
      { q: "Should I empty the caravan first?", a: "Secure or remove loose items and close all windows, vents and roof lights before the driver arrives." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "static-caravan-transport", name: "Static Caravan Transport", image: "static_caravans",
    seoTitle: "Static Caravan Transport UK | CargoOne",
    seoDescription: "Move a static caravan or holiday lodge anywhere in the UK. Post your job free, compare caravan transport drivers' prices and book 24/7.",
    intro: "Move a static caravan or holiday lodge between parks, dealers and private land, with a driver and vehicle suited to the size and access.",
    moves: ["Static caravans", "Holiday homes", "Moves between holiday parks", "Deliveries from dealers", "Moves onto private land", "Removals for replacement"],
    vehicles: ["Static Caravan Transport", "Flatbed Truck", "Heavy Recovery / Lowloader"],
    related: ["caravan-transport", "machinery-haulage", "freight-and-haulage"],
    faqs: [
      { q: "What do I need to tell you?", a: "The length, width and weight if you know it, plus access details at both sites, including gates, slopes and overhead cables." },
      { q: "Who prepares the caravan for the move?", a: "Disconnecting services, removing skirting and preparing the caravan is usually arranged with the park. Check with them and add what's been done to the job." },
      { q: "Can you move very wide units?", a: "Wide units may need extra planning, permits or escorts. Contact us first so we can check what's possible." },
      { q: "Can the park help on the day?", a: "Add a contact at each park and any times you're allowed to move, so the driver can plan around them." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "horsebox-and-trailer-transport", name: "Horsebox and Trailer Transport", image: "vehicles", heroImage: "/images/horsebox-hero-v2.webp",
    intro: "Have a horse trailer, horsebox or general-purpose trailer towed or carried between home, a yard, a dealer or a workshop.",
    moves: ["Horse trailers", "Small horseboxes", "Car and plant trailers", "Box and livestock trailers", "Trailers bought privately", "Non-running horseboxes"],
    vehicles: ["Other (tow vehicle with trailer)", "Flatbed Truck", "3.5T Recovery Truck", "7.5T Recovery Truck", "Heavy Recovery / Lowloader"],
    related: ["caravan-transport", "vehicle-recovery", "agricultural-machinery-transport"],
    faqs: [
      { q: "Do you move animals?", a: "This service is for moving the horsebox or trailer itself. If you need animals moved, contact us first." },
      { q: "What details do you need?", a: "The type of trailer or horsebox, its size and weight, the hitch type, and whether it runs or rolls." },
      { q: "Can you move a horsebox that won't start?", a: "Yes. Say so in the job and add its size and weight so a recovery driver with a suitable vehicle can take it." },
      { q: "Can you collect from a yard or field?", a: "Add access notes, including the ground conditions and gate widths, so the driver can bring a suitable vehicle." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "single-item-delivery", name: "Single Item Delivery", image: "single_items",
    intro: "Move one large or awkward item, like a sofa, fridge, wardrobe or piano stool, without booking a full removal.",
    moves: ["Sofas and armchairs", "Fridges, freezers and washing machines", "Beds and mattresses", "Wardrobes and cabinets", "Bikes and gym equipment", "Items too big for a parcel courier"],
    vehicles: ["Small Van", "Short Wheelbase Van", "Long Wheelbase Van", "Luton Van"],
    related: ["man-and-van", "furniture-delivery", "marketplace-collection"],
    faqs: [
      { q: "Will the driver carry it in?", a: "Say whether you need help carrying, and how many floors and stairs there are, so drivers can plan the right help." },
      { q: "How do I describe the item?", a: "Add its size, rough weight and a photo if you can. This helps match a vehicle that fits it." },
      { q: "Can I book for today?", a: "Yes. Choose ASAP and your job goes to nearby drivers who are online, or pick a date and time." },
      { q: "Can you collect from a shop?", a: "Yes. Add the store address and any collection reference." },
      { q: "Will I get proof of delivery?", a: "Yes. The driver uploads a photo when the item is delivered." },
    ],
  },
  {
    slug: "office-removals", name: "Office Removals", image: "office_moves",
    intro: "Move desks, chairs, IT equipment and archive boxes to a new office, a storage unit or between sites, with vehicles sized to the job.",
    moves: ["Desks, chairs and meeting tables", "IT equipment and screens", "Filing cabinets and archive boxes", "Small office and studio moves", "Moves between sites", "Office clear-outs"],
    vehicles: ["Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift", "7.5 Tonne Lorry"],
    related: ["house-removals", "business-and-retail-deliveries", "document-courier"],
    faqs: [
      { q: "Can you move us out of hours?", a: "Yes. Choose the date and time that suits you, including evenings and weekends, when you post the job." },
      { q: "How do I list everything?", a: "Add the main items, the number of boxes and the floors at each end. Photos help drivers judge the vehicle and help needed." },
      { q: "Is there a lift or loading bay?", a: "Say so in the job, along with any building rules or booking times for lifts and loading bays." },
      { q: "Do you pack IT equipment?", a: "Packing isn't included as standard. Back up data, pack and label equipment before the driver arrives." },
      { q: "Can I use a business account?", a: "See our business page for more on using CargoOne for your company." },
    ],
  },
  {
    slug: "student-moves", name: "Student Moves", image: "house_moves",
    intro: "Move into or out of halls or a shared house, take your things home for the summer or move into storage, with a driver and van sized to your stuff.",
    moves: ["Moves into and out of halls", "Shared house moves", "Boxes, suitcases and bags", "Desks, chairs and small furniture", "Moves home at the end of term", "Storage unit runs"],
    vehicles: ["Small Van", "Short Wheelbase Van", "Long Wheelbase Van", "Luton Van"],
    related: ["man-and-van", "house-removals", "single-item-delivery"],
    faqs: [
      { q: "Can friends share one move?", a: "Yes. Add every pickup and drop-off and list everyone's items so the driver knows what to expect." },
      { q: "How big a van do I need?", a: "A few boxes and bags fit a small van. A room's worth of furniture usually needs a long wheelbase or Luton van." },
      { q: "Can you collect from halls?", a: "Yes. Add the block name, any loading area and any move-out times the halls have given you." },
      { q: "Can I book at short notice?", a: "Yes. Choose ASAP for a same-day move, or book ahead for busy weeks at the start and end of term." },
      { q: "Do I need to be there?", a: "Someone should be at pickup and drop-off. You can add a friend's contact details if you can't be there." },
    ],
  },
  {
    slug: "long-distance-removals", name: "Long Distance Removals", image: "long_distance_uk",
    intro: "Move home across the UK, from England to Scotland or Wales or the length of the country, with one driver taking your belongings door to door.",
    moves: ["Full house moves across the UK", "Flat moves to another city", "Part-loads and single rooms", "Moves into storage near your new home", "Furniture and white goods", "Boxed belongings"],
    vehicles: ["Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift", "7.5 Tonne Lorry", "18 Tonne Lorry"],
    related: ["house-removals", "man-and-van", "furniture-delivery"],
    faqs: [
      { q: "Does the same driver do the whole journey?", a: "Yes. The driver who collects your belongings delivers them, with no depot in between." },
      { q: "How far ahead should I book?", a: "Book as soon as you know your moving date to get the most choice of drivers." },
      { q: "Can the move take two days?", a: "Very long moves may need two days. Agree timings with your driver in the app before the day." },
      { q: "Can I compare prices?", a: "Post it as a Bid Job and drivers send their own prices, or set your own price with a Fixed Price Job." },
      { q: "Should I pack before the driver arrives?", a: "Yes. Have everything boxed and labelled, with fragile items clearly marked." },
    ],
  },
  {
    slug: "shipping-container-transport", name: "Shipping Container Transport", image: "shipping_containers",
    seoTitle: "Shipping Container Delivery & Collection UK | CargoOne",
    seoDescription: "Shipping container delivery and collection across the UK, 20ft and 40ft. Post your job free and compare HIAB and haulage drivers' prices.",
    intro: "Move a storage or shipping container to a farm, site, yard or business, on a vehicle with a crane or the right equipment for unloading.",
    moves: ["10, 20 and 40 foot containers", "Storage containers", "Site offices and welfare units", "Containers bought privately", "Moves between yards and sites", "Empty container deliveries"],
    vehicles: ["Shipping Container Capable", "Hiab Crane Vehicle", "Flatbed Truck", "Curtain Side Vehicle"],
    related: ["freight-and-haulage", "machinery-haulage", "building-materials-delivery"],
    faqs: [
      { q: "How is the container unloaded?", a: "Usually by crane on the vehicle. Say whether there's a crane or forklift on site, or if the driver needs to bring one." },
      { q: "What access is needed?", a: "Firm, level ground, room to manoeuvre and no overhead cables where it's placed. Add photos of the spot if you can." },
      { q: "Can you move a loaded container?", a: "Tell us what's inside and the total weight so drivers with a suitable vehicle can take the job." },
      { q: "What sizes can you move?", a: "Add the container's length and weight. Drivers see this before they accept." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "agricultural-machinery-transport", name: "Agricultural Machinery Transport", image: "agricultural",
    intro: "Move tractors, quad bikes, trailers and farm equipment between farms, dealers, workshops and shows, on flatbeds, lowloaders or crane lorries.",
    moves: ["Compact and vintage tractors", "Farm trailers and implements", "Quad bikes and utility vehicles", "Mowers and grounds equipment", "Machinery bought at auction", "Non-running farm machinery"],
    vehicles: ["Flatbed Truck", "Hiab Crane Vehicle", "Heavy Recovery / Lowloader", "7.5 Tonne Lorry", "18 Tonne Lorry"],
    related: ["machinery-haulage", "horsebox-and-trailer-transport", "freight-and-haulage"],
    faqs: [
      { q: "What details do you need?", a: "The make and model, weight, dimensions, and whether it can be driven on or needs lifting or winching." },
      { q: "Can you collect from a field or yard?", a: "Add access notes, including ground conditions and gate widths, so the driver can bring a suitable vehicle." },
      { q: "Can you collect from a farm auction?", a: "Yes. Add the lot number and any collection reference." },
      { q: "Can you move very large machinery?", a: "For abnormal loads that need permits or escorts, contact us first so we can check what's possible." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "building-materials-delivery", name: "Building Materials Delivery", image: "building_materials",
    intro: "Get timber, plasterboard, bricks, tiles and other materials collected from a merchant or yard and delivered to your site or home.",
    moves: ["Timber and sheet materials", "Plasterboard and insulation", "Bricks, blocks and paving", "Tiles, sanitaryware and kitchens", "Bagged aggregates on pallets", "Tools and site equipment"],
    vehicles: ["Long Wheelbase Van", "Luton Van with Tail Lift", "Flatbed Truck", "Hiab Crane Vehicle", "7.5 Tonne Lorry"],
    related: ["pallet-delivery", "shipping-container-transport", "machinery-haulage"],
    faqs: [
      { q: "Can you collect from a builders' merchant?", a: "Yes. Add the merchant's address and your order reference." },
      { q: "Can the driver offload with a crane?", a: "Choose a crane vehicle or say you need one in the job. Add where materials should be placed." },
      { q: "Can you deliver to a building site?", a: "Yes. Add site rules, delivery times and a site contact." },
      { q: "How do I describe the load?", a: "List the materials, quantities and rough weights, and whether they're on pallets." },
      { q: "Will I get proof of delivery?", a: "Yes. The driver uploads photos when the materials are delivered." },
    ],
  },
  {
    slug: "event-equipment-transport", name: "Event Equipment Transport", image: "event_equipment",
    intro: "Move staging, sound and lighting kit, exhibition stands and market stalls to venues and back, booked for the times you need.",
    moves: ["Exhibition stands and displays", "Sound and lighting equipment", "Staging and marquees", "Market stall and pop-up kit", "Furniture for events", "Return trips after the event"],
    vehicles: ["Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift", "7.5 Tonne Lorry"],
    related: ["business-and-retail-deliveries", "freight-and-haulage", "same-day-courier"],
    faqs: [
      { q: "Can I book a return trip?", a: "Yes. Post the delivery and the collection as separate jobs, each with its own time." },
      { q: "Can you deliver to a venue loading dock?", a: "Yes. Add the venue's delivery instructions and booking times." },
      { q: "What if timings are tight?", a: "Add the latest arrival time in the job so drivers can check it suits them before they accept." },
      { q: "Do drivers help set up?", a: "Set-up isn't included as standard. Say if you need help unloading." },
      { q: "Can I track the delivery?", a: "Yes. You can follow your driver live on the map." },
    ],
  },
  {
    slug: "document-courier", name: "Document Courier", image: "documents",
    intro: "Send contracts, legal papers, keys and other important documents straight to the recipient with a dedicated driver.",
    moves: ["Contracts and legal documents", "Signed originals", "Keys and access cards", "Tender and bid documents", "Medical and professional records", "Small items for businesses"],
    vehicles: ["Motorcycle Courier", "Small Van"],
    related: ["same-day-courier", "parcel-delivery", "business-and-retail-deliveries"],
    faqs: [
      { q: "Is it delivered directly?", a: "Yes. The driver who collects your documents delivers them, with no sorting centre in between." },
      { q: "Can I send it today?", a: "Yes. Choose ASAP and your job goes to nearby drivers who are online." },
      { q: "Can I get proof of delivery?", a: "Yes. The driver uploads a photo, and the recipient's signature where available." },
      { q: "How should I pack documents?", a: "Use a sealed envelope or document wallet, clearly addressed to the recipient." },
      { q: "Can I name who should receive it?", a: "Yes. Add the recipient's name and phone number to the job." },
    ],
  },
  {
    slug: "fragile-and-high-value-delivery", name: "Fragile and High-Value Delivery", image: "fragile_high_value",
    intro: "Move artwork, antiques, mirrors, glass and other delicate items with a driver who knows the item needs extra care.",
    moves: ["Artwork and framed prints", "Antiques and collectables", "Mirrors and glass", "Musical instruments", "Electronics and AV equipment", "Ceramics and sculpture"],
    vehicles: ["Small Van", "Short Wheelbase Van", "Long Wheelbase Van", "Luton Van"],
    related: ["furniture-delivery", "single-item-delivery", "parcel-delivery"],
    faqs: [
      { q: "How do drivers know it's fragile?", a: "Mark the job as fragile and describe the item. Drivers see this before they accept." },
      { q: "Should I pack the item?", a: "Yes. Wrap and protect it well before the driver arrives, and say if you need blankets or straps." },
      { q: "Can I check the item on delivery?", a: "Yes. The driver uploads photos at delivery, and you can check the item with them before they leave." },
      { q: "What if the item is very valuable?", a: "Check whether you need your own insurance for its value before you book." },
      { q: "Can I track it?", a: "Yes. You can follow your driver live on the map." },
    ],
  },
  {
    slug: "garden-and-outdoor-items", name: "Garden and Outdoor Items", image: "garden_outdoor",
    intro: "Move garden furniture, sheds, hot tubs, ride-on mowers and plant pots between homes, stores and sellers.",
    moves: ["Garden furniture and BBQs", "Flat-pack sheds and greenhouses", "Hot tubs", "Ride-on mowers", "Large plant pots and planters", "Play equipment and trampolines"],
    vehicles: ["Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift", "Flatbed Truck"],
    related: ["single-item-delivery", "marketplace-collection", "man-and-van"],
    faqs: [
      { q: "Can you move a hot tub?", a: "Yes. Add its size and weight, and access at both ends, including gates and steps." },
      { q: "Can you collect from a garden centre?", a: "Yes. Add the store address and any order reference." },
      { q: "Do you take items through the house?", a: "Say whether items need to go through the house or round the side, and add gate widths." },
      { q: "Can I book for today?", a: "Yes. Choose ASAP and your job goes to nearby drivers who are online." },
      { q: "Will I get proof of delivery?", a: "Yes. The driver uploads photos when the job is done." },
    ],
  },
  {
    slug: "freight-and-haulage", name: "Freight and Haulage", image: "freight",
    intro: "Book lorries and HGVs for full loads, part loads and bulk goods across the UK, with vehicles matched to the weight and size.",
    moves: ["Full and part loads", "Palletised goods", "Bulk stock for warehouses", "Long-distance haulage", "Return loads", "Loads needing tail lifts or cranes"],
    vehicles: ["7.5 Tonne Lorry", "18 Tonne Lorry", "Curtain Side Vehicle", "Articulated HGV", "Hiab Crane Vehicle", "Refrigerated Vehicle"],
    related: ["pallet-delivery", "machinery-haulage", "business-and-retail-deliveries"],
    faqs: [
      { q: "What details do you need?", a: "What's being moved, total weight, number of pallets or dimensions, and loading facilities at each end." },
      { q: "Can I compare prices?", a: "Post it as a Bid Job and drivers send their own prices, or set your own price with a Fixed Price Job." },
      { q: "Do you have refrigerated vehicles?", a: "Choose a refrigerated vehicle when you book, and drivers with one can take the job." },
      { q: "Is there a forklift needed?", a: "Say whether there's a forklift or loading bay at each end, or choose a vehicle with a tail lift." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "business-and-retail-deliveries", name: "Business and Retail Deliveries", image: "retail_business",
    intro: "Move stock, orders and equipment for your business, from shop restocks and customer deliveries to runs between sites.",
    moves: ["Shop restocks and stock transfers", "Customer orders and deliveries", "Shop fittings and displays", "Trade and wholesale orders", "Returns and collections", "Runs between sites"],
    vehicles: ["Small Van", "Long Wheelbase Van", "Luton Van with Tail Lift", "7.5 Tonne Lorry"],
    related: ["same-day-courier", "pallet-delivery", "freight-and-haulage"],
    faqs: [
      { q: "Can I book regular runs?", a: "Yes. You can post jobs as often as you need." },
      { q: "Can my customers track the delivery?", a: "You can follow the driver live and get photo proof of delivery to share." },
      { q: "Can I book a delivery for today?", a: "Yes. Choose ASAP and your job goes to nearby drivers who are online." },
      { q: "Do you offer business accounts?", a: "See our business page for more on using CargoOne for your company." },
      { q: "Can you collect from a warehouse?", a: "Yes. Add the warehouse address, loading times and any reference." },
    ],
  },
  // Item pages (jobs-feed task). `guide` adds prepare / details / booking-type sections; `recentJobs` shows the anonymised feed.
  {
    slug: "sofa-delivery", name: "Sofa Delivery", image: "furniture", recentJobs: true, jobCategory: "furniture_delivery",
    intro: "Move a sofa, corner unit or armchair between homes, from a shop or after a marketplace sale. Post the job, compare drivers and book 24/7.",
    moves: ["Two and three-seater sofas", "Corner and modular sofas", "Sofa beds", "Armchairs and footstools", "Recliners", "Sofas bought second-hand or online"],
    vehicles: ["Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift"],
    related: ["furniture-delivery", "marketplace-collection", "man-and-van"],
    guide: {
      prepare: ["Remove cushions, throws and any loose parts and bag them up", "Take the feet off if they unscrew, and keep the screws in a taped bag", "Measure the sofa and check it fits through doors, hallways and stair turns at both ends", "Clear a path from the sofa to the door before the driver arrives"],
      details: ["The type of sofa and its length, depth and height", "Whether it splits into sections or has removable arms", "Floors, stairs and whether there's a lift at each end", "Whether you need a second person to help carry it", "Parking or loading limits near either address"],
      booking: "A Bid Job suits most sofa moves: drivers send their own prices and you compare them before you accept. If you already know what you want to pay, post a Fixed Price Job instead.",
    },
    faqs: [
      { q: "Will the driver carry the sofa?", a: "Say whether you need help carrying it and how many floors and stairs there are. Drivers see this before they quote, and you can ask for a second person." },
      { q: "Can you collect a sofa I bought online?", a: "Yes. Add the seller's address, any collection reference and when they're available." },
      { q: "My sofa is very large. Will it fit in a van?", a: "Add the measurements and whether it comes apart. Drivers can then choose a suitable van, such as a Luton." },
      { q: "When can I book?", a: "You can book 24/7. Pick the date that suits you when you post the job." },
      { q: "How much does corner sofa delivery usually cost?", a: "It depends on the sofa's size and weight, the distance, stairs or lifts at each end and whether two people are needed. Post your job free as a Bid Job and drivers send their own prices, so you can compare before you accept." },
      { q: "How much extra does fast sofa delivery cost?", a: "If you need it moved urgently, book ASAP Transport and you'll see the price before you confirm. For a planned date, a Bid Job lets you compare prices from drivers first." },
      { q: "What's a fair delivery and installation charge for a large sofa?", a: "Describe the sofa, the stairs and any assembly you need, such as fitting feet or joining sections. Drivers price the job from those details, and you can compare offers before choosing one." },
      { q: "What's included in a sofa delivery?", a: "Collection, the journey and carrying the sofa to the room you agree with the driver. Extras like assembly or a second person should be added to the job so drivers can include them in their price." },
      { q: "I live in a flat with shared stairs. What should I check before booking?", a: "Measure the sofa and the narrowest door, landing and stair turn on the route, and check whether there's a lift and how big it is. Add these details and the floor number to your job." },
      { q: "Can two people carry a corner sofa bed upstairs?", a: "Corner sofa beds are heavy and often split into sections. Say how many floors there are and ask for a second person in the job so drivers come prepared." },
      { q: "Can I arrange sofa delivery for after I move house?", a: "Yes. Post the job with the date you want, even weeks ahead, and choose a driver once you've compared prices." },
      { q: "I need a sofa moved before the end of the month. How can I compare prices?", a: "Post it free as a Bid Job with your dates. Drivers send their prices, and you can compare them before you accept one." },
      { q: "Are same-day or next-day sofa deliveries available?", a: "You can book 24/7. For urgent moves, ASAP Transport sends your job to available drivers near the pickup. For a set day, post a Bid Job or a Fixed Price Job." },
      { q: "Do you deliver sofas across the UK, including Devon and Cornwall?", a: "Yes. You can post sofa jobs anywhere in the UK, from local moves to long-distance deliveries." },
      { q: "How do I move a heavy sofa without damaging it?", a: "Remove cushions and unscrew the feet, wrap it in blankets or covers, and clear the route before the driver arrives. Let the driver advise on the best way to lift and load it." },
      { q: "Will the driver assemble my sofa?", a: "Simple jobs like refitting feet or joining sections can be agreed with the driver. Say exactly what you need in the job so drivers can quote for it." },
    ],
  },
  {
    slug: "piano-transport", name: "Piano Transport", image: "fragile_high_value", recentJobs: true,
    intro: "Move an upright or digital piano between homes, to a school or studio, or after a sale. Describe the piano and the access, and drivers with suitable vehicles can quote.",
    moves: ["Upright pianos", "Digital and electric pianos", "Keyboards and stands", "Piano stools and benches", "Pianos bought second-hand", "Moves to schools, studios and venues"],
    vehicles: ["Long Wheelbase Van", "Luton Van with Tail Lift"],
    related: ["single-item-delivery", "house-removals", "furniture-delivery"],
    guide: {
      prepare: ["Close and lock the lid, or tape it shut with tape that won't mark the finish", "Remove music, ornaments and anything stored inside the stool", "Measure the piano and the narrowest doorway, hallway and stair turn on the route", "Make sure the floor and path are clear and dry"],
      details: ["The type of piano and its height, width and depth", "Its approximate weight, if you know it", "Access at both ends: steps, stairs, floors and whether there's a lift", "How far the van can park from the door", "How many people you think the move will need"],
      booking: "Post it as a Bid Job so drivers can price the job from your details about access, stairs and weight. If you want a set price, use a Fixed Price Job, and only drivers happy with that price and the access will accept.",
    },
    faqs: [
      { q: "What should I include in the job?", a: "Mention access, stairs and weight in the job so suitable drivers can quote. Add measurements and photos of the route if you can." },
      { q: "Are your drivers specialist piano movers?", a: "CargoOne drivers are document-checked courier and van drivers, not specialist piano movers. Describe the piano and access fully so drivers can decide whether the job suits them." },
      { q: "Can you move a grand piano?", a: "Describe it in the job, with its size, weight and access. Drivers can then decide whether they have a suitable vehicle and team." },
      { q: "Will the piano need tuning after the move?", a: "Pianos are often retuned after a move. That isn't part of the delivery, so arrange it separately." },
    ],
  },
  {
    slug: "appliance-delivery", name: "Appliance Delivery", image: "single_items", recentJobs: true,
    intro: "Move a washing machine, fridge, freezer, cooker or dishwasher between homes, from a shop or after a marketplace sale. Book 24/7 and track the driver live.",
    moves: ["Washing machines and tumble dryers", "Fridges, freezers and American-style fridge freezers", "Cookers and range cookers", "Dishwashers", "Microwaves and small appliances", "Appliances bought second-hand"],
    vehicles: ["Small Van", "Short Wheelbase Van", "Long Wheelbase Van", "Luton Van with Tail Lift"],
    related: ["single-item-delivery", "marketplace-collection", "man-and-van"],
    guide: {
      prepare: ["Disconnect the appliance before collection; gas cookers should be disconnected by a qualified engineer", "Empty and defrost fridges and freezers, and dry them out", "Fit transit bolts to a washing machine if you still have them", "Drain any water from hoses, and tape doors and loose shelves shut"],
      details: ["The type of appliance and its height, width and depth", "Whether it's free-standing and already disconnected", "Floors, stairs and doorways at both ends", "Whether you need help carrying it", "Whether the old appliance needs taking away (say so clearly)"],
      booking: "A Fixed Price Job works well for a single appliance on a simple route. For heavy items, stairs or several appliances, a Bid Job lets drivers price in the work involved.",
    },
    faqs: [
      { q: "Will the driver install or plumb in the appliance?", a: "No. Drivers move the appliance. Installation, plumbing and gas work should be arranged separately with a qualified person." },
      { q: "Can a fridge be transported lying down?", a: "It's usually best to keep a fridge upright. Check the manufacturer's advice and mention it in the job." },
      { q: "Can you collect from a shop or seller?", a: "Yes. Add the address, any order or collection reference and when it's ready." },
    ],
  },
  {
    slug: "bike-and-bicycle-delivery", name: "Bike and Bicycle Delivery", image: "single_items", recentJobs: true,
    intro: "Send a bicycle, e-bike or cargo bike across town or across the UK, whether you've sold it, bought it or are moving home. Book 24/7.",
    moves: ["Road, mountain and hybrid bikes", "Electric bikes", "Cargo and tandem bikes", "Children's bikes", "Bikes bought or sold online", "Several bikes in one job"],
    vehicles: ["Small Van", "Short Wheelbase Van", "Long Wheelbase Van"],
    related: ["single-item-delivery", "marketplace-collection", "same-day-courier"],
    guide: {
      prepare: ["Remove lights, bottles, bags and any accessories you want to keep", "Turn the handlebars or lower the saddle if it helps the bike fit", "For an e-bike, check the battery is secure or remove it and say so", "Protect the derailleur and frame with a cloth or bubble wrap"],
      details: ["The type of bike and how many there are", "Whether it's boxed or unboxed", "Whether it's an e-bike and where the battery will be", "Access at both ends, such as a flat, a shed or a shop", "Any time limits at the pickup or drop-off"],
      booking: "For one bike on a simple route, a Fixed Price Job is quick to set up. If you're moving several bikes or need a long-distance run, post a Bid Job and compare drivers' prices.",
    },
    faqs: [
      { q: "Can you move an e-bike?", a: "Yes. Say it's an e-bike and whether the battery is fitted, so drivers know what they're carrying." },
      { q: "Does the bike need to be boxed?", a: "No, but say whether it's boxed or not. Unboxed bikes travel best with some protection on the frame." },
      { q: "Can I send several bikes together?", a: "Yes. List how many bikes there are in the job, and choose a van with enough space." },
      { q: "When can I book?", a: "You can book 24/7 and choose the collection date that suits you." },
    ],
  },
  {
    slug: "gym-equipment-delivery", name: "Gym Equipment Delivery", image: "single_items", recentJobs: true,
    intro: "Move a treadmill, cross trainer, weights or home gym between homes, from a seller or to a studio. Add the weight and access, and drivers can quote.",
    moves: ["Treadmills", "Exercise bikes and cross trainers", "Rowing machines", "Weight benches and racks", "Dumbbells, plates and kettlebells", "Multi-gyms"],
    vehicles: ["Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift"],
    related: ["single-item-delivery", "marketplace-collection", "furniture-delivery"],
    guide: {
      prepare: ["Fold the treadmill or remove parts that come off easily, and bag the bolts", "Unplug the equipment and tape down loose cables and safety keys", "Box or bag small weights so they can't roll around", "Check the equipment fits through doors and stairs at both ends"],
      details: ["What the equipment is, its size and its approximate weight", "Whether it folds or comes apart", "Floors, stairs and lifts at both ends", "Whether you need a second person to help carry it", "How far the van can park from the door"],
      booking: "Heavy or bulky equipment usually suits a Bid Job, so drivers can price in the weight and stairs. For a light item on an easy route, a Fixed Price Job is a simple option.",
    },
    faqs: [
      { q: "Will the driver take a treadmill apart?", a: "Dismantling isn't usually included. Fold or dismantle it before collection, or say in the job if you need help." },
      { q: "My equipment is very heavy. What should I add?", a: "Add the approximate weight, the number of floors and stairs, and whether there's a lift, so drivers can bring enough help." },
      { q: "Can you collect from a gym or seller?", a: "Yes. Add the address, the collection time and any loading instructions." },
    ],
  },
  {
    slug: "hot-tub-delivery", name: "Hot Tub Delivery", image: "garden_outdoor", recentJobs: true, jobCategory: "garden_outdoor",
    intro: "Move an inflatable or hard-shell hot tub between homes, from a seller or to a new garden. Describe the tub and the access, and drivers with suitable vehicles can quote.",
    moves: ["Inflatable hot tubs", "Hard-shell hot tubs and spas", "Hot tub covers and steps", "Hot tubs bought second-hand", "Swim spas (describe size and access)", "Garden furniture and accessories"],
    vehicles: ["Long Wheelbase Van", "Luton Van with Tail Lift", "Flatbed Truck", "Hiab Crane Vehicle"],
    related: ["single-item-delivery", "marketplace-collection", "man-and-van"],
    guide: {
      prepare: ["Drain the hot tub completely and leave it to dry", "Have the electrics safely disconnected by a qualified person", "Remove the cover, steps and any loose parts", "Measure the route to the garden, including gates, side passages and steps"],
      details: ["The type of hot tub, its dimensions and its approximate dry weight", "Access at both ends: gates, steps, slopes and how close a vehicle can get", "Whether it needs to go over a fence or wall", "Whether you need several people to help move it", "Ground conditions, such as grass, gravel or decking"],
      booking: "Post a hot tub as a Bid Job so drivers can price it from your details about access, stairs and weight. If the access is simple and you know your budget, you can use a Fixed Price Job instead.",
    },
    faqs: [
      { q: "What should I include in the job?", a: "Mention access, stairs and weight in the job so suitable drivers can quote. Photos of the route to the garden help too." },
      { q: "Are your drivers specialist hot tub movers?", a: "CargoOne drivers are document-checked courier and transport drivers, not specialist hot tub movers. Describe the tub and access fully so drivers can decide whether the job suits them." },
      { q: "Will the driver connect the hot tub?", a: "No. Electrical connection should be done by a qualified person once the tub is in place." },
      { q: "Can you lift a hot tub over a fence?", a: "Say so in the job and describe the space. Some drivers may have a vehicle with a crane, such as a Hiab, and can quote if it suits them." },
    ],
  },
  {
    slug: "bed-and-mattress-delivery", name: "Bed and Mattress Delivery", image: "furniture", recentJobs: true, jobCategory: "furniture_delivery",
    intro: "Move a bed frame, mattress, divan or bunk bed between homes, from a shop or after a marketplace sale. Book 24/7 and get photo proof at delivery.",
    moves: ["Mattresses of all sizes", "Divan bases and headboards", "Bed frames", "Bunk beds and cabin beds", "Cots and children's beds", "Beds bought second-hand or online"],
    vehicles: ["Short Wheelbase Van", "Long Wheelbase Van", "Luton Van"],
    related: ["furniture-delivery", "marketplace-collection", "student-moves"],
    guide: {
      prepare: ["Strip the bed and bag the bedding separately", "Wrap the mattress in a cover or plastic to keep it clean and dry", "Take the frame apart if you can, and keep the bolts in a taped bag", "Measure the headboard and frame against doors and stairs"],
      details: ["The size of the bed or mattress (single, double, king or super king)", "Whether the frame is assembled or flat", "Floors, stairs and lifts at both ends", "Whether you need help carrying it", "Any parking limits near the addresses"],
      booking: "A Fixed Price Job is simple for a mattress or a flat-packed frame. For a full bed set, bunk beds or tricky access, post a Bid Job and compare drivers' prices.",
    },
    faqs: [
      { q: "Will the driver assemble the bed?", a: "Assembly isn't usually included. Take the bed apart before collection, or say in the job if you need help." },
      { q: "Can you move a mattress in the rain?", a: "Wrap the mattress before collection so it stays clean and dry while it's carried and loaded." },
      { q: "Can you collect a bed I bought online?", a: "Yes. Add the seller's address, any reference and when it's ready." },
    ],
  },
  {
    slug: "wardrobe-and-flat-pack-delivery", name: "Wardrobe and Flat-Pack Delivery", image: "furniture", recentJobs: true, jobCategory: "furniture_delivery",
    intro: "Move wardrobes, chests of drawers and flat-pack furniture, from a store collection to a move between homes. Book 24/7 and track the driver live.",
    moves: ["Wardrobes and armoires", "Chests of drawers and sideboards", "Flat-pack furniture from stores", "Bookcases and shelving units", "Desks and office furniture", "Flat-pack kitchen and garden furniture"],
    vehicles: ["Short Wheelbase Van", "Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift"],
    related: ["furniture-delivery", "single-item-delivery", "office-removals"],
    guide: {
      prepare: ["Empty wardrobes and drawers before collection", "Take doors and shelves off assembled wardrobes if you can, and bag the fixings", "For store collections, have the order number and collection reference ready", "Measure tall or wide pieces against doors, hallways and stair turns"],
      details: ["What the items are, how many boxes or pieces there are and their sizes", "Whether the furniture is flat-packed or assembled", "Floors, stairs and lifts at both ends", "Store collection details, such as the order number and collection point", "Whether you need help carrying heavy boxes"],
      booking: "For a single store collection, a Fixed Price Job is quick to post. For larger loads or assembled furniture with stairs, a Bid Job lets drivers price in the work.",
    },
    faqs: [
      { q: "Can you collect flat-pack furniture from a store?", a: "Yes. Add the store address, order number and collection reference, and the driver collects it for you." },
      { q: "Will the driver assemble the furniture?", a: "No. Drivers move the furniture. Arrange assembly separately if you need it." },
      { q: "Can you move an assembled wardrobe?", a: "Yes. Add its size and whether the doors come off, plus details of stairs and doorways at both ends." },
      { q: "When can I book?", a: "You can book 24/7 and pick the collection date that suits you." },
    ],
  },
  {
    slug: "large-item-courier", name: "Large Item Courier", image: "single_items", recentJobs: true,
    h1: "Large item courier – courier services for large and bulky items",
    title: "Large Item Courier UK – Bulky & Large Item Delivery | CargoOne",
    description: "A large item courier for big, bulky and heavy items across the UK. Post your job with size, weight and access details and get quotes from local drivers.",
    intro: "Need a courier for large items that won't fit in a car or a standard parcel service? CargoOne is a UK courier service for large and bulky items. Post your large item delivery free with the size, weight and access, and local document-checked drivers with suitable vans can quote, or set your own price with a Fixed Price Job. Book 24/7.",
    moves: ["Large parcels and big boxes", "Bulky items such as rugs, mirrors and artwork", "Large goods bought online or in store", "Garden and DIY items", "Heavy items that need two people", "Odd-shaped items that need a bigger van"],
    vehicles: ["Short Wheelbase Van", "Long Wheelbase Van", "Luton Van", "Luton Van with Tail Lift"],
    related: ["furniture-delivery", "sofa-delivery", "appliance-delivery", "single-item-delivery", "parcel-delivery"],
    guide: {
      prepare: ["Measure the item's length, width and height at its widest points", "Weigh it, or give your best estimate, especially if it's heavy", "Wrap or box it so it's protected, and tape down any loose parts", "Check it fits through the doors, hallways and stairs at both ends"],
      details: ["What the item is and its measurements", "Its approximate weight", "Floors, stairs and whether there's a lift at each end", "Whether you need a second person to help carry it", "Parking or loading limits near either address"],
      booking: "A large item is often a good fit for a Bid Job, so drivers can price in the size, weight and access. If it's a simple run and you know what you want to pay, a Fixed Price Job is quick to post.",
    },
    faqs: [
      { q: "What counts as a large item?", a: "Anything too big or heavy for a standard parcel service or a car, such as big boxes, bulky goods or items that need two people to carry." },
      { q: "How do I measure a large item?", a: "Measure the length, width and height at the widest points, including any handles or legs, and add them to your job." },
      { q: "Will the driver carry it inside?", a: "Say where the item needs to go, how many stairs there are and whether you need help carrying. Drivers see this before they quote." },
      { q: "Can you collect from a shop or seller?", a: "Yes. Add the address, any order or collection reference and when it's ready." },
      { q: "How much does a large item courier cost?", a: "It depends on the item's size and weight, the distance, access at both ends, whether you need two people and how soon you need it. Enter your pickup, drop-off and item to see a price, or post a Bid Job and compare quotes from drivers." },
      { q: "Do you deliver large items anywhere in the UK?", a: "Yes. Large item delivery can be booked across England, Scotland, Wales and Northern Ireland, for local runs or long distance. Add both addresses and drivers who cover the route can respond." },
      { q: "What's the difference between a large item courier and a parcel courier?", a: "Parcel services have strict size and weight limits. A large item courier uses a van suited to your item, so bulky, heavy or odd-shaped items can go in one piece, with a second person if you need help carrying." },
      { q: "Can I book a courier for heavy items?", a: "Yes. Add the item's weight and say if it needs two people to lift. Drivers with suitable vans, including vans with a tail lift, can then send offers or accept your fixed price." },
      { q: "Can a courier pick up a large item I bought online or on a marketplace?", a: "Yes. Add the seller's address, when the item is ready and any order or collection reference. A driver collects it and delivers it to your door." },
      { q: "Can you deliver parcels over 25kg or 50kg?", a: "Yes. Standard parcel services often have weight limits. On CargoOne, drivers with vans move heavier and bulkier items. Add the weight and size to your job so the right vehicle is sent." },
      { q: "Is there a bulky item delivery service near me?", a: "CargoOne covers England, Scotland, Wales and Northern Ireland. Post your job free with both addresses and document-checked drivers near the pickup can respond. Book 24/7." },
    ],
  },
  {
    slug: "auction-car-transport", name: "Auction Car Transport", image: "vehicles", heroImage: "/images/car-transporter-hero.webp", h1: "Auction car transport",
    title: "Auction Car Transport UK: Collect from Copart, BCA & Manheim | CargoOne",
    description: "Bought a car at auction? Post your job free and get offers from document-checked car transporters and recovery drivers across the UK.",
    intro: "For dealers and private buyers collecting cars from UK auctions, including Copart, BCA, Manheim, Aston Barclay and online auctions. Post your job free with the auction site, lot details and whether the car runs, then receive offers from document-checked car transporters and recovery drivers, or set a fixed price. Book 24/7.",
    moves: ["Cars bought at Copart, BCA, Manheim or Aston Barclay", "Cars won at online auctions", "Non-runners and damaged cars", "Cars sold without keys", "Several cars from one auction for dealers", "Auction cars going to a garage, bodyshop or home"],
    vehicles: ["Car Transporter", "Recovery Truck", "Car Trailer"],
    related: ["car-transport", "non-runner-car-transport", "vehicle-recovery"],
    guide: {
      prepare: ["Add the auction site and the full yard address", "Add the lot or stock number and any release or collection details", "Say whether the car runs, and whether it has keys", "Add photos from the auction listing"],
      details: ["The make, model and condition of the car", "Whether it starts, drives, steers and brakes", "The yard's collection times and any deadline", "Where the car needs to go and who will receive it"],
      booking: "Post a Bid Job to receive offers, or set your price with a Fixed Price Job. The driver collects from the auction and delivers. Non-runners and cars without keys can be listed, and the driver brings a winch or recovery truck. You pay CargoOne's booking fee by card to confirm the booking. The driver's price is paid directly to the driver on delivery.",
      guideLink: ["Guide: how to collect a car from Copart or a car auction", "/guides/how-to-collect-a-car-from-copart-or-a-car-auction"],
    },
    faqs: [
      { q: "Can a driver collect from Copart, BCA or Manheim for me?", a: "Yes, as long as the auction allows a third party to collect. Add the lot details and any release information the yard needs." },
      { q: "Can I list a non-runner or a car without keys?", a: "Yes. Say so in your job, and the driver brings a winch or a recovery truck." },
      { q: "How do I pay?", a: "You pay CargoOne's booking fee by card to confirm the booking. The driver's price is paid directly to the driver on delivery." },
      { q: "Can dealers move several cars at once?", a: "Yes. Add each car with its lot details, and car transporters can check how many they can carry." },
      { q: "Which areas do you cover?", a: "England, Scotland, Wales and Northern Ireland. Book 24/7." },
    ],
  },
  // ---------- SEO Expansion Batch 1 (Dec 2026): new national services ----------
  {
    slug: "enclosed-car-transport", name: "Enclosed Car Transport", image: "vehicles", heroImage: "/images/classic-car-transport-hero.webp",
    title: "Enclosed Car Transport UK – Covered Car Delivery | CargoOne",
    description: "Enclosed car transport for classic, prestige and sports cars across the UK. Post your job free and get offers from document-checked drivers. Book 24/7.",
    intro: "Move a classic, prestige, sports or low-mileage car in a covered trailer or box transporter, away from weather and road dirt. Post your job free with the car's details and whether it needs enclosed transport, then get offers or set a fixed price. Book 24/7.",
    moves: ["Classic and vintage cars", "Prestige, sports and supercars", "New and low-mileage cars", "Cars going to shows, auctions or storage", "Restoration projects", "Low-clearance cars"],
    vehicles: ["Enclosed Trailer Van", "Enclosed Car Transporter", "Covered Box Transporter"],
    related: ["classic-car-transport", "car-transport", "auction-car-transport"],
    faqs: [
      { q: "What is enclosed car transport?", a: "The car travels inside a covered trailer or box transporter, so it's protected from weather, stone chips and road dirt." },
      { q: "Can I make sure only enclosed drivers take my job?", a: "Yes. Choose enclosed transport or say so in the job, so drivers can see it before they offer." },
      { q: "My car is very low. Will that be a problem?", a: "Add the ground clearance and any splitters or spoilers so drivers can bring suitable ramps." },
      { q: "Can you deliver to a show, auction or storage unit?", a: "Yes. Add the address, arrival time and any entry or booking reference." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "hgv-and-lorry-recovery", name: "HGV & Lorry Recovery", image: "vehicles", heroImage: "/images/driver-low-loader-hero.webp", recovery247: true,
    title: "HGV & Lorry Recovery UK – Heavy Recovery 24/7 | CargoOne",
    description: "Heavy recovery for HGVs, lorries, buses, coaches and plant. Post an ASAP Recovery job or a Bid Job and get offers from heavy recovery drivers. Book 24/7.",
    intro: "Move an HGV, lorry, bus, coach, horsebox or plant machine that can't be driven, or needs moving urgently. Choose ASAP Recovery for a same-day move, or post a Bid Job or Fixed Price Job for a planned move. Book 24/7.",
    moves: ["HGVs and articulated lorries", "7.5 tonne and rigid lorries", "Buses, coaches and minibuses", "Large vans and motorhomes", "Plant and machinery", "Non-runners and accident-damaged vehicles"],
    vehicles: ["Heavy Recovery Truck", "Underlift Recovery", "Low Loader", "7.5T Recovery Truck"],
    related: ["vehicle-recovery", "machinery-haulage", "non-runner-car-transport", "freight-and-haulage"],
    faqs: [
      { q: "Can I book heavy recovery right now?", a: "Yes. Choose ASAP Recovery and the job goes to heavy recovery drivers near the pickup. ASAP Recovery is for any urgent vehicle move, whether the vehicle runs or not." },
      { q: "What details should I add?", a: "The vehicle type, its weight, whether it's loaded, where it is (road, yard or site) and whether it runs, steers and brakes." },
      { q: "Can you move a loaded trailer?", a: "Say what's on it and roughly how heavy it is, so drivers can bring the right equipment." },
      { q: "Do you cover motorways and depots?", a: "Add the exact location, junction or depot address and any access limits. Drivers see this before they accept." },
    ],
  },
  {
    slug: "motorhome-and-campervan-transport", name: "Motorhome & Campervan Transport", image: "caravans", heroImage: "/images/driver-caravan-towing-hero.webp",
    title: "Motorhome & Campervan Transport UK | CargoOne",
    description: "Move a motorhome or campervan without driving it, runner or non-runner. Post your job free and get offers from document-checked drivers. Book 24/7.",
    intro: "Bought a motorhome or campervan far away, need one moved for repairs, or have one that won't run? Post your job free with its size, weight and condition, then get offers from car transporter and heavy recovery drivers, or set a fixed price. Book 24/7.",
    moves: ["Campervans and van conversions", "Coachbuilt motorhomes", "A-class and large motorhomes", "Motorhomes bought from dealers or private sellers", "Non-running motorhomes", "Moves to storage, repairs or a new owner"],
    vehicles: ["Car Transporter", "3.5T Recovery Truck", "7.5T Recovery Truck", "Heavy Recovery / Lowloader"],
    related: ["caravan-transport", "van-transport", "hgv-and-lorry-recovery", "vehicle-recovery"],
    faqs: [
      { q: "What details should I give?", a: "The make and model, its length, height and weight, and whether it runs, steers and brakes. Add photos if you can." },
      { q: "Can it be collected from a dealer or storage site?", a: "Yes. Add the site address, opening times and any release or booking reference the site needs." },
      { q: "What if the motorhome doesn't run?", a: "Say so in the job. You can book ASAP Recovery, and drivers can bring a winch or a recovery truck suited to its weight." },
      { q: "Can I book at short notice?", a: "Yes. Choose ASAP and your job goes to drivers available near the pickup, or schedule it for a date that suits you." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "hiab-and-crane-delivery", name: "HIAB & Crane Delivery", image: "building_materials", heroImage: "/images/driver-hiab-hero.webp",
    title: "HIAB Crane Delivery UK – Cabins & Heavy Loads | CargoOne",
    description: "Lorry-mounted crane delivery for site cabins, sheds, containers, machinery and building materials. Post your job free and get offers. Book 24/7.",
    intro: "Need a heavy item lifted on and off rather than carried? Post a HIAB job with the item, its weight and the space at both ends, and drivers with lorry-mounted cranes can offer. Book 24/7.",
    moves: ["Site cabins and welfare units", "Garden buildings, sheds and summer houses", "Shipping containers", "Machinery and generators", "Building materials on pallets", "Hot tubs and large heavy items"],
    vehicles: ["HIAB Lorry (rigid)", "HIAB Articulated Lorry", "Grab Lorry"],
    related: ["shipping-container-transport", "building-materials-delivery", "machinery-haulage", "hot-tub-delivery"],
    faqs: [
      { q: "What details do drivers need?", a: "The item's weight and size, how far it needs lifting from the lorry, the ground conditions and any overhead cables or trees at both ends." },
      { q: "Can the crane reach over a wall or fence?", a: "Give the distance from where the lorry can park to where the item needs to go, so drivers can check their crane's reach." },
      { q: "Do I need a permit for the road?", a: "Say if the lorry will need to park on the road while lifting. The customer arranges any permit the council needs." },
      { q: "Can I book HIAB delivery at short notice?", a: "Yes. Use ASAP Transport and your job goes to drivers available near the pickup, or schedule it for a set day." },
    ],
  },
  {
    slug: "dealer-and-trade-car-delivery", name: "Dealer & Trade Car Delivery", image: "vehicles", heroImage: "/images/car-transporter-hero.webp",
    title: "Dealer & Trade Car Delivery UK – Vehicle Moves | CargoOne",
    description: "Vehicle moves for car dealers and traders: stock transfers, customer deliveries and auction collections. Post your job free and get offers. Book 24/7.",
    intro: "For car dealers, traders and garages moving stock: deliveries to customers, transfers between sites, auction collections and cars going to and from prep or bodyshops. Post each move free, then get offers from document-checked car transporters and drivers, or set a fixed price. Book 24/7.",
    moves: ["Customer home deliveries", "Transfers between sites", "Auction collections", "Part-exchange collections", "Cars to and from bodyshops, valeting or MOT", "Non-runners and cars without keys"],
    vehicles: ["Car Transporter", "Car Trailer", "Recovery Truck", "Multi-car Transporter"],
    related: ["auction-car-transport", "car-transport", "non-runner-car-transport", "enclosed-car-transport"],
    faqs: [
      { q: "Can I move several cars at once?", a: "Yes. Add each car to the job, and transporters can check how many they can carry." },
      { q: "Can the driver hand the car over to my customer?", a: "Yes. Add your customer's name, contact number and any handover notes, so the driver knows what to do on arrival." },
      { q: "Can I book same-day stock moves?", a: "Yes. Use ASAP Transport for cars that drive, or ASAP Recovery for non-runners, and the job goes to drivers near the pickup." },
      { q: "Do you offer business accounts?", a: "Business accounts are coming soon. You can post and manage jobs in the app today." },
      { q: "What's the cheapest way to move used cars between dealer sites?", a: "Plan transfers ahead and group cars going the same way into one job, so a multi-car transporter can carry several at once. Post them as Bid Jobs and compare offers, or use Fixed Price Jobs for routes you run regularly. Keep ASAP Transport for moves that really are urgent." },
      VEHICLE_FAQ_TRACK,
    ],
  },
  {
    slug: "refrigerated-transport", name: "Refrigerated Transport", image: "freight", heroImage: "/images/driver-refrigerated-hero.webp",
    title: "Refrigerated Transport UK – Chilled Van Delivery | CargoOne",
    description: "Chilled and frozen deliveries in refrigerated vans across the UK, for food, drink and other temperature-sensitive goods. Post your job free. Book 24/7.",
    intro: "Need goods kept chilled or frozen on the way? Post your job with the temperature you need and how long the goods can be out of the cold, and drivers with refrigerated vans can offer. Book 24/7.",
    moves: ["Chilled food and drink", "Frozen goods", "Flowers and plants", "Catering and event supplies", "Wholesale and shop deliveries", "Other temperature-sensitive goods"],
    vehicles: ["Refrigerated Small Van", "Refrigerated Large Van", "Refrigerated 7.5T Lorry"],
    related: ["same-day-courier", "business-and-retail-deliveries", "freight-and-haulage", "pallet-delivery"],
    faqs: [
      { q: "How do I make sure the van keeps the right temperature?", a: "State the temperature range in your job and confirm it with the driver before you book." },
      { q: "Can I book refrigerated transport the same day?", a: "Yes. Use ASAP Transport and your job goes to drivers available near the pickup." },
      { q: "What about medicines or hazardous goods?", a: "We do not handle hazardous goods. For anything regulated, check the driver can meet the requirements before you book." },
      { q: "What details should I add?", a: "What the goods are, how they're packed, the number of boxes or pallets, the temperature you need and the delivery time." },
    ],
  },
  {
    slug: "quad-bike-and-jet-ski-transport", name: "Quad Bike, ATV & Jet Ski Transport", image: "motorcycles", heroImage: "/images/driver-motorcycle-hero.webp",
    title: "Quad Bike, ATV & Jet Ski Transport UK | CargoOne",
    description: "Move quad bikes, ATVs, jet skis, golf buggies and ride-on mowers across the UK. Post your job free and get offers from local drivers. Book 24/7.",
    intro: "Move a quad bike, ATV, buggy, jet ski or ride-on mower with a driver who has the right van or trailer. Post your job free with the size, weight and whether it runs, then get offers or set a fixed price. Book 24/7.",
    moves: ["Quad bikes and ATVs", "Jet skis on or off their trailer", "Golf buggies", "Ride-on mowers and garden tractors", "Pit bikes and off-road bikes", "Non-running machines"],
    vehicles: ["Large Van with Ramp", "Car Trailer", "Recovery Truck"],
    related: ["motorbike-transport", "boat-transport", "horsebox-and-trailer-transport"],
    faqs: [
      { q: "What details should I add?", a: "The make and model, its length, width and weight, and whether it runs. Add photos and any access notes at both ends." },
      { q: "Can you move a jet ski with or without its trailer?", a: "Yes. Say whether it's on its own trailer that can be towed, or needs loading into a van or onto a trailer." },
      { q: "How is it loaded if it doesn't run?", a: "Say so in the job. Drivers can bring a ramp, a winch or a second person to help load it." },
      { q: "Can I book at short notice?", a: "Yes. Choose ASAP and your job goes to drivers available near the pickup, or schedule it for later." },
    ],
  },
  {
    slug: "antique-and-artwork-delivery", name: "Antique & Artwork Delivery", image: "fragile_high_value",
    title: "Antique & Artwork Delivery UK – Careful Courier | CargoOne",
    description: "Delivery for antiques, artwork, mirrors and fine furniture across the UK. Post your job free with sizes and packing notes and get offers. Book 24/7.",
    intro: "Move antiques, paintings, mirrors and fine furniture with a driver who knows they're fragile. Post your job free with the sizes, how they're packed and the access at both ends, then get offers or set a fixed price. Book 24/7.",
    moves: ["Antique furniture", "Paintings and framed artwork", "Mirrors and glass", "Sculptures and ornaments", "Auction and dealer purchases", "Gallery and exhibition deliveries"],
    vehicles: ["Long Wheelbase Van", "Luton Van", "Two-person crew"],
    related: ["fragile-and-high-value-delivery", "furniture-delivery", "large-item-courier", "piano-transport"],
    faqs: [
      { q: "How should I pack it?", a: "Wrap and protect it before collection, or ask the driver if they can bring blankets and straps." },
      { q: "Can two people come?", a: "Yes. Say so in the job, so drivers can bring a second person to carry it." },
      { q: "Can you collect from an auction house or dealer?", a: "Yes. Add the address, the lot or order reference and the collection times." },
      { q: "Is my item covered?", a: "Ask the driver about their goods in transit cover before you book, especially for high-value items." },
    ],
  },
];

export const EXTRA_SERVICE_BY_SLUG = Object.fromEntries(EXTRA_SERVICE_PAGES.map((s) => [s.slug, s]));
export const ALL_SERVICE_PAGES = [...SERVICE_PAGES, ...EXTRA_SERVICE_PAGES];
export const ALL_SERVICE_BY_SLUG = Object.fromEntries(ALL_SERVICE_PAGES.map((s) => [s.slug, s]));

// Phase 3 pages keep titles ≤60 and meta descriptions ≤155 by falling back to shorter variants.
const fit = (max, ...options) => options.find((o) => o.length <= max) || options[options.length - 1];

export function extraServiceSeo(service) {
  const seo = serviceSeo(service);
  const first = service.intro.split(". ")[0].replace(/\.$/, "");
  return {
    ...seo,
    title: service.title || fit(60, seo.title, `${service.name} | CargoOne`),
    ...(service.h1 ? { h1: service.h1 } : {}),
    description: service.description || fit(155, seo.description, `${first}. Get a quote and track it live.`, `${first}.`),
  };
}
// Batch 2 services that also get service×place pages (Wave 1 cities + Phase 3 places).
const LOCAL_EXTRA_SERVICES = ["non-runner-car-transport", "van-transport"];

// ---------- SEO Phase 3: extra local places (own hubs, service×place and driver pages) ----------
const B1_SERVICES = ["man-and-van", "house-removals", "furniture-delivery", "same-day-courier", "car-transport", "vehicle-recovery", "marketplace-collection", ...LOCAL_EXTRA_SERVICES, "parcel-delivery"];
const B3_SERVICES = ["man-and-van", "house-removals", "car-transport", "vehicle-recovery", "same-day-courier", "parcel-delivery"];

// ---------- SEO Phase 4: remaining UK cities and big towns (appended to LOCAL_PLACES below) ----------
const P4_SERVICES = ["man-and-van", "house-removals", "furniture-delivery", "same-day-courier", "car-transport", "vehicle-recovery", "marketplace-collection", "parcel-delivery"];
const p4 = (slug, name, kind, region, d) => ({
  slug, name, kind, region, services: P4_SERVICES, cleanAir: null, ...d,
  localFaq: {
    q: `Do you cover ${d.nearbyTowns.towns[0]} and ${d.nearbyTowns.towns[1]}?`,
    a: `Yes. Customers can post jobs from ${list(d.nearbyTowns.towns.slice(0, 4))} and other towns around ${name}, and approved drivers nearby with suitable vehicles can send quotes.`,
  },
  driver: d.noDriverPage ? null : {
    note: `${name} jobs run along the ${list(d.roads.slice(0, 3))}, with work around ${list(d.industrial.slice(0, 2))}.`,
    faq: { q: `Are there jobs around ${d.industrial[0]}?`, a: `Customers post all kinds of jobs, which can include collections and deliveries around ${list(d.industrial.slice(0, 2))}. Read the job details and access notes before you bid.` },
  },
});

// Batch 1: North West
const P4_NORTH_WEST = [
  p4("preston", "Preston", "city", "Lancashire", {
    residential: ["Fulwood", "Ashton-on-Ribble", "Penwortham", "Ribbleton", "Ingol", "Walton-le-Dale"],
    retail: ["the St George's Shopping Centre", "Fishergate", "Deepdale Shopping Park", "the Fishergate Centre"],
    business: ["Preston city centre", "Preston Docks", "Lancashire Business Park", "the area around Preston station"],
    industrial: ["Red Scar", "Preston Docks", "Walton Summit", "Roman Way"],
    roads: ["M6", "M55", "M61", "A59"],
    parking: "Fishergate and the city centre have bus lanes and pedestrian areas, while suburbs like Fulwood and Penwortham usually have driveways or side streets for loading.",
    character: "Preston is Lancashire's main city, where the M6, M55 and M61 meet.",
    nearby: [["blackpool", "M55"], ["lancaster", "M6"], ["blackburn", "M65"], ["bolton", "M61"], ["wigan", "M6"], ["manchester", "M61"]],
    nearbyTowns: { text: "Preston sits at the centre of a ring of Lancashire market towns, from Garstang in the north to Chorley and Leyland in the south.", towns: ["Chorley", "Leyland", "Longridge", "Garstang", "Kirkham", "Accrington"] },
  }),
  p4("blackburn", "Blackburn", "town", "Lancashire", {
    residential: ["Darwen", "Wilpshire", "Mellor", "Feniscowles", "Lammack", "Livesey"],
    retail: ["The Mall Blackburn", "Blackburn Market", "Peel Centre", "King William Street"],
    business: ["Blackburn town centre", "Blackburn Cathedral Quarter", "Shadsworth Business Park", "Walker Park"],
    industrial: ["Shadsworth", "Whitebirk", "Walker Park", "Greenbank"],
    roads: ["M65", "A666", "A677", "M6 junction 31"],
    parking: "Blackburn's town centre has a ring road and short-stay parking, and terraced streets in older areas can be narrow, so check where a vehicle can stop.",
    character: "Blackburn is a Lancashire mill town on the M65, between Preston and Burnley.",
    nearby: [["preston", "M65"], ["burnley", "M65"], ["bolton", "A666"]],
    nearbyTowns: { text: "Blackburn is surrounded by former mill towns along the M65 and the Ribble Valley to the north.", towns: ["Darwen", "Accrington", "Clitheroe", "Oswaldtwistle", "Great Harwood"] },
  }),
  p4("burnley", "Burnley", "town", "Lancashire", {
    residential: ["Padiham", "Brierfield", "Rosegrove", "Burnley Wood", "Harle Syke", "Worsthorne"],
    retail: ["the Charter Walk Shopping Centre", "Burnley Market", "Centenary Way Retail Park", "St James's Street"],
    business: ["Burnley town centre", "Burnley Bridge Business Park", "the Weavers' Triangle", "Shuttleworth Mead"],
    industrial: ["Shuttleworth Mead", "Heasandford", "Burnley Bridge Business Park", "Network 65"],
    roads: ["M65", "A646", "A671", "A56"],
    parking: "Burnley has steep terraced streets in areas like Burnley Wood, so add access notes for hills, narrow streets and parking.",
    character: "Burnley is an East Lancashire town at the eastern end of the M65, close to the Pennine hills.",
    nearby: [["blackburn", "M65"], ["preston", "M65"], ["manchester", "A56 and M66"]],
    nearbyTowns: { text: "Burnley is the largest of a group of Pennine towns along the M65 and the Rossendale Valley.", towns: ["Nelson", "Colne", "Padiham", "Accrington", "Rawtenstall"] },
  }),
  p4("bolton", "Bolton", "town", "Greater Manchester", {
    residential: ["Horwich", "Westhoughton", "Farnworth", "Heaton", "Astley Bridge", "Bromley Cross"],
    retail: ["Crompton Place", "Market Place Shopping Centre", "Middlebrook Retail Park", "Bolton Market"],
    business: ["Bolton town centre", "Middlebrook", "Lostock", "Logistics North"],
    industrial: ["Logistics North", "Lostock", "Middlebrook", "Wingates Industrial Estate"],
    roads: ["M61", "M60", "A666", "A58"],
    parking: "Bolton town centre has pedestrian streets and a busy one-way system, while Horwich and Westhoughton are usually easier for loading.",
    character: "Bolton is a large Greater Manchester town on the M61, with big distribution sites at Logistics North and Middlebrook.",
    nearby: [["manchester", "A666 or M61"], ["wigan", "A58 or M61"], ["blackburn", "A666"], ["preston", "M61"]],
    nearbyTowns: { text: "Bolton is close to several Greater Manchester and Lancashire towns, many linked by the M61 and A666.", towns: ["Bury", "Chorley", "Leigh", "Atherton", "Darwen", "Ramsbottom"] },
  }),
  p4("wigan", "Wigan", "town", "Greater Manchester", {
    residential: ["Standish", "Orrell", "Pemberton", "Hindley", "Ashton-in-Makerfield", "Aspull"],
    retail: ["the Grand Arcade", "the Galleries", "Robin Park", "Wigan Market"],
    business: ["Wigan town centre", "Wigan Pier", "Robin Park", "Martland Park"],
    industrial: ["Martland Park", "Westwood Park", "Kirkless", "Bryn"],
    roads: ["M6", "M58", "M61", "A49"],
    parking: "Wigan town centre has pedestrian areas around the Grand Arcade, while estates in Standish and Orrell usually have room to load.",
    character: "Wigan is a Greater Manchester town on the M6, between Liverpool, Manchester and Preston.",
    nearby: [["bolton", "A58 or M61"], ["warrington", "M6"], ["preston", "M6"], ["liverpool", "M58 or A580"], ["manchester", "M61"]],
    nearbyTowns: { text: "Wigan sits between Merseyside and Greater Manchester, with smaller towns spread along the M6 and M58.", towns: ["Leigh", "Skelmersdale", "Ormskirk", "St Helens", "Chorley", "Atherton"] },
  }),
  p4("blackpool", "Blackpool", "town", "Lancashire", {
    residential: ["Bispham", "South Shore", "Layton", "Marton", "Thornton-Cleveleys", "Lytham St Annes"],
    retail: ["the Houndshill Shopping Centre", "Church Street", "Clifton Retail Park", "Cleveleys town centre"],
    business: ["Blackpool town centre", "Blackpool Airport Enterprise Zone", "Squires Gate", "Whitehills Business Park"],
    industrial: ["Squires Gate", "Whitehills Business Park", "Clifton Road", "Vicarage Lane"],
    roads: ["M55", "A583", "A584", "A585"],
    parking: "The promenade and town centre get very busy in summer and during the Illuminations, so allow extra time and check parking near seafront properties.",
    character: "Blackpool is a seaside resort on the Fylde coast, linked to the M6 by the M55.",
    nearby: [["preston", "M55"], ["lancaster", "M55 and M6"]],
    nearbyTowns: { text: "Blackpool is the largest town on the Fylde coast, with smaller towns along the seafront and inland.", towns: ["Lytham St Annes", "Fleetwood", "Poulton-le-Fylde", "Kirkham", "Thornton-Cleveleys"] },
  }),
  p4("warrington", "Warrington", "town", "Cheshire", {
    residential: ["Great Sankey", "Penketh", "Stockton Heath", "Birchwood", "Padgate", "Lymm"],
    retail: ["Golden Square", "Gemini Retail Park", "Cockhedge Shopping Park", "Stockton Heath village"],
    business: ["Warrington town centre", "Birchwood Park", "Omega", "Centre Park"],
    industrial: ["Omega", "Birchwood", "Winwick Quay", "Woolston Grange"],
    roads: ["M6", "M62", "M56", "A49"],
    parking: "Warrington's swing bridges over the Ship Canal can cause delays, and the town centre has bus lanes, so plan timings and add parking notes.",
    character: "Warrington is a large Cheshire town where the M6, M62 and M56 meet, with big logistics sites at Omega.",
    nearby: [["liverpool", "M62"], ["manchester", "M62 or A57"], ["wigan", "M6"], ["chester", "M56"], ["stockport", "M56 and M60"]],
    nearbyTowns: { text: "Warrington is ringed by smaller Cheshire and Merseyside towns, most within a short drive on the M6, M56 and M62.", towns: ["Widnes", "Runcorn", "Leigh", "Newton-le-Willows", "Northwich", "Knutsford"] },
  }),
  p4("stockport", "Stockport", "town", "Greater Manchester", {
    residential: ["Heaton Moor", "Bramhall", "Cheadle", "Marple", "Hazel Grove", "Edgeley"],
    retail: ["Merseyway", "Redrock", "Stockport Market", "Peel Centre"],
    business: ["Stockport town centre", "Stockport Exchange", "Cheadle Royal Business Park", "Adswood"],
    industrial: ["Adswood", "Bredbury", "Hazel Grove", "Reddish"],
    roads: ["M60", "A6", "A34", "M56"],
    parking: "Stockport town centre is hilly, with pedestrian areas around Merseyway, and the A6 can be slow at peak times.",
    character: "Stockport is a Greater Manchester town on the M60, south of Manchester city centre.",
    nearby: [["manchester", "A6 or M60"], ["oldham", "M60"], ["warrington", "M60 and M56"]],
    nearbyTowns: { text: "Stockport borders Cheshire and the edge of the Peak District, with smaller towns to the south and east.", towns: ["Hyde", "Wilmslow", "Macclesfield", "Glossop", "Poynton", "Denton"] },
  }),
  p4("oldham", "Oldham", "town", "Greater Manchester", {
    residential: ["Chadderton", "Royton", "Shaw", "Failsworth", "Lees", "Saddleworth"],
    retail: ["the Spindles Town Square Shopping Centre", "Elk Mill Retail Park", "Oldham town centre", "Alexandra Retail Park"],
    business: ["Oldham town centre", "Hollinwood", "Broadway Business Park", "Chadderton"],
    industrial: ["Hollinwood", "Broadway", "Higginshaw", "Greenacres"],
    roads: ["M60", "M62", "A62", "A627(M)"],
    parking: "Oldham sits on high ground with steep streets, and terraced areas can be narrow, so check where the driver can stop.",
    character: "Oldham is a Greater Manchester town on the edge of the Pennines, close to the M60 and M62.",
    nearby: [["manchester", "A62"], ["stockport", "M60"]],
    nearbyTowns: { text: "Oldham sits between Manchester and the Pennines, with smaller towns spread along the M60 and M62.", towns: ["Rochdale", "Ashton-under-Lyne", "Middleton", "Stalybridge", "Heywood"] },
  }),
  p4("lancaster", "Lancaster", "city", "Lancashire", {
    residential: ["Bowerham", "Scotforth", "Skerton", "Morecambe", "Heysham", "Halton"],
    retail: ["the St Nicholas Arcades", "Marketgate", "Penny Street", "Morecambe town centre"],
    business: ["Lancaster city centre", "Lancaster University", "White Cross", "Lancaster Business Park"],
    industrial: ["White Lund", "Heysham Port", "Lancaster Business Park", "Lansil"],
    roads: ["M6", "A6", "A683", "A589"],
    parking: "Lancaster's city centre has a one-way system and narrow streets near the castle, so loading is often easier from side streets.",
    character: "Lancaster is a small historic city on the M6 in north Lancashire, close to Morecambe Bay.",
    nearby: [["preston", "M6"], ["blackpool", "M6 and M55"]],
    nearbyTowns: { text: "Lancaster is the hub for north Lancashire and the edge of the Lake District and Yorkshire Dales.", towns: ["Morecambe", "Carnforth", "Heysham", "Garstang", "Kirkby Lonsdale"] },
  }),
  p4("chester", "Chester", "city", "Cheshire", {
    residential: ["Hoole", "Upton", "Handbridge", "Blacon", "Boughton", "Saltney"],
    retail: ["the Grosvenor Shopping Centre", "the Rows", "Cheshire Oaks Designer Outlet", "Greyhound Retail Park"],
    business: ["Chester city centre", "Chester Business Park", "Sealand", "Broughton"],
    industrial: ["Sealand Road", "Deeside Industrial Park", "Broughton", "Ellesmere Port"],
    roads: ["A55", "M53", "M56", "A483"],
    parking: "Chester's walled city centre has pedestrian streets and limited vehicle access, so plan loading outside the walls where possible.",
    character: "Chester is a walled Roman city in Cheshire, close to the Welsh border and the A55.",
    nearby: [["warrington", "M56"], ["liverpool", "M53"], ["manchester", "M56"]],
    nearbyTowns: { text: "Chester sits on the border with North Wales, with towns in Cheshire, Flintshire and the Wirral close by.", towns: ["Ellesmere Port", "Mold", "Northwich", "Frodsham", "Deeside", "Wrexham"] },
  }),
];

// Batch 2: Yorkshire and North East
const P4_YORKSHIRE_NE = [
  p4("york", "York", "city", "North Yorkshire", {
    residential: ["Acomb", "Heworth", "Clifton", "Fulford", "Dringhouses", "Haxby"],
    retail: ["Coppergate", "Monks Cross", "Vangarde Shopping Park", "Clifton Moor"],
    business: ["York city centre", "York Business Park", "the area around York station", "Clifton Moor"],
    industrial: ["Clifton Moor", "Monks Cross", "Osbaldwick", "Murton"],
    roads: ["A64", "A1237 outer ring road", "A19", "A59"],
    parking: "York's walled centre has narrow streets, footstreets with timed vehicle access and limited loading, so plan where the driver can stop.",
    character: "York is a historic walled city in North Yorkshire, ringed by the A64 and A1237.",
    nearby: [["leeds", "A64"], ["doncaster", "A19"], ["middlesbrough", "A19"]],
    nearbyTowns: { text: "York is the hub for a wide area of North Yorkshire, from spa towns to market towns on the edge of the moors.", towns: ["Harrogate", "Selby", "Malton", "Tadcaster", "Pocklington", "Easingwold"] },
  }),
  p4("huddersfield", "Huddersfield", "town", "West Yorkshire", {
    residential: ["Lindley", "Almondbury", "Marsh", "Birkby", "Fartown", "Honley"],
    retail: ["the Kingsgate Centre", "the Packhorse Centre", "Great Northern Retail Park", "Huddersfield Market"],
    business: ["Huddersfield town centre", "Lindley Moor", "the University of Huddersfield campus", "Leeds Road"],
    industrial: ["Leeds Road", "Lindley Moor", "Bradley", "Brighouse"],
    roads: ["M62", "A62", "A629", "A640"],
    parking: "Huddersfield is hilly, the town centre is ringed by a busy ring road, and terraced streets in older areas can be narrow.",
    character: "Huddersfield is a West Yorkshire town in the Colne Valley, just south of the M62.",
    nearby: [["leeds", "M62"], ["manchester", "M62"], ["wakefield", "A642"], ["oldham", "A62"], ["sheffield", "A616 and M1"]],
    nearbyTowns: { text: "Huddersfield is surrounded by Pennine valley towns and villages, many on the A62 and A629.", towns: ["Holmfirth", "Brighouse", "Dewsbury", "Halifax", "Marsden", "Batley"] },
  }),
  p4("wakefield", "Wakefield", "city", "West Yorkshire", {
    residential: ["Sandal", "Outwood", "Horbury", "Ossett", "Stanley", "Crigglestone"],
    retail: ["Trinity Walk", "the Ridings Centre", "Westgate Retail Park", "Wakefield city centre"],
    business: ["Wakefield city centre", "Wakefield Europort", "Calder Park", "Wakefield 41"],
    industrial: ["Wakefield Europort", "Wakefield 41", "Calder Park", "Normanton"],
    roads: ["M1", "M62", "A638", "A61"],
    parking: "Wakefield city centre has a busy ring road and one-way streets, while suburbs like Sandal and Outwood usually have driveways.",
    character: "Wakefield is a West Yorkshire city where the M1 and M62 meet, with large distribution parks nearby.",
    nearby: [["leeds", "M1"], ["huddersfield", "A642"], ["doncaster", "A638"], ["sheffield", "M1"]],
    nearbyTowns: { text: "Wakefield is close to a ring of former mining and market towns around the M1, M62 and A1(M).", towns: ["Pontefract", "Castleford", "Ossett", "Normanton", "Featherstone", "Dewsbury"] },
  }),
  p4("doncaster", "Doncaster", "city", "South Yorkshire", {
    residential: ["Bessacarr", "Balby", "Bentley", "Armthorpe", "Sprotbrough", "Cantley"],
    retail: ["Frenchgate", "Lakeside Village", "the Doncaster Market", "Wheatley Hall Road"],
    business: ["Doncaster city centre", "Lakeside", "iPort", "Doncaster Sheffield Airport business park"],
    industrial: ["iPort", "Carcroft", "Wheatley Hall Road", "Balby Carr"],
    roads: ["A1(M)", "M18", "M180", "A630"],
    parking: "Doncaster city centre has pedestrian streets around Frenchgate and a busy inner ring road, while suburbs like Bessacarr are usually easier.",
    character: "Doncaster is a South Yorkshire city close to the A1(M), M18 and M180, with big logistics sites at iPort.",
    nearby: [["sheffield", "M18 or A630"], ["wakefield", "A638"], ["york", "A19"]],
    nearbyTowns: { text: "Doncaster is surrounded by South Yorkshire and North Lincolnshire towns, many off the A1(M) and M18.", towns: ["Rotherham", "Thorne", "Mexborough", "Askern", "Barnsley", "Gainsborough"] },
  }),
  p4("sunderland", "Sunderland", "city", "Tyne and Wear", {
    residential: ["Roker", "Seaburn", "Washington", "Hendon", "Barnes", "Silksworth"],
    retail: ["The Bridges", "Doxford Park", "Washington Galleries", "Sunderland Retail Park"],
    business: ["Sunderland city centre", "Doxford International Business Park", "the Port of Sunderland", "Rainton Bridge"],
    industrial: ["the International Advanced Manufacturing Park", "Pallion", "Hylton Riverside", "the Port of Sunderland"],
    roads: ["A19", "A1(M)", "A1231", "A690"],
    parking: "Sunderland city centre has pedestrian streets around The Bridges, and seafront roads at Roker and Seaburn get busy in summer.",
    character: "Sunderland is a coastal city on the River Wear, with car and advanced manufacturing along the A19.",
    nearby: [["newcastle", "A19 or A1(M)"], ["durham", "A690"], ["middlesbrough", "A19"]],
    nearbyTowns: { text: "Sunderland sits between Tyneside and County Durham, with coastal and former mining towns close by.", towns: ["Washington", "Houghton-le-Spring", "Seaham", "South Shields", "Chester-le-Street"] },
  }),
  p4("middlesbrough", "Middlesbrough", "town", "North Yorkshire", {
    residential: ["Linthorpe", "Acklam", "Marton", "Nunthorpe", "Coulby Newham", "Ormesby"],
    retail: ["the Cleveland Centre", "the Hill Street Centre", "Teesside Park", "Linthorpe Road"],
    business: ["Middlesbrough town centre", "Teesside Park", "Middlehaven", "Riverside Park"],
    industrial: ["Riverside Park", "Teesport", "South Bank", "Teesside Industrial Estate"],
    roads: ["A19", "A66", "A174", "A172"],
    parking: "Middlesbrough town centre has bus lanes and pedestrian streets, while suburbs like Acklam and Nunthorpe usually have driveways.",
    character: "Middlesbrough is the largest town on Teesside, between the River Tees and the North York Moors.",
    nearby: [["sunderland", "A19"], ["durham", "A177"], ["york", "A19"]],
    nearbyTowns: { text: "Middlesbrough is the centre of Teesside, with towns along the river and the coast close by.", towns: ["Stockton-on-Tees", "Redcar", "Thornaby", "Guisborough", "Billingham", "Hartlepool"] },
  }),
  p4("durham", "Durham", "city", "County Durham", {
    residential: ["Gilesgate", "Framwellgate Moor", "Belmont", "Neville's Cross", "Bowburn", "Brandon"],
    retail: ["Prince Bishops Shopping Centre", "the Riverwalk", "Arnison Retail Centre", "the Market Place"],
    business: ["Durham city centre", "Mount Oswald", "Durham University", "Belmont Business Park"],
    industrial: ["Belmont Industrial Estate", "Dragonville", "Meadowfield", "Bowburn"],
    roads: ["A1(M)", "A690", "A167", "A177"],
    parking: "Durham's historic centre is hilly with narrow cobbled streets, and the peninsula around the cathedral has very limited vehicle access.",
    character: "Durham is a small cathedral and university city in the North East, just off the A1(M).",
    nearby: [["newcastle", "A167 or A1(M)"], ["sunderland", "A690"], ["middlesbrough", "A177"]],
    nearbyTowns: { text: "Durham is surrounded by County Durham market and former mining towns, many close to the A1(M).", towns: ["Chester-le-Street", "Spennymoor", "Bishop Auckland", "Consett", "Newton Aycliffe", "Peterlee"] },
  }),
];

// Batch 3: East and East Midlands
const P4_EAST = [
  p4("northampton", "Northampton", "town", "Northamptonshire", {
    residential: ["Duston", "Weston Favell", "Kingsthorpe", "Abington", "Wootton", "Moulton"],
    retail: ["the Grosvenor Centre", "Weston Favell Shopping Centre", "Sixfields", "Riverside Retail Park"],
    business: ["Northampton town centre", "Brackmills", "Moulton Park", "Grange Park"],
    industrial: ["Brackmills", "Moulton Park", "Swan Valley", "Round Spinney"],
    roads: ["M1 junctions 15 and 16", "A45", "A43", "A508"],
    parking: "Northampton town centre has pedestrian areas around the Market Square and a busy inner ring road, while estates in Duston and Wootton usually have room to load.",
    character: "Northampton is a large Midlands town on the M1, with big distribution parks at Brackmills and Swan Valley.",
    nearby: [["luton", "M1"], ["coventry", "A45 and M45"], ["peterborough", "A45 and A14"], ["birmingham", "M1 and M6"]],
    nearbyTowns: { text: "Northampton is surrounded by Northamptonshire market towns, many on the A43, A45 and A14.", towns: ["Wellingborough", "Daventry", "Towcester", "Rushden", "Kettering", "Brackley"] },
  }),
  p4("peterborough", "Peterborough", "city", "Cambridgeshire", {
    residential: ["Orton", "Werrington", "Bretton", "Hampton", "Stanground", "Paston"],
    retail: ["Queensgate", "Serpentine Green", "Brotherhood Retail Park", "Cathedral Square"],
    business: ["Peterborough city centre", "Lynch Wood", "Fengate", "Hampton"],
    industrial: ["Fengate", "Eastern Industry", "Orton Southgate", "Kingston Park"],
    roads: ["A1(M)", "A47", "A15", "A605"],
    parking: "Peterborough's parkways make it quick to get around, though the city centre around Queensgate has pedestrian streets and limited loading.",
    character: "Peterborough is a Cambridgeshire cathedral city on the A1(M), with large warehouses along the parkways.",
    nearby: [["cambridge", "A14 and A1(M)"], ["lincoln", "A15"], ["northampton", "A605 and A45"], ["norwich", "A47"]],
    nearbyTowns: { text: "Peterborough is the hub for the western Fens and the market towns off the A1(M) and A47.", towns: ["Stamford", "Whittlesey", "Oundle", "Market Deeping", "Huntingdon", "Spalding"] },
  }),
  p4("cambridge", "Cambridge", "city", "Cambridgeshire", {
    residential: ["Chesterton", "Cherry Hinton", "Trumpington", "Arbury", "Romsey", "Histon"],
    retail: ["the Grand Arcade", "the Grafton", "Beehive Centre", "Cambridge Retail Park"],
    business: ["Cambridge city centre", "Cambridge Science Park", "the Cambridge Biomedical Campus", "Cambridge Business Park"],
    industrial: ["Cambridge Business Park", "Cowley Road", "Milton", "Bar Hill"],
    roads: ["M11", "A14", "A10", "A428"],
    parking: "Central Cambridge has narrow streets, bus gates and many cycle routes, with limited vehicle access around the colleges.",
    character: "Cambridge is a university city in the east of England, between the M11 and the A14.",
    nearby: [["peterborough", "A14 and A1(M)"], ["norwich", "A11"], ["ipswich", "A14"], ["chelmsford", "M11 and A120"], ["london", "M11"]],
    nearbyTowns: { text: "Cambridge is surrounded by villages and market towns along the A14, A10 and M11.", towns: ["Ely", "St Ives", "Newmarket", "Royston", "Saffron Walden", "Huntingdon"] },
  }),
  p4("norwich", "Norwich", "city", "Norfolk", {
    residential: ["Eaton", "Thorpe St Andrew", "Hellesdon", "Costessey", "Sprowston", "Old Catton"],
    retail: ["Chapelfield", "Castle Quarter", "Longwater Retail Park", "Riverside"],
    business: ["Norwich city centre", "Broadland Business Park", "the Norwich Research Park", "Thorpe"],
    industrial: ["Hellesdon", "Sweet Briar", "Broadland Business Park", "Longwater"],
    roads: ["A11", "A47", "A140", "A1270 Broadland Northway"],
    parking: "Norwich's medieval centre has narrow lanes, a one-way inner ring road and limited loading, so plan where the driver can stop.",
    character: "Norwich is Norfolk's main city, linked to Cambridge by the A11 and ringed by the A47 southern bypass.",
    nearby: [["ipswich", "A140"], ["cambridge", "A11"], ["peterborough", "A47"]],
    nearbyTowns: { text: "Norwich serves a wide area of Norfolk and north Suffolk, from the Broads to the coast.", towns: ["Wymondham", "Dereham", "Great Yarmouth", "Lowestoft", "Aylsham", "Diss"] },
  }),
  p4("ipswich", "Ipswich", "town", "Suffolk", {
    residential: ["Kesgrave", "Rushmere", "Whitton", "Chantry", "Pinewood", "Felixstowe"],
    retail: ["the Buttermarket", "Sailmakers", "Anglia Retail Park", "Martlesham Heath"],
    business: ["Ipswich town centre", "Ipswich Waterfront", "Adastral Park", "Ransomes Europark"],
    industrial: ["Ransomes Europark", "the Port of Felixstowe", "Sproughton", "Hadleigh Road"],
    roads: ["A14", "A12", "A1214", "A140"],
    parking: "Ipswich town centre has a one-way system and pedestrian streets, and port traffic on the A14 towards Felixstowe can be heavy.",
    character: "Ipswich is Suffolk's county town on the River Orwell, on the A14 route to the Port of Felixstowe.",
    nearby: [["norwich", "A140"], ["cambridge", "A14"], ["chelmsford", "A12"]],
    nearbyTowns: { text: "Ipswich is the hub for east Suffolk, with port and coastal towns close by.", towns: ["Felixstowe", "Woodbridge", "Stowmarket", "Needham Market", "Hadleigh", "Colchester"] },
  }),
  p4("luton", "Luton", "town", "Bedfordshire", {
    residential: ["Stopsley", "Wigmore", "Leagrave", "Bushmead", "Dunstable", "Barton-le-Clay"],
    retail: ["The Mall Luton", "the Galaxy Centre", "Gipsy Lane", "Dunstable town centre"],
    business: ["Luton town centre", "London Luton Airport", "Capability Green", "Butterfield"],
    industrial: ["Butterfield", "Sundon Park", "Chaul End", "Woodside Industrial Estate"],
    roads: ["M1 junctions 10 and 11", "A505", "A6", "A1081"],
    parking: "Luton town centre has a busy inner ring road and bus lanes, and roads near the airport can be congested at peak times.",
    character: "Luton is a large Bedfordshire town on the M1, home to London Luton Airport.",
    nearby: [["london", "M1"], ["northampton", "M1"], ["cambridge", "A505 and A10"]],
    nearbyTowns: { text: "Luton sits on the M1 between Bedfordshire and Hertfordshire, with several towns close by.", towns: ["Dunstable", "Harpenden", "Leighton Buzzard", "Houghton Regis", "Hitchin", "St Albans"] },
  }),
  p4("lincoln", "Lincoln", "city", "Lincolnshire", {
    residential: ["Birchwood", "Ermine", "Boultham", "Bracebridge Heath", "North Hykeham", "Nettleham"],
    retail: ["the Waterside Shopping Centre", "Cornhill Quarter", "Tritton Road", "St Mark's Shopping Centre"],
    business: ["Lincoln city centre", "the Brayford Waterfront", "Lincoln Science and Innovation Park", "Teal Park"],
    industrial: ["Teal Park", "Sadler Road", "Allenby Road", "Outer Circle Road"],
    roads: ["A46", "A15", "A57", "A158"],
    parking: "Steep Hill and the cathedral quarter are very steep and narrow, so loading uphill can be difficult; the lower city is easier.",
    character: "Lincoln is a historic cathedral city in Lincolnshire, on the A46 between Nottingham and the Humber.",
    nearby: [["nottingham", "A46"], ["peterborough", "A15"], ["sheffield", "A57"]],
    nearbyTowns: { text: "Lincoln is the hub for central Lincolnshire, with market towns spread across a wide rural area.", towns: ["Gainsborough", "Sleaford", "Market Rasen", "Newark", "Saxilby", "Woodhall Spa"] },
  }),
  p4("chelmsford", "Chelmsford", "city", "Essex", {
    residential: ["Springfield", "Great Baddow", "Writtle", "Broomfield", "Chelmer Village", "Beaulieu Park"],
    retail: ["Bond Street", "the Meadows", "the High Chelmer Shopping Centre", "Chelmsford Retail Park"],
    business: ["Chelmsford city centre", "Chelmsford Business Park", "Springfield", "Widford"],
    industrial: ["Widford Industrial Estate", "Springfield Business Park", "Waterhouse Lane", "Boreham"],
    roads: ["A12", "A130", "A414", "A1060"],
    parking: "Chelmsford city centre has pedestrian streets and a busy ring road, while estates in Springfield and Great Baddow usually have room to load.",
    character: "Chelmsford is the county city of Essex, on the A12 between London and Colchester.",
    nearby: [["london", "A12"], ["ipswich", "A12"], ["cambridge", "A120 and M11"]],
    nearbyTowns: { text: "Chelmsford is at the centre of Essex, with commuter and market towns close by on the A12 and A130.", towns: ["Braintree", "Maldon", "Witham", "Brentwood", "Billericay", "Basildon"] },
  }),
];

// Batch 4: South
const P4_SOUTH = [
  p4("bournemouth", "Bournemouth", "town", "Dorset", {
    residential: ["Boscombe", "Southbourne", "Winton", "Kinson", "Westbourne", "Poole"],
    retail: ["Castlepoint", "the Square", "the Dolphin Centre in Poole", "Westbourne"],
    business: ["Bournemouth town centre", "Lansdowne", "Bournemouth Airport business park", "Poole Quay"],
    industrial: ["Ferndown Industrial Estate", "Nuffield Industrial Estate", "Bournemouth Airport business park", "Kinson"],
    roads: ["A338 Wessex Way", "A35", "A31", "A348"],
    parking: "Seafront and town-centre roads get very busy in summer, and many flats along the cliff top have limited parking, so add access notes.",
    character: "Bournemouth is a seaside town on the Dorset coast, joined to Poole and Christchurch and linked to the M27 by the A31 and A338.",
    nearby: [["basingstoke", "A31, M27 and M3"], ["bath", "A338 and A36"]],
    nearbyTowns: { text: "Bournemouth is part of a continuous coastal area with Poole and Christchurch, with Dorset and New Forest towns close by.", towns: ["Christchurch", "Ringwood", "Wimborne", "Ferndown", "Wareham", "Verwood"] },
  }),
  p4("exeter", "Exeter", "city", "Devon", {
    residential: ["Heavitree", "St Thomas", "Pennsylvania", "Alphington", "Pinhoe", "Topsham"],
    retail: ["Princesshay", "the Guildhall Shopping Centre", "Marsh Barton", "Exeter Retail Park"],
    business: ["Exeter city centre", "Exeter Science Park", "Sowton", "Matford"],
    industrial: ["Marsh Barton", "Sowton", "Matford", "Exeter Airport business park"],
    roads: ["M5", "A30", "A38", "A379"],
    parking: "Exeter's city centre has pedestrian streets around Princesshay, and Marsh Barton and the M5 junctions get busy at peak times.",
    character: "Exeter is Devon's county city, where the M5 ends and the A30 and A38 head west.",
    nearby: [["bristol", "M5"], ["bath", "M5 and A4"]],
    nearbyTowns: { text: "Exeter is the hub for East and Mid Devon, with coastal and market towns close by.", towns: ["Exmouth", "Crediton", "Tiverton", "Honiton", "Newton Abbot", "Dawlish"] },
  }),
  p4("swindon", "Swindon", "town", "Wiltshire", {
    residential: ["Old Town", "Wroughton", "Stratton", "Haydon Wick", "Covingham", "Wichelstowe"],
    retail: ["the Brunel Centre", "Swindon Designer Outlet", "Greenbridge Retail Park", "Orbital Shopping Park"],
    business: ["Swindon town centre", "Windmill Hill Business Park", "Groundwell", "the area around Swindon station"],
    industrial: ["South Marston", "Kembrey Park", "Groundwell", "Dorcan"],
    roads: ["M4 junctions 15 and 16", "A419", "A420", "A4361"],
    parking: "Swindon's Magic Roundabout and busy town-centre junctions can slow jobs, while estates in Wroughton and Haydon Wick usually have room to load.",
    character: "Swindon is a large Wiltshire town on the M4, between Bristol and Reading.",
    nearby: [["bath", "M4"], ["bristol", "M4"], ["gloucester", "A419 and A417"], ["cheltenham", "A419 and A417"], ["basingstoke", "M4 and A339"]],
    nearbyTowns: { text: "Swindon is close to Wiltshire and Cotswold market towns along the M4 and A419.", towns: ["Highworth", "Royal Wootton Bassett", "Marlborough", "Cirencester", "Chippenham", "Faringdon"] },
  }),
  p4("gloucester", "Gloucester", "city", "Gloucestershire", {
    residential: ["Quedgeley", "Abbeydale", "Longlevens", "Hucclecote", "Kingsway", "Tuffley"],
    retail: ["Gloucester Quays", "the Eastgate Shopping Centre", "St Oswald's Retail Park", "Northgate Street"],
    business: ["Gloucester city centre", "Gloucester Docks", "Waterwells Business Park", "Barnwood"],
    industrial: ["Waterwells", "Hempsted", "Kingsway", "Barnwood"],
    roads: ["M5", "A40", "A38", "A417"],
    parking: "Gloucester city centre has pedestrian streets around the Cross, and the docks and Quays can be busy at weekends.",
    character: "Gloucester is a cathedral city on the River Severn, close to the M5 and the edge of the Cotswolds.",
    nearby: [["cheltenham", "A40"], ["bristol", "M5"], ["worcester", "M5"], ["swindon", "A417 and A419"]],
    nearbyTowns: { text: "Gloucester serves the Severn Vale and Forest of Dean as well as the Cotswold edge.", towns: ["Stroud", "Tewkesbury", "Newent", "Cinderford", "Ledbury", "Dursley"] },
  }),
  p4("cheltenham", "Cheltenham", "town", "Gloucestershire", {
    residential: ["Charlton Kings", "Leckhampton", "Prestbury", "Up Hatherley", "Benhall", "Bishop's Cleeve"],
    retail: ["the Regent Arcade", "the Promenade", "Kingsditch Retail Park", "the Brewery Quarter"],
    business: ["Cheltenham town centre", "Cheltenham Office Park", "Kingsditch", "Arle Court"],
    industrial: ["Kingsditch", "Swindon Village", "Bishop's Cleeve", "Lansdown Industrial Estate"],
    roads: ["M5", "A40", "A435", "A46"],
    parking: "Cheltenham's Regency streets have controlled parking, and race weeks bring heavy traffic around Prestbury and the racecourse.",
    character: "Cheltenham is a Regency spa town in Gloucestershire, on the edge of the Cotswolds near the M5.",
    nearby: [["gloucester", "A40"], ["worcester", "M5"], ["swindon", "A417 and A419"], ["birmingham", "M5"]],
    nearbyTowns: { text: "Cheltenham is close to Cotswold and Severn Vale towns, many within a short drive on the A40 and M5.", towns: ["Tewkesbury", "Winchcombe", "Bishop's Cleeve", "Stow-on-the-Wold", "Cirencester", "Northleach"] },
  }),
  p4("bath", "Bath", "city", "Somerset", {
    residential: ["Widcombe", "Larkhall", "Weston", "Combe Down", "Oldfield Park", "Bathwick"],
    retail: ["SouthGate", "Milsom Street", "the Podium", "Pines Way"],
    business: ["Bath city centre", "Bath Quays", "Lower Bristol Road", "the University of Bath"],
    industrial: ["Lower Bristol Road", "Brassmill Lane", "Locksbrook Road", "Westpoint Trading Estate"],
    roads: ["A4", "A36", "A46", "M4 junction 18"],
    parking: "Bath's centre has steep hills, narrow Georgian streets and controlled parking, so add access notes and loading details.",
    cleanAir: { text: "Bath has a Clean Air Zone in the city centre. Check whether your vehicle is affected.", url: GOV_CAZ, label: "GOV.UK Clean Air Zone checker" },
    character: "Bath is a Georgian spa city in Somerset, linked to the M4 by the A46.",
    nearby: [["bristol", "A4"], ["swindon", "M4"], ["exeter", "M5 and A4"]],
    nearbyTowns: { text: "Bath is surrounded by Somerset and Wiltshire market towns and villages.", towns: ["Keynsham", "Bradford-on-Avon", "Midsomer Norton", "Radstock", "Trowbridge", "Corsham"] },
  }),
  p4("basingstoke", "Basingstoke", "town", "Hampshire", {
    residential: ["Brighton Hill", "Chineham", "Hatch Warren", "Kempshott", "Lychpit", "Popley"],
    retail: ["Festival Place", "Basing View", "Brighton Hill Retail Park", "the Top of Town"],
    business: ["Basingstoke town centre", "Basing View", "Chineham Business Park", "Viables"],
    industrial: ["Daneshill", "Viables", "Houndmills", "Kingsland"],
    roads: ["M3 junctions 6 and 7", "A33", "A339", "A303"],
    parking: "Basingstoke's ring road and roundabouts make access easy, though Festival Place and the town centre have limited loading.",
    character: "Basingstoke is a large Hampshire town on the M3, between London and Southampton.",
    nearby: [["london", "M3"], ["swindon", "A339 and M4"], ["bournemouth", "M3 and M27"]],
    nearbyTowns: { text: "Basingstoke is close to north Hampshire and Berkshire towns along the M3 and A33.", towns: ["Andover", "Alton", "Hook", "Tadley", "Fleet", "Newbury"] },
  }),
  p4("crawley", "Crawley", "town", "West Sussex", {
    residential: ["Three Bridges", "Pound Hill", "Southgate", "Broadfield", "Maidenbower", "Ifield"],
    retail: ["County Mall", "Queensway", "the Crawley Retail Park", "Crawley town centre"],
    business: ["Crawley town centre", "Manor Royal", "Gatwick Airport", "County Oak"],
    industrial: ["Manor Royal", "County Oak", "Gatwick cargo area", "Lowfield Heath"],
    roads: ["M23", "A23", "A264", "A2011"],
    parking: "Roads around Gatwick are busy at all hours, and Manor Royal has many loading bays, while new estates in Maidenbower and Pound Hill usually have room to load.",
    character: "Crawley is a West Sussex new town on the M23, next to Gatwick Airport.",
    nearby: [["london", "M23 and A23"], ["maidstone", "M23, M25 and M20"]],
    nearbyTowns: { text: "Crawley is close to Sussex and Surrey towns along the M23, A23 and A264.", towns: ["Horsham", "East Grinstead", "Redhill", "Reigate", "Haywards Heath", "Burgess Hill"] },
  }),
  p4("maidstone", "Maidstone", "town", "Kent", {
    residential: ["Allington", "Bearsted", "Shepway", "Tovil", "Barming", "Aylesford"],
    retail: ["Fremlin Walk", "the Mall Maidstone", "Aylesford Retail Park", "Week Street"],
    business: ["Maidstone town centre", "Kent Science Park", "Eclipse Park", "Lordswood"],
    industrial: ["Aylesford", "Parkwood", "Lordswood", "Larkfield"],
    roads: ["M20 junctions 5 to 8", "M2", "A229", "A20"],
    parking: "Maidstone town centre has a one-way gyratory and pedestrian streets, and the A229 can be slow at peak times.",
    character: "Maidstone is Kent's county town on the River Medway, between the M20 and the M2.",
    nearby: [["london", "M20"], ["crawley", "M20, M25 and M23"]],
    nearbyTowns: { text: "Maidstone sits in the middle of Kent, close to the Medway towns and the Weald.", towns: ["Rochester", "Chatham", "Tonbridge", "Sittingbourne", "West Malling", "Ashford"] },
  }),
  p4("worcester", "Worcester", "city", "Worcestershire", {
    residential: ["St John's", "Warndon", "Claines", "Ronkswood", "St Peter's", "Battenhall"],
    retail: ["Crowngate", "Cathedral Square", "Elgar Retail Park", "the High Street"],
    business: ["Worcester city centre", "Worcester Six Business Park", "Blackpole", "Shire Business Park"],
    industrial: ["Blackpole", "Worcester Six Business Park", "Sherriff Street", "Shrub Hill"],
    roads: ["M5 junctions 6 and 7", "A44", "A38", "A449"],
    parking: "Worcester's centre has pedestrian streets around the High Street, and the river bridges can be slow at peak times.",
    character: "Worcester is a cathedral city on the River Severn, just off the M5 between Birmingham and Gloucester.",
    nearby: [["birmingham", "M5"], ["cheltenham", "M5"], ["gloucester", "M5"], ["wolverhampton", "A449"]],
    nearbyTowns: { text: "Worcester serves a wide part of Worcestershire, from the Malverns to the Vale of Evesham.", towns: ["Droitwich Spa", "Malvern", "Evesham", "Pershore", "Kidderminster", "Bromsgrove"] },
  }),
];

// Batch 5: Scotland, Wales and Northern Ireland (Belfast already has a driver page, so hub and services only)
const P4_NATIONS = [
  p4("dundee", "Dundee", "city", "Tayside", {
    residential: ["Broughty Ferry", "Lochee", "Menzieshill", "Stobswell", "Downfield", "Monifieth"],
    retail: ["the Overgate", "the Wellgate Centre", "Kingsway West Retail Park", "Gallagher Retail Park"],
    business: ["Dundee city centre", "the Waterfront", "Technology Park", "Dundee University"],
    industrial: ["Dryburgh", "Baldovie", "the Port of Dundee", "Kingsway East"],
    roads: ["A90 Kingsway", "A92", "A85", "A972"],
    parking: "Dundee city centre has pedestrian streets around the Overgate and limited loading near the Waterfront, while Broughty Ferry has narrow streets near the seafront.",
    cleanAir: { text: "Dundee has a Low Emission Zone in the city centre. Check whether your vehicle is affected.", url: "https://www.lowemissionzones.scot/", label: "Low Emission Zones Scotland" },
    character: "Dundee is a Scottish city on the Firth of Tay, with the A90 Kingsway running round its north side.",
    nearby: [["perth", "A90"], ["stirling", "A90 and M9"], ["glasgow", "A90 and M80"]],
    nearbyTowns: { text: "Dundee serves Angus and north Fife as well as the city itself.", towns: ["Monifieth", "Arbroath", "Forfar", "Carnoustie", "Kirriemuir", "Tayport"] },
  }),
  p4("inverness", "Inverness", "city", "the Highlands", {
    residential: ["Culloden", "Smithton", "Hilton", "Crown", "Westhill", "Balloch"],
    retail: ["the Eastgate Shopping Centre", "Inverness Retail and Business Park", "the Victorian Market", "Telford Retail Park"],
    business: ["Inverness city centre", "Inverness Campus", "Beechwood", "Longman"],
    industrial: ["Longman", "Inverness Airport business park", "Harbour Road", "Carse"],
    roads: ["A9", "A96", "A82", "A862"],
    parking: "Inverness city centre has pedestrian streets around the Eastgate, and the A9 and A96 can be busy in summer with holiday traffic.",
    character: "Inverness is the main city of the Highlands, where the A9, A96 and A82 meet at the mouth of the River Ness.",
    nearby: [["perth", "A9"], ["dundee", "A9 and A90"]],
    nearbyTowns: { text: "Inverness is the hub for a wide part of the Highlands, with towns spread along the Moray Firth and Great Glen.", towns: ["Nairn", "Dingwall", "Beauly", "Aviemore", "Fort Augustus", "Tain"] },
  }),
  p4("stirling", "Stirling", "city", "Central Scotland", {
    residential: ["Bridge of Allan", "Bannockburn", "St Ninians", "Raploch", "Causewayhead", "Dunblane"],
    retail: ["the Thistles Shopping Centre", "Springkerse Retail Park", "Port Street", "Forthside"],
    business: ["Stirling city centre", "Stirling University Innovation Park", "Forthside", "Castle Business Park"],
    industrial: ["Springkerse", "Broadleys", "Kerse Road", "Bandeath"],
    roads: ["M9", "M80", "A84", "A91"],
    parking: "The old town below Stirling Castle is steep and cobbled with limited vehicle access, while newer areas are easier for loading.",
    character: "Stirling is a historic city in central Scotland, where the M9 and M80 meet below the castle.",
    nearby: [["glasgow", "M80"], ["perth", "M9 and A9"], ["dundee", "M9 and A90"]],
    nearbyTowns: { text: "Stirling sits between the Forth Valley and the edge of the Highlands, with towns along the M9 and A84.", towns: ["Dunblane", "Falkirk", "Alloa", "Callander", "Bridge of Allan", "Denny"] },
  }),
  p4("perth", "Perth", "city", "Perth and Kinross", {
    residential: ["Scone", "Letham", "Craigie", "Tulloch", "North Muirton", "Bridgend"],
    retail: ["St John's Shopping Centre", "the High Street", "St Catherine's Retail Park", "Broxden"],
    business: ["Perth city centre", "Broxden Business Park", "Inveralmond", "Ruthvenfield"],
    industrial: ["Inveralmond", "Shore Road", "Broxden", "Friarton"],
    roads: ["A9", "M90", "A90", "A85"],
    parking: "Perth city centre has pedestrian streets around the High Street, while roundabouts at Broxden and Inveralmond can be busy at peak times.",
    character: "Perth is a Scottish city on the River Tay, where the A9, M90 and A90 meet.",
    nearby: [["dundee", "A90"], ["stirling", "A9 and M9"], ["inverness", "A9"], ["glasgow", "A9 and M80"]],
    nearbyTowns: { text: "Perth is the gateway to Highland Perthshire and serves towns across Perth and Kinross.", towns: ["Crieff", "Blairgowrie", "Kinross", "Auchterarder", "Pitlochry", "Dunkeld"] },
  }),
  p4("newport", "Newport", "city", "South Wales", {
    residential: ["Malpas", "Caerleon", "Bettws", "Rogerstone", "Duffryn", "St Julians"],
    retail: ["Friars Walk", "Newport Retail Park", "Commercial Street", "Newport Market"],
    business: ["Newport city centre", "Celtic Springs Business Park", "Imperial Park", "Langstone"],
    industrial: ["Newport Docks", "Queensway Meadows", "Llanwern", "Imperial Park"],
    roads: ["M4 junctions 24 to 28", "A48", "A4042", "A467"],
    parking: "The M4 Brynglas tunnels are a known bottleneck, and Newport city centre has pedestrian streets around Friars Walk.",
    character: "Newport is a South Wales city on the River Usk and the M4, between Cardiff and the Severn crossings.",
    nearby: [["bristol", "M4"], ["gloucester", "A48"]],
    nearbyTowns: { text: "Newport is close to Cardiff and the valleys and border towns of south-east Wales.", towns: ["Cwmbran", "Caerphilly", "Chepstow", "Pontypool", "Cardiff", "Abergavenny"] },
  }),
  p4("wrexham", "Wrexham", "city", "North Wales", {
    residential: ["Gresford", "Rhosddu", "Acton", "Borras", "Rhos", "Ruabon"],
    retail: ["Eagles Meadow", "Island Green", "Henblas Square", "Wrexham Central Retail Park"],
    business: ["Wrexham city centre", "Wrexham Industrial Estate", "Wrexham Technology Park", "Llay"],
    industrial: ["Wrexham Industrial Estate", "Llay", "Ash Road", "Bersham"],
    roads: ["A483", "A541", "A525", "A534"],
    parking: "Wrexham city centre has pedestrian streets and limited loading, and match days near the Racecourse Ground bring extra traffic.",
    character: "Wrexham is North Wales's newest city, on the A483 close to Chester and the English border.",
    nearby: [["chester", "A483"], ["liverpool", "A483 and M53"], ["manchester", "A483 and M56"]],
    nearbyTowns: { text: "Wrexham serves north-east Wales and the border, with towns close by in Wales and Cheshire.", towns: ["Mold", "Llangollen", "Ruabon", "Gresford", "Chirk", "Chester"] },
  }),
  p4("belfast", "Belfast", "city", "Northern Ireland", {
    noDriverPage: true,
    residential: ["Ballyhackamore", "Stranmillis", "Ormeau", "Andersonstown", "Holywood", "Newtownabbey"],
    retail: ["Victoria Square", "CastleCourt", "the Boucher Road retail parks", "Forestside"],
    business: ["Belfast city centre", "the Titanic Quarter", "the Gasworks", "Sydenham"],
    industrial: ["Belfast Harbour", "Duncrue", "Boucher Road", "Mallusk"],
    roads: ["M1", "M2", "A12 Westlink", "M3"],
    parking: "Belfast city centre has bus lanes and pedestrian streets around Donegall Place, and the Westlink can be slow at peak times.",
    character: "Belfast is the capital of Northern Ireland, at the head of Belfast Lough, where the M1, M2 and M3 meet.",
    nearby: [["glasgow", "Belfast to Cairnryan ferry and A77"], ["liverpool", "Belfast to Birkenhead ferry"]],
    nearbyTowns: { text: "Belfast serves the towns around Belfast Lough and along the M1 and M2.", towns: ["Lisburn", "Bangor", "Newtownards", "Carrickfergus", "Antrim", "Comber"] },
  }),
];

// SEO Expansion Batch 1 (Dec 2026): 15 new towns and cities
const EXP1_SERVICES = [...P4_SERVICES, "non-runner-car-transport", "van-transport"];
const p4e = (...a) => ({ ...p4(...a), services: EXP1_SERVICES });
const GB_FERRIES = "Jobs to and from Great Britain are possible using the ferry routes from Belfast.";
const P4_EXPANSION_1 = [
  p4e("solihull", "Solihull", "town", "West Midlands", {
    residential: ["Shirley", "Knowle", "Dorridge", "Olton", "Castle Bromwich", "Chelmsley Wood"],
    retail: ["Touchwood", "Mell Square", "Sears Retail Park", "Shirley High Street"],
    business: ["Solihull town centre", "Blythe Valley Park", "Birmingham Business Park", "the area around the NEC"],
    industrial: ["Cranmore Industrial Estate", "Lode Lane", "Birmingham Business Park", "the area around Birmingham Airport"],
    roads: ["M42", "M6", "A41", "A34"],
    parking: "Solihull town centre has pedestrian areas around Touchwood and Mell Square, while suburbs like Shirley, Knowle and Dorridge usually have driveways or side streets for loading.",
    character: "Solihull is a West Midlands town on the M42, next to Birmingham Airport and the NEC.",
    nearby: [["birmingham", "A41"], ["coventry", "A45"], ["walsall", "M42 and M6"], ["lichfield", "M42 and A38"]],
    nearbyTowns: { text: "Solihull borough runs from the edge of Birmingham out to villages in the Arden countryside.", towns: ["Knowle", "Dorridge", "Balsall Common", "Hampton-in-Arden", "Meriden"] },
  }),
  p4e("widnes", "Widnes", "town", "Cheshire", {
    residential: ["Farnworth", "Ditton", "Hough Green", "Upton Rocks", "Appleton", "West Bank"],
    retail: ["Widnes Shopping Park", "the Green Oaks shopping centre", "Widnes Market"],
    business: ["Widnes town centre", "Ditton", "the area around the Mersey Gateway Bridge"],
    industrial: ["3MG Mersey Multimodal Gateway", "Ditton", "West Bank"],
    roads: ["A533 Mersey Gateway", "A557", "A562", "M62 junction 7"],
    parking: "Widnes town centre has short-stay parking around the shopping park, and terraced streets in older areas like West Bank can be narrow, so check where a vehicle can stop.",
    character: "Widnes is a Cheshire town on the north bank of the Mersey, linked to Runcorn by the Mersey Gateway Bridge.",
    nearby: [["warrington", "A562 and A57"], ["liverpool", "A562"], ["chester", "A533 and M56"], ["manchester", "M62"]],
    nearbyTowns: { text: "Widnes sits between Liverpool and Warrington, across the river from Runcorn.", towns: ["Runcorn", "Hale", "Cronton", "Penketh", "Halebank"] },
  }),
  p4e("kendal", "Kendal", "town", "Cumbria", {
    residential: ["Oxenholme", "Burneside", "Natland", "Heron Hill", "Sedgwick"],
    retail: ["the Westmorland Shopping Centre", "Elephant Yard", "Stricklandgate", "Wainwright's Yard"],
    business: ["Kendal town centre", "Mintsfeet", "the Lake District Business Park", "the area around Oxenholme station"],
    industrial: ["Shap Road Industrial Estate", "Mintsfeet", "the Lake District Business Park"],
    roads: ["M6 junctions 36 and 37", "A591", "A6", "A684"],
    parking: "Kendal has a one-way system and narrow yards off the main streets, so add access notes for loading, especially in the town centre.",
    character: "Kendal is a Cumbrian market town on the edge of the Lake District, close to M6 junctions 36 and 37.",
    nearby: [["lancaster", "A6 or M6"], ["preston", "M6"]],
    nearbyTowns: { text: "Kendal is the main town for the south Lakes and the Lune and Kent valleys.", towns: ["Windermere", "Kirkby Lonsdale", "Sedbergh", "Milnthorpe", "Grange-over-Sands"] },
  }),
  p4e("lowestoft", "Lowestoft", "town", "Suffolk", {
    residential: ["Oulton Broad", "Pakefield", "Carlton Colville", "Kirkley", "Gunton", "Oulton"],
    retail: ["the Britten Centre", "London Road North", "North Quay Retail Park"],
    business: ["Lowestoft town centre", "the Port of Lowestoft", "the PowerPark", "Riverside Road"],
    industrial: ["South Lowestoft Industrial Estate", "Ellough Industrial Estate", "the Port of Lowestoft"],
    roads: ["A12", "A146", "A47", "A1117"],
    parking: "Lowestoft town centre has pedestrian streets around London Road North, while suburbs like Oulton Broad and Carlton Colville usually have driveways for loading.",
    character: "Lowestoft is the UK's most easterly town, on the Suffolk coast where the A12 and A47 meet.",
    nearby: [["norwich", "A146"], ["ipswich", "A12"]],
    nearbyTowns: { text: "Lowestoft serves the Waveney valley and the north Suffolk coast.", towns: ["Beccles", "Kessingland", "Southwold", "Bungay", "Great Yarmouth"] },
  }),
  p4e("southport", "Southport", "town", "Merseyside", {
    residential: ["Birkdale", "Ainsdale", "Churchtown", "Crossens", "Hillside", "Blowick"],
    retail: ["Lord Street", "Chapel Street", "Ocean Plaza"],
    business: ["Southport town centre", "Lord Street", "the area around Southport station", "Southport Business Park"],
    industrial: ["Southport Business Park", "Crossens"],
    roads: ["A565", "A570", "M58"],
    parking: "Lord Street and Chapel Street are busy shopping streets with limited loading, while suburbs like Birkdale and Ainsdale usually have driveways or quiet side roads.",
    character: "Southport is a seaside town on the Sefton coast, north of Liverpool, with the A565 running along the coast.",
    nearby: [["liverpool", "A565"], ["preston", "A565 and A59"], ["wigan", "A570"]],
    nearbyTowns: { text: "Southport serves the Sefton coast and the farming villages of West Lancashire.", towns: ["Formby", "Ormskirk", "Banks", "Tarleton", "Burscough"] },
  }),
  p4e("wirral", "Wirral", "town", "Merseyside", {
    residential: ["Birkenhead", "Wallasey", "Bebington", "Heswall", "West Kirby", "Moreton", "Bromborough"],
    retail: ["the Pyramids in Birkenhead", "Croft Retail Park", "Liscard"],
    business: ["Birkenhead town centre", "Wirral Waters", "Wirral International Business Park", "Bromborough"],
    industrial: ["Birkenhead Docks", "Wirral International Business Park", "Twelve Quays"],
    roads: ["M53", "A41", "Kingsway Tunnel", "Queensway Tunnel"],
    parking: "Birkenhead and Wallasey have older terraced streets where parking can be tight, while towns like Heswall and West Kirby usually have driveways. The Mersey tunnels are tolled.",
    character: "Wirral is the peninsula between the Dee and the Mersey, taking in Birkenhead, Wallasey, Bebington and the towns beyond, linked to Liverpool by the Mersey tunnels.",
    nearby: [["liverpool", "Mersey tunnels"], ["chester", "M53"], ["belfast", "Birkenhead to Belfast ferry"]],
    nearbyTowns: { text: "Wirral covers the whole peninsula, from Birkenhead and Wallasey on the Mersey to the towns on the Dee estuary.", towns: ["Hoylake", "Neston", "Ellesmere Port", "Heswall", "West Kirby"] },
  }),
  p4e("great-yarmouth", "Great Yarmouth", "town", "Norfolk", {
    residential: ["Gorleston-on-Sea", "Bradwell", "Caister-on-Sea", "Southtown", "Cobholm"],
    retail: ["the Market Gates Shopping Centre", "Great Yarmouth Market Place", "Gapton Hall Retail Park"],
    business: ["Great Yarmouth town centre", "South Denes", "Beacon Park", "the outer harbour"],
    industrial: ["South Denes", "Harfreys Industrial Estate", "Gapton Hall Industrial Estate", "Beacon Park"],
    roads: ["A47", "A12", "A143", "A149"],
    parking: "Great Yarmouth's seafront and town centre get very busy in summer, so allow extra time and add loading notes, while Gorleston and Bradwell usually have driveways.",
    character: "Great Yarmouth is a Norfolk seaside town and port at the end of the A47, where the River Yare meets the sea.",
    nearby: [["norwich", "A47"], ["ipswich", "A12"]],
    nearbyTowns: { text: "Great Yarmouth serves the Norfolk Broads and the villages along the east Norfolk coast.", towns: ["Gorleston", "Caister-on-Sea", "Acle", "Hemsby", "Lowestoft"] },
  }),
  p4e("stockton-on-tees", "Stockton-on-Tees", "town", "County Durham", {
    residential: ["Norton", "Ingleby Barwick", "Fairfield", "Hartburn", "Eaglescliffe", "Thornaby"],
    retail: ["Wellington Square", "Teesside Park", "Stockton High Street"],
    business: ["Stockton town centre", "Teesdale Business Park", "Preston Farm Business Park", "Durham Lane"],
    industrial: ["Preston Farm Business Park", "Portrack", "Billingham"],
    roads: ["A66", "A19", "A135", "A139"],
    parking: "Stockton High Street is wide but busy on market days, while suburbs like Ingleby Barwick and Norton usually have driveways for loading.",
    character: "Stockton-on-Tees is a Teesside market town on the River Tees, where the A66 and A19 meet.",
    nearby: [["middlesbrough", "A66"], ["durham", "A177"], ["sunderland", "A19"], ["york", "A19"]],
    nearbyTowns: { text: "Stockton sits at the heart of Teesside, with market towns and villages along the Tees valley.", towns: ["Billingham", "Yarm", "Thornaby", "Eaglescliffe", "Sedgefield"] },
  }),
  p4e("darlington", "Darlington", "town", "County Durham", {
    residential: ["Cockerton", "Haughton-le-Skerne", "Hurworth", "Middleton St George", "Harrowgate Hill", "Mowden"],
    retail: ["the Cornmill Shopping Centre", "High Row", "Darlington Market", "Morton Park"],
    business: ["Darlington town centre", "Morton Palms", "the area around Darlington station", "Faverdale"],
    industrial: ["Faverdale", "Morton Park", "Aycliffe Business Park"],
    roads: ["A1(M)", "A66", "A167", "A68"],
    parking: "Darlington's town centre has a ring road and pedestrian areas around High Row, while suburbs like Mowden and Hurworth usually have driveways.",
    character: "Darlington is a County Durham market town on the A1(M) and the East Coast Main Line.",
    nearby: [["middlesbrough", "A66"], ["durham", "A167"], ["york", "A1(M)"], ["leeds", "A1(M)"]],
    nearbyTowns: { text: "Darlington serves south Durham and the edge of North Yorkshire.", towns: ["Newton Aycliffe", "Richmond", "Barnard Castle", "Hurworth", "Bishop Auckland"] },
  }),
  p4e("barnsley", "Barnsley", "town", "South Yorkshire", {
    residential: ["Royston", "Darton", "Monk Bretton", "Hoyland", "Wombwell", "Worsbrough"],
    retail: ["The Glass Works", "the Alhambra Shopping Centre", "Barnsley Market"],
    business: ["Barnsley town centre", "Capitol Park", "Ashroyds Business Park", "Shortwood Business Park"],
    industrial: ["Capitol Park", "Shortwood Business Park", "Ashroyds Business Park"],
    roads: ["M1 junctions 36 and 37", "A61", "A628", "A635"],
    parking: "Barnsley town centre has pedestrian streets around The Glass Works, and older terraced streets in the villages can be steep and narrow, so add access notes.",
    character: "Barnsley is a South Yorkshire town just off the M1, between Sheffield and Wakefield.",
    nearby: [["sheffield", "M1"], ["wakefield", "A61"], ["doncaster", "A635"], ["leeds", "M1"]],
    nearbyTowns: { text: "Barnsley borough takes in former mining villages and Pennine towns to the west.", towns: ["Penistone", "Wombwell", "Hoyland", "Royston", "Cudworth"] },
  }),
  p4e("crewe", "Crewe", "town", "Cheshire", {
    residential: ["Wistaston", "Shavington", "Willaston", "Leighton", "Haslington"],
    retail: ["Grand Junction Retail Park", "Crewe Market Hall", "Earle Street"],
    business: ["Crewe town centre", "Crewe Business Park", "the area around Crewe station", "Crewe Gates"],
    industrial: ["Crewe Gates", "Basford West", "Crewe Business Park"],
    roads: ["A500", "M6 junctions 16 and 17", "A530", "A534"],
    parking: "Crewe town centre has short-stay parking and some pedestrian streets, while suburbs like Wistaston and Shavington usually have driveways for loading.",
    character: "Crewe is a Cheshire railway town on the A500, between the M6 and Nantwich.",
    nearby: [["stoke-on-trent", "A500"], ["chester", "A51"], ["warrington", "M6"]],
    nearbyTowns: { text: "Crewe serves south Cheshire's market towns and villages.", towns: ["Nantwich", "Sandbach", "Alsager", "Middlewich", "Audlem"] },
  }),
  p4e("mansfield", "Mansfield", "town", "Nottinghamshire", {
    residential: ["Mansfield Woodhouse", "Forest Town", "Rainworth", "Clipstone", "Ladybrook", "Pleasley"],
    retail: ["the Four Seasons Shopping Centre", "St Peter's Retail Park", "Mansfield Market Place"],
    business: ["Mansfield town centre", "Oakham Business Park", "Ransom Wood Business Park", "the area around Mansfield station"],
    industrial: ["Crown Farm Industrial Park", "Oakham Business Park", "Ransom Wood Business Park"],
    roads: ["A38", "A60", "A617", "M1 junctions 28 and 29"],
    parking: "Mansfield town centre has pedestrian areas around the Market Place, while suburbs like Forest Town and Mansfield Woodhouse usually have driveways or side streets.",
    character: "Mansfield is a Nottinghamshire market town on the edge of Sherwood Forest, close to the M1.",
    nearby: [["nottingham", "A60"], ["derby", "A38"], ["sheffield", "M1"]],
    nearbyTowns: { text: "Mansfield serves the Ashfield towns and the villages around Sherwood Forest.", towns: ["Sutton-in-Ashfield", "Kirkby-in-Ashfield", "Shirebrook", "Ollerton", "Warsop"] },
  }),
  p4e("derry-londonderry", "Derry/Londonderry", "city", "County Londonderry", {
    residential: ["Waterside", "Culmore", "Shantallow", "Creggan", "Prehen", "Rosemount"],
    retail: ["Foyleside Shopping Centre", "Quayside Shopping Centre", "Crescent Link Retail Park", "the Richmond Centre"],
    business: ["Derry/Londonderry city centre", "Ebrington", "Waterside", "Pennyburn"],
    industrial: ["Pennyburn Industrial Estate", "Maydown", "Campsie Industrial Estate", "Springtown Industrial Estate"],
    roads: ["A6", "A2", "A5", "Foyle Bridge"],
    parking: "The city centre inside and around the walls has steep, narrow streets and limited loading, while suburbs like Culmore and Prehen usually have driveways.",
    character: `Derry/Londonderry is Northern Ireland's second city, on the River Foyle in the north-west, with the A6 running to Belfast. ${GB_FERRIES}`,
    nearby: [["belfast", "A6 and M22"]],
    nearbyTowns: { text: "Derry/Londonderry serves the north-west of Northern Ireland, from the Foyle valley to the north coast.", towns: ["Limavady", "Strabane", "Eglinton", "Coleraine", "Dungiven"] },
  }),
  p4e("lisburn", "Lisburn", "city", "County Antrim, Northern Ireland", {
    residential: ["Lambeg", "Hilden", "Dunmurry", "Ballymacash", "Moira", "Hillsborough"],
    retail: ["Bow Street Mall", "Sprucefield Shopping Centre", "Lisburn Square"],
    business: ["Lisburn city centre", "Sprucefield", "Knockmore", "Blaris"],
    industrial: ["Knockmore Industrial Estate", "Blaris Industrial Estate", "Altona Industrial Estate"],
    roads: ["M1", "A1", "A3"],
    parking: "Lisburn city centre has pedestrian streets around Bow Street, and Sprucefield gets busy at weekends, while suburbs like Lambeg and Hillsborough usually have driveways.",
    character: `Lisburn is a city in County Antrim on the M1, just south-west of Belfast. ${GB_FERRIES}`,
    nearby: [["belfast", "M1"], ["glasgow", "Belfast to Cairnryan ferry and A77"], ["liverpool", "Belfast to Birkenhead ferry"]],
    nearbyTowns: { text: "Lisburn serves the towns and villages along the M1 and the Lagan valley.", towns: ["Moira", "Hillsborough", "Dromore", "Lurgan", "Dunmurry"] },
  }),
  p4e("newry", "Newry", "city", "County Down, Northern Ireland", {
    residential: ["Derrybeg", "Bessbrook", "Camlough", "Warrenpoint", "Rostrevor", "Mayobridge"],
    retail: ["The Quays Shopping Centre", "the Buttercrane Shopping Centre", "Hill Street"],
    business: ["Newry city centre", "Greenbank Industrial Estate", "Carnbane Industrial Estate", "Warrenpoint Harbour"],
    industrial: ["Greenbank Industrial Estate", "Carnbane Industrial Estate", "Warrenpoint Harbour"],
    roads: ["A1", "A28", "A2", "A25"],
    parking: "Newry city centre has busy shopping streets around Hill Street and the canal, while villages like Bessbrook and Warrenpoint usually have more space for loading.",
    character: `Newry is a city on the A1 between Belfast and south Down and Armagh, close to Warrenpoint Harbour. ${GB_FERRIES}`,
    nearby: [["belfast", "A1 and M1"]],
    nearbyTowns: { text: "Newry serves south Down and south Armagh, from the Mourne coast to the Ring of Gullion.", towns: ["Warrenpoint", "Banbridge", "Kilkeel", "Armagh", "Rostrevor"] },
  }),
];

// SEO Expansion Batch 2 (Dec 2026): 13 cities and 17 towns
const P4_EXPANSION_2 = [
  p4e("salford", "Salford", "city", "Greater Manchester", {
    residential: ["Eccles", "Swinton", "Walkden", "Worsley", "Pendleton", "Kersal"],
    retail: ["Salford Shopping Centre", "the Lowry Outlet", "Eccles town centre", "Swinton Square"],
    business: ["MediaCityUK", "Salford Quays", "Chapel Street", "Salford city centre"],
    industrial: ["Agecroft Commerce Park", "Port Salford", "Lyntown Trading Estate"],
    roads: ["M602", "M60", "A6", "A580 East Lancashire Road"],
    parking: "Salford Quays and MediaCityUK have little on-street loading and many flats with managed car parks, while suburbs like Worsley and Swinton usually have driveways.",
    character: "Salford is a city in Greater Manchester, next to Manchester city centre across the River Irwell, with MediaCityUK at Salford Quays.",
    nearby: [["manchester", "A6"], ["bolton", "A666"], ["liverpool", "A580 East Lancashire Road"], ["warrington", "M62"]],
    nearbyTowns: { text: "Salford runs from the edge of Manchester city centre out to Eccles, Swinton and Worsley.", towns: ["Eccles", "Swinton", "Worsley", "Walkden", "Irlam", "Prestwich"] },
  }),
  p4e("southend-on-sea", "Southend-on-Sea", "city", "Essex", {
    residential: ["Leigh-on-Sea", "Westcliff-on-Sea", "Shoeburyness", "Thorpe Bay", "Prittlewell", "Eastwood"],
    retail: ["The Royals Shopping Centre", "the Victoria Shopping Centre", "Southend High Street"],
    business: ["Southend city centre", "the Airport Business Park Southend", "Progress Road"],
    industrial: ["Progress Road", "Temple Farm Industrial Estate", "Stock Road"],
    roads: ["A127", "A13", "A1159"],
    parking: "Southend High Street is pedestrianised and the seafront gets very busy in summer, while suburbs like Thorpe Bay and Eastwood usually have driveways.",
    character: "Southend-on-Sea is a city on the Thames Estuary in south-east Essex, at the end of the A127 and A13 from London.",
    nearby: [["chelmsford", "A127 and A130"], ["london", "A127"]],
    nearbyTowns: { text: "Southend serves the towns along the Thames Estuary and the Rochford district.", towns: ["Leigh-on-Sea", "Rochford", "Rayleigh", "Hadleigh", "Shoeburyness", "Canvey Island"] },
  }),
  p4e("colchester", "Colchester", "city", "Essex", {
    residential: ["Lexden", "Highwoods", "Stanway", "Mile End", "Greenstead", "Wivenhoe"],
    retail: ["Culver Square", "Lion Walk", "Tollgate Village", "Turner Rise Retail Park"],
    business: ["Colchester city centre", "Colchester Business Park", "Severalls"],
    industrial: ["Severalls Industrial Park", "Whitehall Industrial Estate", "the Hythe"],
    roads: ["A12", "A120", "A133", "A134"],
    parking: "Colchester's old centre inside the Roman walls has narrow streets and pedestrian areas around Culver Square and Lion Walk, while suburbs like Highwoods and Stanway usually have driveways.",
    character: "Colchester is a city in north-east Essex on the A12, between Chelmsford and Ipswich.",
    nearby: [["chelmsford", "A12"], ["ipswich", "A12"], ["london", "A12"]],
    nearbyTowns: { text: "Colchester serves north-east Essex, from the Stour valley to the coast.", towns: ["Wivenhoe", "Tiptree", "West Mersea", "Brightlingsea", "Coggeshall", "Manningtree"] },
  }),
  p4e("st-albans", "St Albans", "city", "Hertfordshire", {
    residential: ["Marshalswick", "Fleetville", "Jersey Farm", "London Colney", "Park Street", "Bricket Wood"],
    retail: ["The Maltings", "Christopher Place", "St Peter's Street"],
    business: ["St Albans city centre", "Hatfield Business Park", "London Colney"],
    industrial: ["Porters Wood", "Hatfield Business Park", "London Colney"],
    roads: ["M25", "M1", "A414", "A1081"],
    parking: "St Albans city centre has narrow historic streets and a busy market on St Peter's Street on Wednesdays and Saturdays, while suburbs like Marshalswick and Jersey Farm usually have driveways.",
    character: "St Albans is a cathedral city in Hertfordshire, just north of the M25 between the M1 and the A1(M).",
    nearby: [["luton", "A1081"], ["london", "M25 and M1"], ["milton-keynes", "M1"]],
    nearbyTowns: { text: "St Albans serves the towns and villages of south-west Hertfordshire.", towns: ["Harpenden", "Hatfield", "Welwyn Garden City", "London Colney", "Redbourn", "Wheathampstead"] },
  }),
  p4e("canterbury", "Canterbury", "city", "Kent", {
    residential: ["Sturry", "Harbledown", "Hales Place", "Thanington", "Wincheap", "Bridge"],
    retail: ["Whitefriars", "the Marlowe Arcade", "Wincheap Retail Park"],
    business: ["Canterbury city centre", "Canterbury Business Park", "Wincheap"],
    industrial: ["Wincheap Industrial Estate", "Canterbury Business Park", "Sturry Road"],
    roads: ["A2", "M2", "A28", "A290"],
    parking: "Canterbury's walled centre is mostly pedestrianised with limited vehicle access, and the ring road is busy at peak times, while suburbs like Sturry and Thanington usually have more room to load.",
    character: "Canterbury is a cathedral city in east Kent, on the A2 between London and Dover.",
    nearby: [["maidstone", "M2 and A249"], ["london", "A2 and M2"]],
    nearbyTowns: { text: "Canterbury serves east Kent, from the north coast to the villages of the Stour valley.", towns: ["Whitstable", "Herne Bay", "Faversham", "Ashford", "Sturry", "Bridge"] },
  }),
  p4e("winchester", "Winchester", "city", "Hampshire", {
    residential: ["Weeke", "Badger Farm", "Oliver's Battery", "Stanmore", "Kings Worthy", "Harestock"],
    retail: ["The Brooks Shopping Centre", "Winchester High Street", "Kings Walk"],
    business: ["Winchester city centre", "Winnall", "Bar End"],
    industrial: ["Winnall Industrial Estate", "Bar End", "Kings Worthy"],
    roads: ["M3", "A34", "A31", "A272"],
    parking: "Winchester city centre has narrow historic streets and a pedestrianised High Street, while suburbs like Weeke and Badger Farm usually have driveways.",
    character: "Winchester is the county town of Hampshire, on the M3 between Basingstoke and Southampton.",
    nearby: [["southampton", "M3"], ["basingstoke", "M3"], ["oxford", "A34"], ["portsmouth", "M3 and M27"]],
    nearbyTowns: { text: "Winchester serves mid Hampshire, from the Itchen valley to the edge of Southampton.", towns: ["Alresford", "Kings Worthy", "Twyford", "Otterbourne", "Chandler's Ford", "Romsey"] },
  }),
  p4e("salisbury", "Salisbury", "city", "Wiltshire", {
    residential: ["Harnham", "Laverstock", "Bemerton Heath", "Wilton", "Old Sarum", "Fisherton"],
    retail: ["the Old George Mall", "the Maltings", "the Southampton Road retail parks"],
    business: ["Salisbury city centre", "Old Sarum Business Park", "Churchfields"],
    industrial: ["Churchfields Industrial Estate", "Old Sarum", "Southampton Road"],
    roads: ["A36", "A338", "A30", "A345"],
    parking: "Salisbury city centre has a busy market square and narrow medieval streets, and the ring road can be slow, while suburbs like Harnham and Laverstock usually have driveways.",
    character: "Salisbury is a cathedral city in south Wiltshire, where the A36, A338 and A30 meet, a few miles south of Stonehenge.",
    nearby: [["southampton", "A36"], ["bath", "A36"], ["bournemouth", "A338"]],
    nearbyTowns: { text: "Salisbury serves south Wiltshire and the villages of the Avon valley.", towns: ["Wilton", "Amesbury", "Laverstock", "Downton", "Old Sarum", "Alderbury"] },
  }),
  p4e("chichester", "Chichester", "city", "West Sussex", {
    residential: ["Summersdale", "Parklands", "East Broyle", "Fishbourne", "Bosham", "Westhampnett"],
    retail: ["East Street", "North Street", "Portfield Retail Park"],
    business: ["Chichester city centre", "Terminus Road", "Quarry Lane"],
    industrial: ["Terminus Road", "Quarry Lane", "Portfield"],
    roads: ["A27", "A259", "A286", "A285"],
    parking: "Chichester's centre within the old walls is largely pedestrianised, and the A27 bypass junctions are busy at peak times, while suburbs like Summersdale and Parklands usually have driveways.",
    character: "Chichester is a cathedral city in West Sussex, on the A27 between Portsmouth and Worthing, close to Chichester Harbour.",
    nearby: [["portsmouth", "A27"], ["brighton", "A27"], ["southampton", "A27 and M27"]],
    nearbyTowns: { text: "Chichester serves the Manhood Peninsula, the harbour villages and the South Downs.", towns: ["Bognor Regis", "Selsey", "Bosham", "Midhurst", "Fishbourne", "Emsworth"] },
  }),
  p4e("hereford", "Hereford", "city", "Herefordshire", {
    residential: ["Tupsley", "Whitecross", "Belmont", "Holmer", "Bobblestock", "Hampton Park"],
    retail: ["Old Market", "Maylord Orchards", "High Town"],
    business: ["Hereford city centre", "Rotherwas", "Holmer Road"],
    industrial: ["Rotherwas Industrial Estate", "the Hereford Enterprise Zone", "Holmer Road"],
    roads: ["A49", "A438", "A465", "A4103"],
    parking: "Hereford city centre has pedestrian streets around High Town and Old Market, and the A49 through the city is often slow, while suburbs like Tupsley and Belmont usually have driveways.",
    character: "Hereford is a cathedral city on the River Wye in Herefordshire, close to the Welsh border.",
    nearby: [["worcester", "A4103"], ["gloucester", "A49 and A40"]],
    nearbyTowns: { text: "Hereford serves the market towns and villages across Herefordshire.", towns: ["Leominster", "Ross-on-Wye", "Ledbury", "Kington", "Bromyard", "Hay-on-Wye"] },
  }),
  p4e("truro", "Truro", "city", "Cornwall", {
    residential: ["Malpas", "Threemilestone", "Kenwyn", "Shortlanesend", "Highertown"],
    retail: ["Lemon Quay", "Lemon Street Market", "Pydar Street"],
    business: ["Truro city centre", "Threemilestone Industrial Estate", "Newham"],
    industrial: ["Threemilestone Industrial Estate", "Newham", "Treliske Industrial Estate"],
    roads: ["A30", "A39", "A390"],
    parking: "Truro city centre has narrow streets and pedestrian areas around Lemon Quay and Boscawen Street, and some suburbs are on steep hills, while Threemilestone and Kenwyn usually have driveways.",
    character: "Truro is Cornwall's only city, in the middle of the county where the A39 and A390 meet, close to the A30.",
    nearby: [["plymouth", "A390 and A38"], ["exeter", "A30"]],
    nearbyTowns: { text: "Truro serves mid and west Cornwall, from the north coast to the Fal estuary.", towns: ["Falmouth", "Redruth", "Newquay", "St Austell", "Camborne", "Penryn"] },
  }),
  p4e("carlisle", "Carlisle", "city", "Cumbria", {
    residential: ["Stanwix", "Harraby", "Morton", "Belah", "Botcherby", "Upperby"],
    retail: ["The Lanes", "Botchergate", "Kingstown Retail Park"],
    business: ["Carlisle city centre", "Kingmoor Park", "Kingstown Industrial Estate"],
    industrial: ["Kingstown Industrial Estate", "Kingmoor Park", "Durranhill Industrial Estate"],
    roads: ["M6", "A7", "A69", "A595"],
    parking: "Carlisle city centre has pedestrian streets around The Lanes and English Street, while suburbs like Stanwix and Harraby usually have driveways or side streets.",
    character: "Carlisle is the city in north Cumbria closest to the Scottish border, on the M6 where the A69 runs east to Newcastle.",
    nearby: [["kendal", "M6"], ["lancaster", "M6"], ["newcastle", "A69"], ["glasgow", "M6 and M74"], ["edinburgh", "A7"]],
    nearbyTowns: { text: "Carlisle serves north Cumbria and the towns on both sides of the border.", towns: ["Brampton", "Wigton", "Dalston", "Longtown", "Penrith", "Gretna"] },
  }),
  p4e("dunfermline", "Dunfermline", "city", "Fife", {
    residential: ["Halbeath", "Pitreavie", "Duloch", "Abbeyview", "Garvock", "Crossford"],
    retail: ["the Kingsgate Shopping Centre", "Fife Leisure Park", "Halbeath Retail Park"],
    business: ["Dunfermline city centre", "Pitreavie Business Park", "Carnegie Campus"],
    industrial: ["Pitreavie", "Halbeath Industrial Estate", "Rosyth"],
    roads: ["M90", "A92", "A907", "A985"],
    parking: "Dunfermline city centre has pedestrian streets and steep roads around the abbey and High Street, while newer areas like Duloch and Halbeath usually have driveways.",
    character: "Dunfermline is a city in Fife, just north of the Firth of Forth and the Queensferry Crossing to Edinburgh.",
    nearby: [["edinburgh", "M90"], ["perth", "M90"], ["stirling", "A907"]],
    nearbyTowns: { text: "Dunfermline serves west Fife and the towns along the north side of the Forth.", towns: ["Rosyth", "Inverkeithing", "Kirkcaldy", "Cowdenbeath", "Kincardine", "Dalgety Bay"] },
  }),
  p4e("bangor-county-down", "Bangor", "city", "County Down, Northern Ireland", {
    residential: ["Ballyholme", "Ballycrochan", "Bloomfield", "Groomsport", "Conlig", "Kilcooley"],
    retail: ["Bloomfield Shopping Centre", "the Flagship Centre", "Main Street"],
    business: ["Bangor city centre", "Balloo Industrial Estate", "the marina area"],
    industrial: ["Balloo Industrial Estate", "Newtownards", "Holywood"],
    roads: ["A2", "A21"],
    parking: "Bangor city centre has busy shopping streets around Main Street and the marina, while suburbs like Ballyholme and Ballycrochan usually have driveways.",
    character: `Bangor is a city in County Down, Northern Ireland, on the south shore of Belfast Lough, about 12 miles east of Belfast on the A2. ${GB_FERRIES}`,
    nearby: [["belfast", "A2"], ["lisburn", "A2 and M1"]],
    nearbyTowns: { text: "Bangor in County Down serves north Down and the Ards Peninsula.", towns: ["Newtownards", "Holywood", "Groomsport", "Donaghadee", "Comber", "Conlig"] },
  }),
  p4e("slough", "Slough", "town", "Berkshire", {
    residential: ["Langley", "Cippenham", "Burnham", "Britwell", "Upton", "Chalvey"],
    retail: ["the Queensmere and Observatory shopping centres", "Slough High Street", "Farnham Road"],
    business: ["Slough town centre", "Slough Trading Estate", "Langley"],
    industrial: ["Slough Trading Estate", "Poyle", "Langley"],
    roads: ["M4", "A4", "A355", "A412"],
    parking: "Slough High Street is pedestrianised, and the trading estate and roads near the M4 are busy at peak times, while suburbs like Langley and Cippenham usually have driveways.",
    character: "Slough is a Berkshire town on the M4 just west of London, close to Heathrow and Windsor.",
    nearby: [["reading", "M4"], ["london", "M4"], ["high-wycombe", "A355 and M40"]],
    nearbyTowns: { text: "Slough serves east Berkshire and the villages around Windsor and Burnham.", towns: ["Windsor", "Burnham", "Langley", "Stoke Poges", "Datchet", "Farnham Royal"] },
  }),
  p4e("watford", "Watford", "town", "Hertfordshire", {
    residential: ["Cassiobury", "Oxhey", "Garston", "Leavesden", "Bushey", "Croxley Green"],
    retail: ["atria watford", "Watford High Street", "Waterfields Retail Park"],
    business: ["Watford town centre", "Clarendon Road", "Croxley Park", "Leavesden Park"],
    industrial: ["Watford Business Park", "Colonial Way", "Imperial Way"],
    roads: ["M1", "M25", "A41", "A412"],
    parking: "Watford town centre has pedestrian areas around the High Street and atria, and match days at Vicarage Road add traffic, while suburbs like Garston and Croxley Green usually have driveways or side roads.",
    character: "Watford is a Hertfordshire town just outside the M25, on the M1 north-west of London.",
    nearby: [["london", "A41 and M1"], ["st-albans", "A412"], ["luton", "M1"]],
    nearbyTowns: { text: "Watford serves south-west Hertfordshire, from the edge of London to the Chilterns.", towns: ["Bushey", "Rickmansworth", "Abbots Langley", "Kings Langley", "Croxley Green", "Radlett"] },
  }),
  p4e("bedford", "Bedford", "town", "Bedfordshire", {
    residential: ["Kempston", "Brickhill", "Putnoe", "Goldington", "Biddenham", "Elstow"],
    retail: ["the Harpur Centre", "Riverside Square", "the Interchange Retail Park"],
    business: ["Bedford town centre", "Priory Business Park", "Kempston"],
    industrial: ["Kempston", "Priory Business Park", "the area along the A421"],
    roads: ["A421", "A6", "A428", "A603"],
    parking: "Bedford town centre has pedestrian streets around the Harpur Centre and the riverside, while suburbs like Brickhill and Biddenham usually have driveways.",
    character: "Bedford is the county town of Bedfordshire, on the River Great Ouse between Milton Keynes and Cambridge.",
    nearby: [["milton-keynes", "A421"], ["luton", "A6"], ["cambridge", "A421 and A428"], ["northampton", "A428"]],
    nearbyTowns: { text: "Bedford serves north Bedfordshire and the villages of the Ouse valley.", towns: ["Kempston", "Sandy", "Biggleswade", "Ampthill", "Flitwick", "Sharnbrook"] },
  }),
  p4e("guildford", "Guildford", "town", "Surrey", {
    residential: ["Merrow", "Burpham", "Stoughton", "Onslow Village", "Shalford", "Bellfields"],
    retail: ["The Friary", "Guildford High Street", "Tunsgate Quarter", "Ladymead Retail Park"],
    business: ["Guildford town centre", "Surrey Research Park", "Slyfield Industrial Estate"],
    industrial: ["Slyfield Industrial Estate", "Woodbridge Meadows", "Guildford Business Park"],
    roads: ["A3", "A31", "A281", "A25"],
    parking: "Guildford High Street is steep and cobbled with limited loading, and the gyratory and A3 can be slow at peak times, while suburbs like Merrow and Burpham usually have driveways.",
    character: "Guildford is the county town of Surrey, on the A3 between London and Portsmouth.",
    nearby: [["london", "A3"], ["portsmouth", "A3"]],
    nearbyTowns: { text: "Guildford serves west Surrey and the villages of the Surrey Hills.", towns: ["Godalming", "Woking", "Cranleigh", "Farnham", "Shalford", "Send"] },
  }),
  p4e("high-wycombe", "High Wycombe", "town", "Buckinghamshire", {
    residential: ["Hazlemere", "Downley", "Booker", "Totteridge", "Micklefield", "Loudwater"],
    retail: ["the Eden Shopping Centre", "High Wycombe High Street", "Wycombe Retail Park"],
    business: ["High Wycombe town centre", "Cressex Business Park", "the area around Wycombe Air Park"],
    industrial: ["Cressex Business Park", "Sands Industrial Estate", "the area around Wycombe Air Park"],
    roads: ["M40", "A40", "A404"],
    parking: "High Wycombe town centre sits in a valley with one-way roads and pedestrian streets around the Eden centre, and some suburbs like Downley and Totteridge are on steep hills.",
    character: "High Wycombe is a Buckinghamshire town in the Chiltern Hills, on the M40 between London and Oxford.",
    nearby: [["london", "M40"], ["oxford", "M40"], ["slough", "M40 and A355"], ["reading", "A404 and M4"]],
    nearbyTowns: { text: "High Wycombe serves south Buckinghamshire and the Chiltern villages.", towns: ["Marlow", "Beaconsfield", "Princes Risborough", "Hazlemere", "Amersham", "Lane End"] },
  }),
  p4e("chatham", "Chatham", "town", "Kent", {
    residential: ["Walderslade", "Lordswood", "Princes Park", "Gillingham", "Rochester", "Strood"],
    retail: ["the Pentagon Shopping Centre", "Chatham High Street", "Dockside Outlet Centre", "Hempstead Valley"],
    business: ["Chatham town centre", "Chatham Maritime", "Gillingham Business Park"],
    industrial: ["Medway City Estate", "Gillingham Business Park", "Lordswood Industrial Estate"],
    roads: ["M2", "A2", "A229", "A289"],
    parking: "Chatham town centre has one-way roads and pedestrian areas around the Pentagon, and older terraced streets in the Medway towns can be narrow and steep, while estates like Walderslade usually have driveways.",
    character: "Chatham is one of the Medway towns in Kent, alongside Gillingham, Rochester and Strood, on the River Medway near the M2.",
    nearby: [["maidstone", "A229"], ["canterbury", "M2 and A2"], ["london", "A2 and M2"]],
    nearbyTowns: { text: "Chatham is part of Medway, with the other Medway towns and villages close by.", towns: ["Rochester", "Gillingham", "Strood", "Rainham", "Walderslade", "Snodland"] },
  }),
  p4e("rotherham", "Rotherham", "town", "South Yorkshire", {
    residential: ["Wickersley", "Rawmarsh", "Maltby", "Kimberworth", "Brinsworth", "Whiston"],
    retail: ["Parkgate Shopping", "Rotherham town centre", "Meadowhall"],
    business: ["Rotherham town centre", "the Advanced Manufacturing Park", "Templeborough"],
    industrial: ["the Advanced Manufacturing Park", "Templeborough", "Manvers"],
    roads: ["M1", "M18", "A630", "A631"],
    parking: "Rotherham town centre has pedestrian streets and one-way roads, and the M1 near Meadowhall is often busy, while suburbs like Wickersley and Whiston usually have driveways.",
    character: "Rotherham is a South Yorkshire town on the M1 and M18, next to Sheffield.",
    nearby: [["sheffield", "A630"], ["doncaster", "A630"], ["barnsley", "A633"], ["leeds", "M1"]],
    nearbyTowns: { text: "Rotherham borough runs from the edge of Sheffield to towns in the Dearne valley.", towns: ["Wickersley", "Maltby", "Rawmarsh", "Wath-upon-Dearne", "Swinton", "Dinnington"] },
  }),
  p4e("gateshead", "Gateshead", "town", "Tyne and Wear", {
    residential: ["Low Fell", "Whickham", "Felling", "Dunston", "Ryton", "Birtley"],
    retail: ["Metrocentre", "Trinity Square", "Team Valley Retail World"],
    business: ["Gateshead town centre", "Team Valley Trading Estate", "Gateshead Quays"],
    industrial: ["Team Valley Trading Estate", "Follingsby", "Dunston"],
    roads: ["A1", "A167", "A184", "A194(M)"],
    parking: "Gateshead town centre and the Metrocentre get busy, and some routes over the Tyne into Newcastle city centre are inside Newcastle's Clean Air Zone, while suburbs like Low Fell and Whickham usually have driveways.",
    character: "Gateshead is a town in Tyne and Wear on the south bank of the River Tyne, opposite Newcastle, on the A1.",
    nearby: [["newcastle", "A167"], ["sunderland", "A184"], ["durham", "A167"]],
    nearbyTowns: { text: "Gateshead borough runs from the Tyne to the edge of County Durham.", towns: ["Whickham", "Birtley", "Ryton", "Felling", "Blaydon", "Washington"] },
  }),
  p4e("rochdale", "Rochdale", "town", "Greater Manchester", {
    residential: ["Castleton", "Norden", "Bamford", "Milnrow", "Littleborough", "Kirkholt"],
    retail: ["Rochdale Exchange", "Rochdale Riverside", "Yorkshire Street"],
    business: ["Rochdale town centre", "Kingsway Business Park", "Stakehill"],
    industrial: ["Kingsway Business Park", "Stakehill Industrial Estate", "Castleton"],
    roads: ["M62", "A627(M)", "A58", "A671"],
    parking: "Rochdale town centre has one-way roads and pedestrian areas around the Exchange and Riverside, and older terraced streets can be narrow and steep, while suburbs like Norden and Bamford usually have driveways.",
    character: "Rochdale is a Greater Manchester town at the foot of the South Pennines, on the M62 and A627(M).",
    nearby: [["oldham", "A671"], ["manchester", "A664"], ["bolton", "A58"], ["huddersfield", "M62"]],
    nearbyTowns: { text: "Rochdale borough runs from the edge of Manchester up to the Pennine moors.", towns: ["Littleborough", "Milnrow", "Heywood", "Middleton", "Whitworth", "Castleton"] },
  }),
  p4e("st-helens", "St Helens", "town", "Merseyside", {
    residential: ["Rainford", "Eccleston", "Haydock", "Rainhill", "Thatto Heath", "Sutton"],
    retail: ["Church Square", "the Hardshaw Centre", "Ravenhead Retail Park"],
    business: ["St Helens town centre", "Haydock Industrial Estate", "Lea Green"],
    industrial: ["Haydock Industrial Estate", "Parkside", "Lea Green"],
    roads: ["A580 East Lancashire Road", "M62", "M6", "A570"],
    parking: "St Helens town centre has pedestrian streets around Church Square, while suburbs like Eccleston and Rainford usually have driveways.",
    character: "St Helens is a Merseyside town between Liverpool and Wigan, on the A580 East Lancashire Road and close to the M6 and M62.",
    nearby: [["liverpool", "A580 East Lancashire Road"], ["warrington", "M62"], ["wigan", "A58"], ["salford", "A580 East Lancashire Road"]],
    nearbyTowns: { text: "St Helens borough runs from the edge of Liverpool to Haydock and Newton-le-Willows.", towns: ["Rainford", "Haydock", "Rainhill", "Newton-le-Willows", "Billinge", "Prescot"] },
  }),
  p4e("poole", "Poole", "town", "Dorset", {
    residential: ["Parkstone", "Broadstone", "Canford Heath", "Oakdale", "Hamworthy", "Upton"],
    retail: ["the Dolphin Shopping Centre", "Poole Quay", "Tower Park"],
    business: ["Poole town centre", "Poole Harbour", "Nuffield Industrial Estate"],
    industrial: ["Nuffield Industrial Estate", "Poole Harbour", "Hamworthy"],
    roads: ["A35", "A338", "A348", "A3049"],
    parking: "Poole Quay and Sandbanks are busy in summer and the lifting bridges can hold up traffic, while suburbs like Broadstone and Canford Heath usually have driveways.",
    character: "Poole is a Dorset coastal town on Poole Harbour, next to Bournemouth.",
    nearby: [["bournemouth", "A35"], ["southampton", "A31 and M27"], ["salisbury", "A338"]],
    nearbyTowns: { text: "Poole serves the harbour towns and villages of east Dorset.", towns: ["Bournemouth", "Wimborne Minster", "Hamworthy", "Sandbanks", "Broadstone", "Wareham"] },
  }),
  p4e("grimsby", "Grimsby", "town", "Lincolnshire", {
    residential: ["Cleethorpes", "Scartho", "Laceby", "Waltham", "Humberston", "Great Coates"],
    retail: ["Freshney Place", "Victoria Street", "Cleethorpes town centre"],
    business: ["Grimsby town centre", "Grimsby Docks", "Europarc"],
    industrial: ["Grimsby Docks", "Europarc", "Pyewipe", "Stallingborough"],
    roads: ["A180", "A16", "A46", "A1173"],
    parking: "Grimsby town centre has pedestrian streets around Freshney Place, and dock roads carry heavy lorries, while suburbs like Scartho and Waltham usually have driveways.",
    character: "Grimsby is a port town in North East Lincolnshire on the south bank of the Humber estuary, at the end of the A180.",
    nearby: [["hull", "A180 and the Humber Bridge"], ["lincoln", "A46"], ["doncaster", "A180 and M180"]],
    nearbyTowns: { text: "Grimsby serves North East Lincolnshire, from the Humber bank to the Lincolnshire Wolds.", towns: ["Cleethorpes", "Immingham", "Waltham", "Laceby", "Humberston", "Louth"] },
  }),
  p4e("shrewsbury", "Shrewsbury", "town", "Shropshire", {
    residential: ["Meole Brace", "Bayston Hill", "Harlescott", "Copthorne", "Belle Vue", "Sundorne"],
    retail: ["the Darwin Shopping Centre", "Pride Hill", "Meole Brace Retail Park"],
    business: ["Shrewsbury town centre", "Battlefield Enterprise Park", "Shrewsbury Business Park"],
    industrial: ["Battlefield Enterprise Park", "Harlescott", "Shrewsbury Business Park"],
    roads: ["A5", "A49", "A458", "A528"],
    parking: "Shrewsbury town centre sits in a loop of the River Severn with steep, narrow medieval streets and limited loading, while suburbs like Meole Brace and Bayston Hill usually have driveways.",
    character: "Shrewsbury is the county town of Shropshire, in a loop of the River Severn on the A5.",
    nearby: [["telford", "A5"], ["wrexham", "A5 and A483"], ["wolverhampton", "A5 and M54"]],
    nearbyTowns: { text: "Shrewsbury serves the market towns and villages across Shropshire.", towns: ["Telford", "Bayston Hill", "Church Stretton", "Wem", "Oswestry", "Shifnal"] },
  }),
  p4e("chesterfield", "Chesterfield", "town", "Derbyshire", {
    residential: ["Brampton", "Newbold", "Walton", "Hasland", "Staveley", "Brimington"],
    retail: ["Vicar Lane", "the Pavements Shopping Centre", "Ravenside Retail Park", "Chesterfield Market"],
    business: ["Chesterfield town centre", "Sheepbridge", "Markham Vale"],
    industrial: ["Sheepbridge", "Markham Vale", "Staveley"],
    roads: ["M1", "A61", "A617", "A619"],
    parking: "Chesterfield town centre has a large market square and pedestrian streets, while suburbs like Brampton and Walton usually have driveways.",
    character: "Chesterfield is a north Derbyshire town on the M1 and A61, between Sheffield and Derby, known for the crooked spire of its parish church.",
    nearby: [["sheffield", "A61"], ["derby", "A61"], ["mansfield", "A617"], ["nottingham", "M1"]],
    nearbyTowns: { text: "Chesterfield serves north-east Derbyshire, from the Peak District edge to the M1.", towns: ["Staveley", "Dronfield", "Clay Cross", "Bolsover", "Brimington", "Wingerworth"] },
  }),
  p4e("nuneaton", "Nuneaton", "town", "Warwickshire", {
    residential: ["Weddington", "Whitestone", "Camp Hill", "Chilvers Coton", "Galley Common", "Attleborough"],
    retail: ["the Ropewalk Shopping Centre", "Abbeygate", "Bermuda Park"],
    business: ["Nuneaton town centre", "Bermuda Park", "MIRA Technology Park"],
    industrial: ["Bermuda Park", "MIRA Technology Park", "Attleborough Fields Industrial Estate"],
    roads: ["A444", "M6", "A5", "A47"],
    parking: "Nuneaton town centre has pedestrian streets around the Ropewalk, while suburbs like Weddington and Whitestone usually have driveways.",
    character: "Nuneaton is a north Warwickshire town on the A444, between Coventry and Leicester.",
    nearby: [["coventry", "A444"], ["leicester", "A47"], ["birmingham", "M6"], ["lichfield", "A5"]],
    nearbyTowns: { text: "Nuneaton serves north Warwickshire and the towns along the A5 and A444.", towns: ["Bedworth", "Hinckley", "Atherstone", "Bulkington", "Galley Common"] },
  }),
  p4e("taunton", "Taunton", "town", "Somerset", {
    residential: ["Bishops Hull", "Comeytrowe", "Monkton Heathfield", "Staplegrove", "Trull", "Priorswood"],
    retail: ["the Orchard Shopping Centre", "County Walk", "Hankridge Farm Retail Park"],
    business: ["Taunton town centre", "Blackbrook Business Park", "Firepool"],
    industrial: ["Priorswood Industrial Estate", "Blackbrook Business Park", "Firepool"],
    roads: ["M5", "A358", "A38", "A361"],
    parking: "Taunton town centre has pedestrian streets around the Orchard and County Walk, while suburbs like Staplegrove and Trull usually have driveways.",
    character: "Taunton is the county town of Somerset, on the M5 between Bristol and Exeter.",
    nearby: [["exeter", "M5"], ["bristol", "M5"]],
    nearbyTowns: { text: "Taunton serves Somerset West and Taunton, from the Quantocks to the Blackdown Hills.", towns: ["Wellington", "Bridgwater", "Bishops Lydeard", "Norton Fitzwarren", "North Curry", "Wiveliscombe"] },
  }),
  p4e("paisley", "Paisley", "town", "Renfrewshire", {
    residential: ["Ralston", "Foxbar", "Glenburn", "Gallowhill", "Elderslie", "Linwood"],
    retail: ["the Paisley Centre", "the Piazza Shopping Centre", "Braehead"],
    business: ["Paisley town centre", "Hillington Park", "the area around Glasgow Airport"],
    industrial: ["Hillington Park", "Westway Park", "the area around Glasgow Airport"],
    roads: ["M8", "A737", "A726", "A761"],
    parking: "Paisley town centre has pedestrian streets around the High Street and abbey, and older tenement streets have little space to stop, while suburbs like Ralston and Elderslie usually have driveways.",
    character: "Paisley is a Renfrewshire town just west of Glasgow, on the M8 next to Glasgow Airport.",
    nearby: [["glasgow", "M8"], ["edinburgh", "M8"]],
    nearbyTowns: { text: "Paisley serves Renfrewshire, from the edge of Glasgow to the Gleniffer Braes.", towns: ["Renfrew", "Johnstone", "Linwood", "Elderslie", "Barrhead", "Erskine"] },
  }),
];

export const LOCAL_PLACES = [
  {
    slug: "stafford", name: "Stafford", kind: "town", region: "Staffordshire", services: B1_SERVICES,
    residential: ["Baswich", "Wildwood", "Rising Brook", "Highfields", "Weeping Cross", "Stone"],
    retail: ["the Guildhall Shopping Centre", "Riverside", "Greengate Street", "Queensville Retail Park"],
    business: ["Stafford town centre", "Beacon Business Park", "the area around Stafford station", "Redhill Business Park"],
    industrial: ["Astonfields", "Redhill Business Park", "Hixon Industrial Estate", "the area around the County Showground"],
    roads: ["M6 junctions 13 and 14", "A34", "A449", "A518"],
    parking: "Much of Stafford town centre around Greengate Street is pedestrianised, so loading is easier from the surrounding streets, while suburbs like Baswich and Wildwood usually have driveways.",
    cleanAir: null,
    character: "Stafford is Staffordshire's county town, sitting on the M6 between Birmingham and Stoke-on-Trent.",
    nearby: [["stoke-on-trent", "A34 or M6"], ["cannock", "A34"], ["wolverhampton", "A449"], ["telford", "A518"], ["lichfield", "A513 and A51"], ["birmingham", "M6"]],
    localFaq: { q: "Can I book a move from Stafford to Stone or the villages nearby?", a: "Yes. Enter the pickup and drop-off anywhere in and around Stafford, including Stone and villages off the A34 and A51, and you'll see your price." },
    driver: { note: "Stafford sits between M6 junctions 13 and 14, with the A34 running north to Stoke and south to Cannock.", faq: { q: "Is Stafford a good base for M6 work?", a: "Stafford has two M6 junctions, so jobs north to Stoke-on-Trent and south to Birmingham are within easy reach. You choose which jobs to bid on or accept." } },
  },
  {
    slug: "stoke-on-trent", name: "Stoke-on-Trent", kind: "city", region: "Staffordshire", services: B1_SERVICES,
    residential: ["Trentham", "Penkhull", "Hartshill", "Meir", "Blurton", "Newcastle-under-Lyme"],
    retail: ["the Potteries Centre in Hanley", "Festival Park", "Trentham Shopping Village", "Hanley's Cultural Quarter"],
    business: ["Hanley city centre", "the Etruria Valley", "the area around Stoke station", "Trentham Lakes"],
    industrial: ["Trentham Lakes", "the Etruria Valley", "Sideway", "Longton"],
    roads: ["A500", "M6 junctions 15 and 16", "A50", "A53"],
    parking: "Stoke is six towns joined by the A500, and terraced streets in places like Burslem and Longton can be narrow, so check where a vehicle can stop.",
    cleanAir: null,
    character: "Stoke-on-Trent grew from six pottery towns, Tunstall, Burslem, Hanley, Stoke, Fenton and Longton, all linked by the A500.",
    nearby: [["stafford", "A34 or M6"], ["derby", "A50"], ["burton-upon-trent", "A50 and A38"], ["birmingham", "M6"]],
    localFaq: { q: "Do you cover all six towns in Stoke-on-Trent?", a: "Yes. Drivers cover Tunstall, Burslem, Hanley, Stoke, Fenton and Longton, plus Newcastle-under-Lyme and the villages around them." },
    driver: null,
  },
  {
    slug: "wolverhampton", name: "Wolverhampton", kind: "city", region: "the West Midlands", services: B1_SERVICES,
    residential: ["Tettenhall", "Penn", "Finchfield", "Wednesfield", "Bilston", "Codsall"],
    retail: ["the Mander Centre", "the Wulfrun Centre", "Bentley Bridge Retail Park", "Wolverhampton Market"],
    business: ["Wolverhampton city centre", "Wolverhampton Science Park", "the Interchange by the station", "Wolverhampton Business Park"],
    industrial: ["i54 South Staffordshire", "Wobaston Road", "Bilston", "Willenhall Road"],
    roads: ["M6", "M54", "A449", "A4123 Birmingham New Road"],
    parking: "The Ring Road loops tightly around the city centre, with pedestrian streets and bus lanes inside it, while Tettenhall and Penn are usually easier for loading.",
    cleanAir: null,
    character: "Wolverhampton sits where the Black Country meets Staffordshire, close to the M6 and the M54.",
    nearby: [["birmingham", "A4123 or M6"], ["walsall", "A454"], ["telford", "M54"], ["cannock", "A460"], ["stafford", "A449"]],
    localFaq: { q: "Do you cover the Black Country towns around Wolverhampton?", a: "Yes. Drivers cover Wolverhampton and nearby Black Country towns like Bilston, Wednesfield and Willenhall, as well as Codsall and Tettenhall." },
    driver: { note: "Wolverhampton jobs run between the Black Country, the M6 and the M54 towards Telford.", faq: { q: "Is there industrial work around i54?", a: "Customers post all kinds of jobs, which can include collections and deliveries around i54 and the industrial estates off the M54. Check new Bid Jobs and Fixed Price Jobs for work that fits your vehicle." } },
  },
  {
    slug: "telford", name: "Telford", kind: "town", region: "Shropshire", services: B1_SERVICES,
    residential: ["Wellington", "Madeley", "Dawley", "Priorslee", "Lawley", "Newport"],
    retail: ["Telford Centre", "Southwater", "Telford Forge Retail Park", "Wellington Market"],
    business: ["Telford town centre", "Hadley Park", "Hortonwood", "Stafford Park"],
    industrial: ["Stafford Park", "Hortonwood", "Halesfield", "Tweedale"],
    roads: ["M54", "A5", "A442 Queensway", "A518"],
    parking: "Telford's main roads are mostly dual carriageways and roundabouts, so access is usually easy, while the older streets of Ironbridge and Madeley are narrow and steep.",
    cleanAir: null,
    character: "Telford is a new town built around the Ironbridge Gorge, with large industrial estates along the M54.",
    nearby: [["wolverhampton", "M54"], ["stafford", "A518"], ["birmingham", "M54 and M6"]],
    localFaq: { q: "Can I book a delivery to or from Ironbridge?", a: "Yes. Add access notes for steep or narrow streets in Ironbridge and Coalbrookdale so drivers can bring a suitable vehicle." },
    driver: { note: "Telford work runs between its business parks and along the M54 to Wolverhampton and the M6.", faq: { q: "Are there jobs around Telford's industrial estates?", a: "Customers post all kinds of jobs, which can include work around Stafford Park, Halesfield and Hortonwood. Read the job details and access notes before you bid." } },
  },
  {
    slug: "cannock", name: "Cannock", kind: "town", region: "Staffordshire", services: B1_SERVICES,
    residential: ["Hednesford", "Heath Hayes", "Norton Canes", "Chadsmoor", "Huntington", "Pye Green"],
    retail: ["McArthurGlen Designer Outlet West Midlands", "Cannock town centre", "Orbital Retail Park", "Hednesford town centre"],
    business: ["Cannock town centre", "Kingswood Lakeside", "Watling Street Business Park", "Hednesford"],
    industrial: ["Kingswood Lakeside", "Bridgtown", "Norton Canes", "Watling Street Business Park"],
    roads: ["M6 Toll", "A5 Watling Street", "A460", "A34"],
    parking: "Cannock town centre has pedestrian areas and short-stay parking, while estates in Hednesford and Heath Hayes usually have room to load.",
    cleanAir: null,
    character: "Cannock sits on the A5 beside Cannock Chase, with the M6 Toll and the M6 close by.",
    nearby: [["stafford", "A34"], ["wolverhampton", "A460"], ["walsall", "A34"], ["lichfield", "A5190 or A5"], ["birmingham", "M6 Toll and M6"]],
    localFaq: { q: "Can I book a collection from the designer outlet near Cannock?", a: "Yes. Add the store name and any collection reference to your job, and a driver can collect and deliver to your home." },
    driver: { note: "Cannock is close to the M6 Toll, the A5 and the M6, with distribution sites around Kingswood Lakeside.", faq: { q: "Do I have to use the M6 Toll?", a: "No. You choose your route. If a job uses the M6 Toll, include the cost in your price." } },
  },
  {
    slug: "walsall", name: "Walsall", kind: "town", region: "the West Midlands", services: B1_SERVICES,
    residential: ["Aldridge", "Streetly", "Bloxwich", "Pelsall", "Willenhall", "Brownhills"],
    retail: ["the Saddlers Centre", "Crown Wharf Retail Park", "Walsall Market", "Park Street"],
    business: ["Walsall town centre", "Walsall Waterfront", "Aldridge", "Darlaston"],
    industrial: ["Darlaston", "Aldridge", "Willenhall", "Bloxwich"],
    roads: ["M6 junctions 9 and 10", "A34", "A454 Black Country Route", "A4148 Ring Road"],
    parking: "The town centre is ringed by the A4148, with pedestrian streets around Park Street, while Aldridge and Streetly are usually easier for loading.",
    cleanAir: null,
    character: "Walsall is a Black Country town just off M6 junctions 9 and 10, with a strong manufacturing history.",
    nearby: [["birmingham", "A34 or M6"], ["wolverhampton", "A454"], ["cannock", "A34"], ["lichfield", "A461"]],
    localFaq: { q: "Do you cover Aldridge, Bloxwich and Brownhills?", a: "Yes. Drivers cover all of Walsall, including Aldridge, Bloxwich, Brownhills, Pelsall and Willenhall." },
    driver: { note: "Walsall sits on the M6 between junctions 9 and 10, with Birmingham and Wolverhampton a short drive away.", faq: { q: "Can I take Birmingham jobs from Walsall?", a: "Yes. The A34 and the M6 link Walsall to Birmingham, and you choose which jobs to bid on or accept." } },
  },
  {
    slug: "coventry", name: "Coventry", kind: "city", region: "the West Midlands", services: B1_SERVICES,
    residential: ["Earlsdon", "Tile Hill", "Allesley", "Styvechale", "Wyken", "Kenilworth"],
    retail: ["West Orchards", "the Lower Precinct", "Coventry Market", "Gallagher Retail Park"],
    business: ["Coventry city centre", "Friargate", "Westwood Business Park", "the University of Warwick Science Park"],
    industrial: ["Ansty Park", "Ryton", "Whitley", "Prologis Park"],
    roads: ["A45", "A46", "M6", "M69"],
    parking: "Coventry's inner Ring Road has closely spaced junctions and much of the centre is pedestrianised, so plan where the driver can stop.",
    cleanAir: null,
    character: "Coventry is a West Midlands city ringed by the A45 and A46, with the M6 and M69 to the north.",
    nearby: [["birmingham", "A45 or M6"], ["lichfield", "M6 and A38"], ["walsall", "M6"], ["derby", "M69 and M1"]],
    localFaq: { q: "Do you cover Kenilworth and the area around the University of Warwick?", a: "Yes. Drivers cover all of Coventry plus nearby places like Kenilworth, the University of Warwick and the villages off the A45 and A46." },
    driver: null,
  },
  {
    slug: "derby", name: "Derby", kind: "city", region: "Derbyshire", services: B1_SERVICES,
    residential: ["Allestree", "Littleover", "Mickleover", "Darley Abbey", "Chaddesden", "Spondon"],
    retail: ["Derbion", "Kingsway Retail Park", "Pride Park", "the Cathedral Quarter"],
    business: ["Pride Park", "the Cathedral Quarter", "Derby city centre", "Infinity Park"],
    industrial: ["Sinfin", "Raynesway", "Infinity Park", "Ascot Drive"],
    roads: ["A38", "A52", "A50", "M1 junctions 24 and 25"],
    parking: "Derby's inner ring road and busy A38 junctions can slow city-centre jobs, while suburbs like Allestree and Littleover are usually easier to park in.",
    cleanAir: null,
    character: "Derby is an East Midlands city with a long engineering history, close to the A38, A50 and M1.",
    nearby: [["burton-upon-trent", "A38"], ["stoke-on-trent", "A50"], ["lichfield", "A38"], ["birmingham", "A38"]],
    localFaq: { q: "Do you cover Pride Park and the villages around Derby?", a: "Yes. Drivers cover all of Derby, including Pride Park and Derby city centre, and villages like Duffield and Borrowash." },
    driver: { note: "Derby jobs run along the A38, A50 and A52, with the M1 a few miles east.", faq: { q: "Can I take jobs between Derby and Nottingham?", a: "Yes. The A52 links Derby and Nottingham, and you choose which jobs to bid on or accept." } },
  },
  {
    slug: "lichfield", name: "Lichfield", kind: "city", region: "Staffordshire", services: B1_SERVICES,
    residential: ["Boley Park", "Darwin Park", "Curborough", "Streethay", "Whittington", "Shenstone"],
    retail: ["the Three Spires Shopping Centre", "the Market Square", "Bore Street", "Tamworth Street"],
    business: ["Lichfield city centre", "the area around Lichfield Trent Valley station", "Burntwood Business Park", "Fradley Park"],
    industrial: ["Fradley Park", "Burntwood Business Park", "Britannia Way", "Cappers Lane"],
    roads: ["A38", "A5", "A51", "M6 Toll"],
    parking: "Lichfield's centre has narrow historic streets near the cathedral and pedestrian areas around the Market Square, so plan where the driver can stop.",
    cleanAir: null,
    character: "Lichfield is a small cathedral city in Staffordshire, on the A38 between Birmingham and Burton upon Trent.",
    nearby: [["birmingham", "A38"], ["burton-upon-trent", "A38"], ["cannock", "A5190 or A5"], ["walsall", "A461"], ["stafford", "A51 and A513"], ["derby", "A38"]],
    localFaq: { q: "Do you cover Burntwood and Fradley?", a: "Yes. Drivers cover Lichfield city and nearby places like Burntwood, Fradley, Shenstone and Whittington." },
    driver: { note: "Lichfield sits on the A38 and close to the M6 Toll, with distribution sites around Fradley Park.", faq: { q: "Is there warehouse work around Fradley Park?", a: "Customers post pallet and freight jobs too, which can include sites around Fradley Park. Check new Bid Jobs and Fixed Price Jobs for work that fits your vehicle." } },
  },
  {
    slug: "burton-upon-trent", name: "Burton upon Trent", kind: "town", region: "Staffordshire", services: B1_SERVICES,
    residential: ["Stapenhill", "Winshill", "Branston", "Horninglow", "Stretton", "Tutbury"],
    retail: ["the Octagon Centre", "Coopers Square", "Burton Market Hall", "Station Street"],
    business: ["Burton town centre", "Centrum 100", "the area around Burton station", "Branston"],
    industrial: ["Centrum 100", "Branston", "Dove Valley Park", "Hawkins Lane"],
    roads: ["A38", "A50", "A511", "A5121"],
    parking: "Burton town centre has pedestrian streets and loading limits, while residential areas like Stapenhill and Winshill sit across the River Trent.",
    cleanAir: null,
    character: "Burton upon Trent is a brewing town on the River Trent, with the A38 and A50 close by.",
    nearby: [["derby", "A38"], ["lichfield", "A38"], ["stoke-on-trent", "A50"], ["birmingham", "A38"]],
    localFaq: { q: "Do you cover the villages around Burton?", a: "Yes. Drivers cover Burton upon Trent and nearby places like Tutbury, Branston, Stretton and Swadlincote." },
    driver: { note: "Burton jobs run along the A38 to Derby and Lichfield, and the A50 towards Stoke-on-Trent.", faq: { q: "Are there jobs around Centrum 100 and Dove Valley Park?", a: "Customers post all kinds of jobs, which can include distribution sites around Centrum 100 and Dove Valley Park. Read the job details before you bid." } },
  },
  // Batch 3: remaining big UK cities
  {
    slug: "leicester", name: "Leicester", kind: "city", region: "Leicestershire", services: B3_SERVICES,
    residential: ["Clarendon Park", "Knighton", "Evington", "Oadby", "Wigston", "Birstall"],
    retail: ["Highcross", "the Haymarket Shopping Centre", "Fosse Park", "St Martins"],
    business: ["Leicester city centre", "Grove Park", "Meridian Business Park", "Space Park Leicester"],
    industrial: ["Beaumont Leys", "Thurmaston", "Braunstone Frith", "Troon Way"],
    roads: ["M1 junctions 21 and 21a", "M69", "A6", "A46"],
    parking: "Leicester's Central Ring Road has bus lanes and busy junctions, and terraced streets in areas like Clarendon Park and Highfields can be narrow.",
    cleanAir: null,
    character: "Leicester is an East Midlands city on the M1 and M69, with Fosse Park and big business parks around junction 21.",
    nearby: [["nottingham", "A46 or M1"], ["coventry", "M69"], ["milton-keynes", "M1"], ["birmingham", "M69 and M6"]],
    localFaq: { q: "Do you cover Oadby, Wigston and Birstall?", a: "Yes. Drivers cover all of Leicester and nearby places like Oadby, Wigston, Birstall, Glenfield and Thurmaston." },
    driver: null,
  },
  {
    slug: "bradford", name: "Bradford", kind: "city", region: "West Yorkshire", services: B3_SERVICES,
    residential: ["Shipley", "Saltaire", "Heaton", "Thornton", "Idle", "Bingley"],
    retail: ["the Broadway shopping centre", "the Kirkgate Centre", "Forster Square Retail Park", "Bradford city centre"],
    business: ["Bradford city centre", "Little Germany", "Forster Square", "Euroway"],
    industrial: ["Euroway Trading Estate", "Low Moor", "Bowling Back Lane", "Dudley Hill"],
    roads: ["M606", "M62", "A650", "A6177 Outer Ring Road"],
    parking: "Bradford is built on steep hills, and terraced streets in areas like Heaton and Thornton can be narrow, so check where a vehicle can stop.",
    cleanAir: { text: "Bradford has a Clean Air Zone inside the Outer Ring Road and along parts of the Aire Valley. Check whether your vehicle is affected.", url: GOV_CAZ, label: "GOV.UK Clean Air Zone checker" },
    character: "Bradford is a West Yorkshire city linked to the M62 by the M606, with Saltaire and the Aire Valley to the north.",
    nearby: [["leeds", "A647 or A650"], ["manchester", "M62"], ["hull", "M62 and A63"], ["sheffield", "M62 and M1"]],
    localFaq: { q: "Do you cover Shipley, Saltaire and Bingley?", a: "Yes. Drivers cover all of Bradford, including Shipley, Saltaire, Bingley and Keighley." },
    driver: null,
  },
  {
    slug: "hull", name: "Hull", kind: "city", region: "East Yorkshire", services: B3_SERVICES,
    residential: ["Cottingham", "Hessle", "Anlaby", "Sutton-on-Hull", "Kirk Ella", "Willerby"],
    retail: ["Princes Quay", "St Stephen's", "Kingswood Retail Park", "Hull city centre"],
    business: ["Hull city centre", "the Fruit Market", "Hull Marina", "Hesslewood"],
    industrial: ["the Port of Hull", "Saltend", "Sutton Fields", "Hedon Road"],
    roads: ["A63", "M62", "A1033", "A15 Humber Bridge"],
    parking: "Hull's Old Town has narrow cobbled streets, and the A63 through the city centre can be busy, so plan timings and where to stop.",
    cleanAir: null,
    character: "Hull sits on the Humber Estuary at the end of the M62 and A63, with a busy port to the east of the city.",
    nearby: [["leeds", "A63 and M62"], ["bradford", "A63 and M62"], ["sheffield", "M62 and M18"]],
    localFaq: { q: "Can I book a move across the Humber Bridge?", a: "Yes. Enter your pickup and drop-off and you'll see your price, including jobs to and from North Lincolnshire." },
    driver: { note: "Hull jobs run along the A63 and M62, with port and industrial work around the docks and Saltend.", faq: { q: "Are there jobs around the Port of Hull?", a: "Customers post all kinds of jobs, which can include collections and deliveries around the port and Saltend. Read the job details and access notes before you bid." } },
  },
  {
    slug: "edinburgh", name: "Edinburgh", kind: "city", region: "Lothian", services: B3_SERVICES,
    residential: ["Leith", "Morningside", "Portobello", "Corstorphine", "Stockbridge", "Musselburgh"],
    retail: ["St James Quarter", "Princes Street", "Ocean Terminal", "Fort Kinnaird"],
    business: ["Edinburgh city centre", "Edinburgh Park", "the Exchange district", "Leith"],
    industrial: ["Sighthill", "Newbridge", "Granton", "Straiton"],
    roads: ["A720 City Bypass", "M8", "M9", "A1"],
    parking: "Edinburgh's Old Town has steep, cobbled streets and much of the city has controlled parking, so plan where the driver can stop.",
    cleanAir: { text: "Edinburgh has a Low Emission Zone in the city centre. Check whether your vehicle is affected.", url: "https://www.lowemissionzones.scot/", label: "Low Emission Zones Scotland" },
    character: "Edinburgh is Scotland's capital, ringed by the A720 City Bypass, with Leith and the Firth of Forth to the north.",
    nearby: [["glasgow", "M8"], ["newcastle", "A1"], ["aberdeen", "M90 and A90"]],
    localFaq: { q: "Do you cover Leith, Musselburgh and the Lothians?", a: "Yes. Drivers cover all of Edinburgh, plus Leith, Musselburgh, Dalkeith, Livingston and nearby towns." },
    driver: null,
  },
  {
    slug: "cardiff", name: "Cardiff", kind: "city", region: "South Wales", services: B3_SERVICES,
    residential: ["Canton", "Roath", "Pontcanna", "Llandaff", "Whitchurch", "Penarth"],
    retail: ["St David's", "Queen Street", "Mermaid Quay", "Cardiff Gate Retail Park"],
    business: ["Cardiff city centre", "Cardiff Bay", "Central Square", "Cardiff Gate Business Park"],
    industrial: ["Wentloog", "Ocean Park", "Tremorfa", "Penarth Road"],
    roads: ["M4", "A48(M)", "A470", "A4232"],
    parking: "Much of Cardiff city centre around Queen Street is pedestrianised and has bus lanes, while suburbs like Whitchurch and Llandaff are usually easier for loading.",
    cleanAir: null,
    character: "Cardiff is the capital of Wales, between the M4 to the north and Cardiff Bay to the south.",
    nearby: [["swansea", "M4"], ["bristol", "M4"], ["plymouth", "M4 and M5"]],
    localFaq: { q: "Do you cover Penarth, Barry and the Valleys?", a: "Yes. Drivers cover all of Cardiff and nearby places like Penarth, Barry, Caerphilly and Pontypridd." },
    driver: null,
  },
  {
    slug: "southampton", name: "Southampton", kind: "city", region: "Hampshire", services: B3_SERVICES,
    residential: ["Shirley", "Bitterne", "Portswood", "Woolston", "Hedge End", "Eastleigh"],
    retail: ["WestQuay", "the Bargate", "Hedge End Retail Park", "Shirley High Street"],
    business: ["Southampton city centre", "Ocean Village", "Chilworth Science Park", "the Western Docks"],
    industrial: ["the Western Docks", "Nursling", "Millbrook", "Hedge End"],
    roads: ["M27", "M3", "M271", "A33"],
    parking: "Traffic around the docks can be heavy on cruise days, and the Itchen Bridge is tolled, so plan the route and timings.",
    cleanAir: null,
    character: "Southampton is a port city on the M27 and M3, home to busy cruise and container docks.",
    nearby: [["portsmouth", "M27"], ["oxford", "A34"], ["reading", "M3 and A33"], ["brighton", "M27 and A27"]],
    localFaq: { q: "Can you collect from or deliver to the docks?", a: "Yes. Add the terminal or gate, any booking reference and access times so the driver knows where to go." },
    driver: null,
  },
  {
    slug: "portsmouth", name: "Portsmouth", kind: "city", region: "Hampshire", services: B3_SERVICES,
    residential: ["Southsea", "Fratton", "North End", "Cosham", "Drayton", "Havant"],
    retail: ["Gunwharf Quays", "the Cascades Shopping Centre", "Commercial Road", "Southsea's Palmerston Road"],
    business: ["Portsmouth city centre", "Lakeside North Harbour", "Gunwharf Quays", "the Hard"],
    industrial: ["Portsmouth International Port", "Dunsbury Park", "Railway Triangle", "Fitzherbert Road"],
    roads: ["M27", "M275", "A3(M)", "A27"],
    parking: "Portsea Island has dense terraced streets with tight parking, and most traffic comes on and off the island via the M275, A3 and A2030.",
    cleanAir: { text: "Portsmouth has a Clean Air Zone in the south-west of Portsea Island. Check whether your vehicle is affected.", url: GOV_CAZ, label: "GOV.UK Clean Air Zone checker" },
    character: "Portsmouth is an island city on the south coast, with a naval base and ferry port and the M275 linking it to the M27.",
    nearby: [["southampton", "M27"], ["brighton", "A27"], ["london", "A3(M) and A3"]],
    localFaq: { q: "Can you collect from the ferry port?", a: "Yes. Add the terminal, any booking reference and arrival times so the driver knows where to meet you." },
    driver: { note: "Portsmouth jobs run off the M275 and A27, with the M27 linking to Southampton.", faq: { q: "Is getting on and off Portsea Island slow?", a: "The M275, A3 and A2030 are the main routes on and off the island and can be busy at peak times. Plan your timings and price accordingly." } },
  },
  {
    slug: "reading", name: "Reading", kind: "town", region: "Berkshire", services: B3_SERVICES,
    residential: ["Caversham", "Tilehurst", "Earley", "Woodley", "Lower Earley", "Whitley"],
    retail: ["The Oracle", "Broad Street Mall", "Broad Street", "Reading Gate Retail Park"],
    business: ["Reading town centre", "Green Park", "Thames Valley Park", "Arlington Business Park"],
    industrial: ["Portman Road", "Richfield Avenue", "Theale", "Worton Grange"],
    roads: ["M4 junctions 10 to 12", "A33", "A329(M)", "A4"],
    parking: "Reading's inner distribution road has bus lanes and busy junctions, and the Thames bridges to Caversham can be slow at peak times.",
    cleanAir: null,
    character: "Reading is a large Berkshire town on the M4 and the River Thames, with business parks at Green Park and Thames Valley Park.",
    nearby: [["london", "M4"], ["oxford", "A4074"], ["southampton", "A33 and M3"]],
    localFaq: { q: "Do you cover Wokingham, Bracknell and Newbury?", a: "Yes. Drivers cover all of Reading and nearby places like Wokingham, Bracknell, Theale and Newbury." },
    driver: null,
  },
  {
    slug: "oxford", name: "Oxford", kind: "city", region: "Oxfordshire", services: B3_SERVICES,
    residential: ["Headington", "Summertown", "Cowley", "Jericho", "Botley", "Kidlington"],
    retail: ["Westgate", "Cornmarket Street", "Templars Square", "Botley Road"],
    business: ["Oxford city centre", "Oxford Business Park", "the Oxford Science Park", "Begbroke Science Park"],
    industrial: ["Cowley", "Osney Mead", "Kidlington", "Horspath"],
    roads: ["A34", "A40", "Oxford Ring Road", "M40 junctions 8 and 9"],
    parking: "Oxford city centre has narrow streets, bus-only routes and limited loading, while suburbs like Headington and Summertown are usually easier.",
    cleanAir: { text: "Oxford has a Zero Emission Zone in part of the city centre, where most petrol and diesel vehicles pay a daily charge. Check whether your vehicle is affected.", url: "https://www.oxfordshire.gov.uk/transport-and-travel/oxford-zero-emission-zone-zez", label: "Oxfordshire County Council ZEZ" },
    character: "Oxford is a university city ringed by the A34, A40 and ring road, close to the M40.",
    nearby: [["reading", "A4074"], ["milton-keynes", "A41 and A421"], ["southampton", "A34"], ["london", "M40"], ["birmingham", "M40"]],
    localFaq: { q: "Can you collect from a college or student house?", a: "Yes. Add the college or street, any porters' lodge details and loading times so the driver knows where to go." },
    driver: { note: "Oxford jobs run around the ring road, with the A34 and M40 for longer runs.", faq: { q: "Can I drive into Oxford city centre?", a: "Parts of the centre have restrictions, including a Zero Emission Zone and bus-only routes. Check the route before you accept a job." } },
  },
  {
    slug: "plymouth", name: "Plymouth", kind: "city", region: "Devon", services: B3_SERVICES,
    residential: ["Plympton", "Plymstock", "Mutley", "Peverell", "Mannamead", "Stoke"],
    retail: ["Drake Circus", "Armada Way", "Marsh Mills", "the Barbican"],
    business: ["Plymouth city centre", "the Barbican", "Derriford", "Plymouth Science Park"],
    industrial: ["Estover", "Belliver", "Langage Business Park", "Marsh Mills"],
    roads: ["A38 Devon Expressway", "A386", "A374", "A379"],
    parking: "The Barbican has narrow cobbled streets and Plymouth is hilly, so add access notes for steep driveways and tight streets.",
    cleanAir: null,
    character: "Plymouth is a Devon port city on the A38, with the Tamar Bridge into Cornwall to the west.",
    nearby: [["bristol", "A38 and M5"], ["swansea", "M5 and M4"], ["cardiff", "M5 and M4"]],
    localFaq: { q: "Do you cover Cornwall from Plymouth?", a: "Yes. Enter a pickup or drop-off in Cornwall and you'll see your price. Jobs often cross the Tamar Bridge on the A38." },
    driver: { note: "Plymouth jobs run along the A38 Devon Expressway, with the Tamar Bridge into Cornwall.", faq: { q: "Do I pay the Tamar Bridge toll?", a: "The Tamar Bridge toll is charged travelling east from Cornwall into Devon. If a job uses it, include the cost in your price." } },
  },
  {
    slug: "swansea", name: "Swansea", kind: "city", region: "South Wales", services: B3_SERVICES,
    residential: ["Sketty", "Mumbles", "Uplands", "Morriston", "Gorseinon", "Killay"],
    retail: ["the Quadrant Centre", "Swansea Market", "Parc Fforestfach", "Swansea Enterprise Park"],
    business: ["Swansea city centre", "SA1 Swansea Waterfront", "Swansea Enterprise Park", "Swansea Vale"],
    industrial: ["Swansea Enterprise Park", "Swansea West Industrial Estate", "Swansea Vale", "the Port of Swansea"],
    roads: ["M4 junctions 42 to 47", "A483", "A4067", "A48"],
    parking: "Areas like Uplands and Townhill have steep, narrow streets, and Mumbles Road can be busy in summer, so plan where the driver can stop.",
    cleanAir: null,
    character: "Swansea is a coastal city on Swansea Bay in South Wales, at the western end of the M4.",
    nearby: [["cardiff", "M4"], ["bristol", "M4"], ["plymouth", "M4 and M5"]],
    localFaq: { q: "Do you cover Gower, Neath and Llanelli?", a: "Yes. Drivers cover all of Swansea plus nearby places like Gower, Neath, Port Talbot and Llanelli." },
    driver: { note: "Swansea jobs run along the M4 between junctions 42 and 47, with Cardiff further east.", faq: { q: "Can I take jobs between Swansea and Cardiff?", a: "Yes. The M4 links Swansea and Cardiff, and you choose which jobs to bid on or accept." } },
  },
  {
    slug: "milton-keynes", name: "Milton Keynes", kind: "city", region: "Buckinghamshire", services: B3_SERVICES,
    residential: ["Bletchley", "Wolverton", "Newport Pagnell", "Stony Stratford", "Shenley", "Olney"],
    retail: ["centre:mk", "Midsummer Place", "the Kingston Centre", "Xscape"],
    business: ["Central Milton Keynes", "Kents Hill", "Knowlhill", "Bletchley"],
    industrial: ["Magna Park", "Kiln Farm", "Tongwell", "Brinklow"],
    roads: ["M1 junctions 13 and 14", "A5", "A421", "the grid roads"],
    parking: "Milton Keynes is built on a grid of fast roads and roundabouts, so access is usually easy, but some estates have parking courts and footpaths between homes.",
    cleanAir: null,
    character: "Milton Keynes is a planned city built on a grid of roads, on the M1 between London and Birmingham.",
    nearby: [["london", "M1"], ["leicester", "M1"], ["oxford", "A421 and A41"], ["birmingham", "M1 and M6"]],
    localFaq: { q: "Do you cover Bletchley, Newport Pagnell and Olney?", a: "Yes. Drivers cover all of Milton Keynes and nearby places like Bletchley, Newport Pagnell, Olney and Leighton Buzzard." },
    driver: { note: "Milton Keynes sits on the M1 at junctions 13 and 14, with warehouses at Magna Park and around the city.", faq: { q: "Is there warehouse work in Milton Keynes?", a: "Customers post pallet and freight jobs too, which can include warehouses around Magna Park. Check new Bid Jobs and Fixed Price Jobs for work that fits your vehicle." } },
  },
  {
    slug: "brighton", name: "Brighton", kind: "city", region: "East Sussex", services: B3_SERVICES,
    residential: ["Hove", "Kemptown", "Preston Park", "Hanover", "Patcham", "Rottingdean"],
    retail: ["Churchill Square", "North Laine", "The Lanes", "Brighton Marina"],
    business: ["Brighton city centre", "the New England Quarter", "Hollingbury", "Brighton Marina"],
    industrial: ["Hollingbury", "Moulsecoomb", "Shoreham Port", "Portslade"],
    roads: ["A23", "M23", "A27", "A259"],
    parking: "Most of Brighton and Hove has controlled parking, and streets in Hanover and the Lanes are narrow and steep, so plan where the driver can stop.",
    cleanAir: null,
    character: "Brighton is a seaside city on the south coast, linked to London by the A23 and M23, with the A27 along the South Downs.",
    nearby: [["london", "A23 and M23"], ["southampton", "A27 and M27"], ["portsmouth", "A27"]],
    localFaq: { q: "Do you cover Hove, Shoreham and Lewes?", a: "Yes. Drivers cover all of Brighton and Hove and nearby places like Shoreham-by-Sea, Lewes and Worthing." },
    driver: null,
  },
  {
    slug: "aberdeen", name: "Aberdeen", kind: "city", region: "Aberdeenshire", services: B3_SERVICES,
    residential: ["Bridge of Don", "Cults", "Rosemount", "Torry", "Dyce", "Westhill"],
    retail: ["Union Square", "the Bon Accord Centre", "Union Street", "Beach Boulevard"],
    business: ["Aberdeen city centre", "Prime Four", "the harbour", "Dyce"],
    industrial: ["Altens", "Tullos", "Dyce", "Bridge of Don"],
    roads: ["A90", "A96", "AWPR", "A93"],
    parking: "Aberdeen city centre has bus gates and restricted streets around Union Street, while suburbs like Cults and Westhill are usually easier for loading.",
    cleanAir: { text: "Aberdeen has a Low Emission Zone in the city centre. Check whether your vehicle is affected.", url: "https://www.lowemissionzones.scot/", label: "Low Emission Zones Scotland" },
    character: "Aberdeen is a North Sea port city in the north-east of Scotland, with the Aberdeen Western Peripheral Route to the west.",
    nearby: [["edinburgh", "A90 and M90"], ["glasgow", "A90, A9 and M80"]],
    localFaq: { q: "Do you cover Westhill, Dyce and Aberdeenshire towns?", a: "Yes. Drivers cover all of Aberdeen and nearby places like Westhill, Dyce, Portlethen and Inverurie." },
    driver: { note: "Aberdeen jobs run along the AWPR, A90 and A96, with industrial work around Altens, Tullos and Dyce.", faq: { q: "Do I need to know about the Low Emission Zone?", a: "Aberdeen has a Low Emission Zone in the city centre. Check your vehicle meets the standards before taking jobs inside it." } },
  },
  // SEO Phase 4
  ...P4_NORTH_WEST,
  ...P4_YORKSHIRE_NE,
  ...P4_EAST,
  ...P4_SOUTH,
  ...P4_NATIONS,
  // SEO Expansion Batch 1
  ...P4_EXPANSION_1,
  // SEO Expansion Batch 2
  ...P4_EXPANSION_2,
];

// SEO Expansion Batch 1: pallet pages for these logistics towns (appended at the end of each services list).
const PALLET_PLACES = ["burton-upon-trent", "warrington", "doncaster", "reading", "gloucester", "wakefield", "peterborough", "northampton", "coventry", "leicester", "stoke-on-trent", "wolverhampton", "telford", "milton-keynes", "swindon"];
LOCAL_PLACES.forEach((p) => {
  if (PALLET_PLACES.includes(p.slug)) p.services = [...p.services, "pallet-delivery"];
});

export const LOCAL_PLACE_BY_SLUG = Object.fromEntries(LOCAL_PLACES.map((p) => [p.slug, p]));

const PLACE_LEADS = {
  "man-and-van": { facet: "residential", lead: (c, a) => `Our ${c.name} man and van drivers work in flats and houses across ${list(a)}, as well as the ${c.kind} centre. Small moves, single items and tip runs can all be booked.` },
  "house-removals": { facet: "residential", lead: (c, a) => `Moving home in ${c.name}? Drivers cover areas like ${list(a)}, with vans and lorries for everything from studio flats to family homes.` },
  "furniture-delivery": { facet: "retail", lead: (c, a) => `Bought a sofa or wardrobe at ${list(a)}? Book a driver to collect it from the store or a seller and deliver it to homes in and around ${c.name}.` },
  "same-day-courier": { facet: "business", lead: (c, a) => `Same-day courier jobs in ${c.name} often start around ${list(a)}. Book ASAP for an urgent run or schedule it for later today.` },
  "car-transport": { facet: "roads", lead: (c, a) => `Car transport in ${c.name} covers private sales, dealer moves and non-runners, with transporters using routes like the ${list(a)}.` },
  "vehicle-recovery": { facet: "roads", lead: (c, a) => `Breakdowns around ${c.name} often happen on busy roads like the ${list(a)}. Book 24/7 and ASAP Recovery jobs go to recovery drivers available around the clock nearby.` },
  "marketplace-collection": { facet: "retail", lead: (c, a) => `Found something on a marketplace in ${c.name}? Drivers can collect from sellers across the ${c.kind} and nearby, from shopping areas like ${list(a)} to private homes.` },
  "non-runner-car-transport": { facet: "roads", lead: (c, a) => `Got a car in ${c.name} that won't start or drive? Drivers with recovery vehicles and winches collect from driveways, garages and car parks, using routes like the ${list(a)}.` },
  "van-transport": { facet: "roads", lead: (c, a) => `Need a van moved in or out of ${c.name}? Drivers collect vans from dealers, auctions, businesses and homes, using routes like the ${list(a)}.` },
  "parcel-delivery": { facet: "business", lead: (c, a) => `Send parcels and boxes across ${c.name}, from offices around ${list(a)} to homes nearby, booked ASAP or scheduled.` },
  "pallet-delivery": { facet: "industrial", lead: (c, a) => `Pallet jobs in ${c.name} often run to and from areas like ${list(a)}, using tail-lift vans and lorries.` },
};

const placeOrCity = (slug) => LOCAL_PLACE_BY_SLUG[slug] || LOCAL_CITY_BY_SLUG[slug];

export function placeNearby(c) {
  if (!c.nearby) return cityRoutes(c);
  return c.nearby.map(([slug, roads]) => ({ to: placeOrCity(slug), roads }));
}

export function placeServices(c) {
  if (!c.services) return [...SERVICE_PAGES, ...LOCAL_EXTRA_SERVICES.map((s) => ALL_SERVICE_BY_SLUG[s])];
  return c.services.map((s) => ALL_SERVICE_BY_SLUG[s]);
}

export const PLACE_SERVICE_PAIRS = [
  ...LOCAL_PLACES.flatMap((c) => placeServices(c).map((s) => [s, c])),
  ...LOCAL_EXTRA_SERVICES.flatMap((slug) => LOCAL_CITIES.map((c) => [ALL_SERVICE_BY_SLUG[slug], c])),
];

// Large item courier and single item delivery pages for the 10 main cities (additive, 31 Dec 2026).
Object.assign(PLACE_LEADS, {
  "large-item-courier": { facet: "retail", lead: (c, a) => `Need a large or bulky item moved in ${c.name}? Drivers with vans collect from shops and retail parks around ${list(a)}, from online and marketplace sellers and from homes, and deliver across ${c.name} and beyond.` },
  "single-item-delivery": { facet: "residential", lead: (c, a) => `Moving just one item in ${c.name}? Drivers collect single items from homes in areas like ${list(a)}, as well as from shops and sellers, and deliver them across ${c.name} and the rest of the UK.` },
});
PLACE_SERVICE_PAIRS.push(
  ...["large-item-courier", "single-item-delivery"].flatMap((slug) => LOCAL_CITIES.map((c) => [ALL_SERVICE_BY_SLUG[slug], c])),
);
export function placeService(service, c) {
  const svcIdx = ALL_SERVICE_PAGES.findIndex((s) => s.slug === service.slug);
  const cfg = PLACE_LEADS[service.slug];
  const pool = cfg.facet === "roads" ? c.residential : c[cfg.facet];
  const areas = pool.map((_, i) => pool[(i + svcIdx) % pool.length]);
  const near = placeNearby(c);
  const routes = near.length <= 3 ? near : [0, 1, 2].map((i) => near[(svcIdx + i) % near.length]);
  const lead = cfg.lead(c, (cfg.facet === "roads" ? c.roads : areas).slice(0, 4));
  const access = [c.parking, ...(cfg.facet === "roads" ? [] : [`Main roads for ${service.name.toLowerCase()} jobs include the ${list(c.roads.slice(0, 3))}.`])];
  const pick = [svcIdx % 5, (svcIdx + 2) % 5].map((i) => service.faqs[i]);
  const faqs = [
    { q: `Which parts of ${c.name} do you cover for ${service.name.toLowerCase()}?`, a: `Anywhere in ${c.name} and across ${c.region}, including ${list(areas.slice(0, 3))}. Enter your pickup and drop-off to see your price.` },
    { q: `Is there anything to know about access in ${c.name}?`, a: `${c.parking}${c.cleanAir ? ` ${c.cleanAir.text}` : ""} Add access notes to your job so drivers can come prepared.` },
    { q: `Can I book ${service.name.toLowerCase()} from ${c.name} to ${routes[0].to.name}?`, a: `Yes. ${c.name} to ${routes[0].to.name} jobs usually use the ${routes[0].roads}. Book ASAP or schedule it as a Bid Job or Fixed Price Job.` },
    ...pick,
  ];
  return { areas, routes, lead, access, faqs };
}

export function placeServiceSeo(service, c) {
  const { areas } = placeService(service, c);
  return {
    path: `/services/${service.slug}/${c.slug}`,
    title: localTitleFor(service, c, fit(60, `${service.name} in ${c.name} – Book 24/7 | CargoOne`, `${service.name} in ${c.name} | CargoOne`, `${service.name} in ${c.name}`)),
    h1: `${service.name} in ${c.name} – book 24/7`,
    description: localDescFor(service, c, areas, fit(155, `${service.name} in ${c.name}, including ${list(areas.slice(0, 2))}. Get a quote, book a document-checked driver and track it live.`, `${service.name} in ${c.name}, including ${areas[0]}. Get a quote, book a document-checked driver and track it live.`, `${service.name} in ${c.name}. Get a quote, book a document-checked driver and track it live.`)),
  };
}

export function placeHubSeo(c) {
  const seo = cityHubSeo(c);
  return { ...seo, title: fit(60, seo.title, `Couriers & Man and Van in ${c.name} | CargoOne`, `Couriers in ${c.name} | CargoOne`), description: fit(155, seo.description, `Couriers, man and van, removals and recovery in ${c.name}. Get a quote, book 24/7 and track your driver live.`) };
}

export function placeHubFaqs(c) {
  const r = placeNearby(c);
  return [
    { q: `Which areas of ${c.name} do you cover?`, a: `All of ${c.name} and the surrounding area, from homes in ${list(c.residential.slice(0, 3))} to business and industrial areas like ${list([c.business[1], c.industrial[0]])}.` },
    { q: `Can I book a courier in ${c.name} right now?`, a: "Yes. You can book 24/7. ASAP Transport and ASAP Recovery jobs go to drivers available around the clock near the pickup, and you can follow your driver live once one accepts." },
    { q: `What should I know about parking and access in ${c.name}?`, a: `${c.parking}${c.cleanAir ? ` ${c.cleanAir.text}` : ""}` },
    { q: `Do you do longer journeys from ${c.name}?`, a: `Yes. Popular runs include ${list(r.slice(0, 3).map((x) => `${x.to.name} via the ${x.roads}`))}.` },
    c.localFaq,
    { q: `Which booking types can I use in ${c.name}?`, a: "ASAP Transport, ASAP Recovery, Bid Jobs and Fixed Price Jobs are all available. Choose the one that fits when you book." },
  ];
}

// Driver-page shape (same as DRIVER_CITIES entries) for places without an existing /drivers/jobs page.
export const PLACE_DRIVER_CITIES = LOCAL_PLACES.filter((c) => c.driver).map((c) => ({
  slug: c.slug, name: c.name, region: c.region,
  nearby: placeNearby(c).map((r) => r.to.name),
  areas: [...new Set([...c.business.slice(0, 2), ...c.industrial.slice(0, 3)])],
  routes: c.roads, note: c.driver.note, localFaq: c.driver.faq,
}));

export const PLACE_DRIVER_CITY_BY_SLUG = Object.fromEntries(PLACE_DRIVER_CITIES.map((c) => [c.slug, c]));

export function placeDriverRelated(c) {
  return LOCAL_PLACE_BY_SLUG[c.slug].nearby
    .map(([slug]) => PLACE_DRIVER_CITY_BY_SLUG[slug] || DRIVER_CITY_BY_SLUG[slug])
    .filter(Boolean);
}

// ---------- SEO Phase 3 · Batch 4: London boroughs (/couriers/london/{borough}) ----------
const borough = (slug, name, o) => ({ slug, name, region: "London", ...o });

export const LONDON_BOROUGHS = [
  borough("croydon", "Croydon", {
    districts: ["Croydon town centre", "Purley", "Thornton Heath", "Norbury", "South Norwood", "Addiscombe", "Coulsdon", "New Addington"],
    retail: ["Centrale and the Whitgift Centre", "the Purley Way retail parks", "North End"],
    roads: ["A23 Purley Way", "A232", "A212", "A22 towards the M25"],
    parking: "Croydon town centre has tram lines, bus lanes and pedestrian streets around North End, so loading is easier from side streets or a car park.",
    character: "Croydon is a large south London borough with a busy town centre, the Purley Way retail strip and quick links to the M25.",
    localFaq: { q: "Can you collect from the Purley Way retail parks?", a: "Yes. Add the store name and any collection reference, and a driver can collect and deliver to your home." },
  }),
  borough("barnet", "Barnet", {
    districts: ["Chipping Barnet", "Finchley", "Hendon", "Golders Green", "Edgware", "Mill Hill", "Whetstone", "Colindale"],
    retail: ["Brent Cross Shopping Centre", "The Spires in Barnet", "Golders Green Road"],
    roads: ["A406 North Circular", "A1", "A41", "the start of the M1"],
    parking: "Many streets in Finchley and Golders Green have controlled parking, and the North Circular around Brent Cross can be slow at peak times.",
    character: "Barnet is a large north London borough running from the North Circular to the Hertfordshire border, where the M1 and A1 head north.",
    localFaq: { q: "Do you cover Brent Cross and Colindale?", a: "Yes. Drivers cover all of Barnet, including Brent Cross, Colindale, Hendon and the streets off the A41 and A1." },
  }),
  borough("ealing", "Ealing", {
    districts: ["Ealing Broadway", "Acton", "Southall", "Hanwell", "Greenford", "Northolt", "Perivale"],
    retail: ["the Ealing Broadway Centre", "Southall Broadway", "Westway Cross in Greenford"],
    roads: ["A40 Western Avenue", "A406 North Circular", "A4020 Uxbridge Road", "M4"],
    parking: "Ealing Broadway and Acton have bus lanes and controlled parking, while the industrial areas around Park Royal and Greenford usually have loading space.",
    character: "Ealing is a west London borough on the A40 and North Circular, with Park Royal, one of London's biggest industrial areas, on its eastern edge.",
    localFaq: { q: "Can you collect from Park Royal?", a: "Yes. Add the unit name, loading times and any booking reference so the driver can go straight to the right door." },
  }),
  borough("enfield", "Enfield", {
    districts: ["Enfield Town", "Edmonton", "Palmers Green", "Southgate", "Winchmore Hill", "Ponders End", "Enfield Lock"],
    retail: ["Palace Gardens in Enfield Town", "Edmonton Green", "the Southbury Road retail parks"],
    roads: ["A10 Great Cambridge Road", "A406 North Circular", "M25 junctions 24 and 25", "A1055"],
    parking: "The A10 and North Circular carry heavy traffic, while estates in Southgate and Winchmore Hill usually have room to load.",
    character: "Enfield is London's northernmost borough, with the M25 along its edge and industrial estates around Brimsdown and the Lee Valley.",
    localFaq: { q: "Do you cover Brimsdown and the Lee Valley?", a: "Yes. Drivers cover the whole borough, including the industrial estates at Brimsdown and along the Lee Valley." },
  }),
  borough("brent", "Brent", {
    districts: ["Wembley", "Kilburn", "Willesden", "Harlesden", "Kingsbury", "Neasden", "Kensal Green"],
    retail: ["London Designer Outlet", "Brent Park", "Kilburn High Road"],
    roads: ["A406 North Circular", "A5 Edgware Road", "A40", "M1 at Staples Corner"],
    parking: "On Wembley Stadium event days, roads and parking around Wembley are restricted, so check the date before you book.",
    character: "Brent is a north-west London borough, home to Wembley Stadium and part of the Park Royal industrial area.",
    localFaq: { q: "What happens on Wembley event days?", a: "Event-day parking and road restrictions apply around the stadium. Pick another day if you can, or add extra time and access notes to your job." },
  }),
  borough("newham", "Newham", {
    districts: ["Stratford", "East Ham", "West Ham", "Canning Town", "Forest Gate", "Plaistow", "Beckton", "the Royal Docks"],
    retail: ["Westfield Stratford City", "the Stratford Centre", "Gallions Reach Shopping Park"],
    roads: ["A13", "A406 North Circular", "A12", "A118"],
    parking: "Stratford and Canning Town have busy junctions and bus lanes, and events at ExCeL London and the Olympic Park can add traffic.",
    character: "Newham is an east London borough covering Stratford, the Olympic Park and the Royal Docks, with the A13 and A12 running through.",
    localFaq: { q: "Can you deliver to ExCeL London?", a: "Yes. Add the hall, stand number and the venue's delivery booking details so the driver can get to the right loading area." },
  }),
  borough("wandsworth", "Wandsworth", {
    districts: ["Putney", "Battersea", "Balham", "Tooting", "Wandsworth Town", "Earlsfield", "Southfields", "Nine Elms"],
    retail: ["Southside Wandsworth", "Battersea Power Station", "St John's Road at Clapham Junction"],
    roads: ["A3", "A205 South Circular", "A24", "A214"],
    parking: "Most streets in Wandsworth have controlled parking, and the Wandsworth one-way system can be slow, so add parking notes to your job.",
    character: "Wandsworth is a south-west London borough on the Thames, from Putney and Battersea down to Tooting, with Clapham Junction station at its heart.",
    localFaq: { q: "Can you deliver to the new flats at Nine Elms and Battersea?", a: "Yes. Add the building's loading bay, concierge details and any booking times for lifts." },
  }),
  borough("lambeth", "Lambeth", {
    districts: ["Brixton", "Clapham", "Streatham", "Vauxhall", "Kennington", "Stockwell", "West Norwood", "Waterloo"],
    retail: ["Brixton Village and Market", "Streatham High Road", "Clapham High Street"],
    roads: ["A23", "A3", "A205 South Circular", "A202"],
    tfl: { label: "TfL Congestion Charge", url: "https://tfl.gov.uk/modes/driving/congestion-charge" },
    parking: "The area around Waterloo is inside the Congestion Charge zone, and most Lambeth streets have controlled parking and bus lanes.",
    character: "Lambeth is an inner south London borough stretching from Waterloo and the South Bank down through Brixton to Streatham.",
    localFaq: { q: "Do you cover Brixton and Streatham?", a: "Yes. Drivers cover all of Lambeth, including Brixton, Streatham, Clapham, Vauxhall and Waterloo." },
  }),
  borough("southwark", "Southwark", {
    districts: ["Bermondsey", "Peckham", "Camberwell", "Dulwich", "Borough", "Elephant and Castle", "Rotherhithe", "Walworth"],
    retail: ["Surrey Quays Shopping Centre", "the Old Kent Road retail parks", "Rye Lane in Peckham"],
    roads: ["A2 Old Kent Road", "A202", "A200", "A205 South Circular"],
    tfl: { label: "TfL Congestion Charge", url: "https://tfl.gov.uk/modes/driving/congestion-charge" },
    parking: "The north of the borough, around Borough and London Bridge, is inside the Congestion Charge zone, and streets near Borough Market are narrow and busy.",
    character: "Southwark is an inner south London borough on the Thames, from Borough and Bermondsey down to Peckham and Dulwich.",
    localFaq: { q: "Can you collect from Old Kent Road stores?", a: "Yes. Add the store and any collection reference, and the driver can collect and deliver anywhere in London." },
  }),
  borough("hackney", "Hackney", {
    districts: ["Shoreditch", "Dalston", "Hackney Central", "Stoke Newington", "Homerton", "Clapton", "Hoxton", "Hackney Wick"],
    retail: ["Mare Street", "the Kingsland Shopping Centre", "Broadway Market"],
    roads: ["A10 Kingsland Road", "A107", "A12", "A1207"],
    parking: "Hackney has controlled parking across most streets, plus low-traffic areas where some roads are closed to through traffic, so check the route.",
    character: "Hackney is an east London borough, from Shoreditch and Hoxton in the south to Stoke Newington and Clapton in the north.",
    localFaq: { q: "Do low-traffic areas affect my booking?", a: "Some streets have closures to through traffic. Add access notes and the nearest open road, and the driver can plan the route." },
  }),
  borough("tower-hamlets", "Tower Hamlets", {
    districts: ["Canary Wharf", "Whitechapel", "Bethnal Green", "Bow", "Poplar", "Wapping", "Limehouse", "Mile End", "the Isle of Dogs"],
    retail: ["Canary Wharf", "Brick Lane", "Roman Road Market"],
    roads: ["A13", "A11", "A12", "A1203 The Highway"],
    tfl: { label: "TfL Blackwall and Silvertown tunnels charge", url: "https://tfl.gov.uk/modes/driving/silvertown-blackwall-tunnels-charge" },
    parking: "Canary Wharf has its own estate roads and loading rules, and the Blackwall and Silvertown tunnels have a user charge, so plan the route.",
    character: "Tower Hamlets is an east London borough on the Thames, from Whitechapel and Wapping to Canary Wharf and Bow.",
    localFaq: { q: "Can you deliver to an office in Canary Wharf?", a: "Yes. Add the building, the loading bay and any security booking details so the driver can get in." },
  }),
  borough("islington", "Islington", {
    districts: ["Angel", "Highbury", "Holloway", "Archway", "Finsbury Park", "Barnsbury", "Clerkenwell", "Canonbury"],
    retail: ["Upper Street", "the Nag's Head on Holloway Road", "Chapel Market"],
    roads: ["A1", "A501 City Road", "A503 Seven Sisters Road", "A1 Holloway Road"],
    tfl: { label: "TfL Congestion Charge", url: "https://tfl.gov.uk/modes/driving/congestion-charge" },
    parking: "Islington is densely built, with controlled parking on almost every street. The south of the borough around Clerkenwell is inside the Congestion Charge zone, and match days at the Emirates Stadium add restrictions around Highbury and Holloway.",
    character: "Islington is an inner north London borough, from Clerkenwell and Angel up to Highbury, Holloway and Archway.",
    localFaq: { q: "What about Arsenal match days?", a: "Event-day restrictions apply around the Emirates Stadium. Pick another time if you can, or add access notes so the driver can plan." },
  }),
  borough("hillingdon", "Hillingdon", {
    districts: ["Uxbridge", "Hayes", "Ruislip", "Northwood", "West Drayton", "Harefield", "Yiewsley", "Ickenham"],
    retail: ["The Chimes in Uxbridge", "Ruislip High Street", "Hayes town centre"],
    roads: ["M4", "M40", "M25", "A40"],
    parking: "Roads around Heathrow are busy at all hours, while suburbs like Ruislip and Ickenham usually have driveways.",
    character: "Hillingdon is London's westernmost borough, home to Heathrow Airport, with the M4, M40 and M25 all running through or along it.",
    localFaq: { q: "Can you collect from or deliver near Heathrow?", a: "Yes. Add the exact address, cargo shed or unit, and any reference so the driver knows where to go." },
  }),
  borough("bromley", "Bromley", {
    districts: ["Bromley town centre", "Beckenham", "Orpington", "Chislehurst", "Penge", "West Wickham", "Biggin Hill", "Petts Wood"],
    retail: ["The Glades", "Bromley High Street", "Orpington High Street"],
    roads: ["A21", "A232", "A20", "M25 junction 4"],
    parking: "Bromley town centre has pedestrian areas around the High Street, while most of the borough is suburban with driveways.",
    character: "Bromley is London's largest borough by area, running from Penge and Beckenham to the countryside around Biggin Hill.",
    localFaq: { q: "Do you cover Biggin Hill and the villages?", a: "Yes. Drivers cover all of Bromley, including Biggin Hill, Downe and the villages towards the M25." },
  }),
  borough("lewisham", "Lewisham", {
    districts: ["Lewisham", "Catford", "Deptford", "New Cross", "Forest Hill", "Sydenham", "Blackheath", "Brockley"],
    retail: ["the Lewisham Shopping Centre", "Deptford High Street", "Catford Broadway"],
    roads: ["A2", "A20", "A21", "A205 South Circular"],
    parking: "Lewisham and Catford town centres have busy one-way systems and bus lanes, and many streets have controlled parking.",
    character: "Lewisham is a south-east London borough, from Deptford and New Cross down to Catford and Sydenham.",
    localFaq: { q: "Do you cover Blackheath and Deptford?", a: "Yes. Drivers cover all of Lewisham, including Blackheath, Deptford, New Cross, Catford and Sydenham." },
  }),
];

export const LONDON_BOROUGH_BY_SLUG = Object.fromEntries(LONDON_BOROUGHS.map((b) => [b.slug, b]));
export const LONDON_AREAS_PATH = "/couriers/london/areas";
export const LONDON_BOROUGH_SERVICES = ["man-and-van", "house-removals", "vehicle-recovery", "car-transport"].map((s) => SERVICE_BY_SLUG[s]);

export function boroughSeo(b) {
  return {
    path: `/couriers/london/${b.slug}`,
    title: fit(60, `Couriers & Man and Van in ${b.name}, London – Book 24/7 | CargoOne`, `Couriers & Man and Van in ${b.name}, London | CargoOne`, `Couriers in ${b.name}, London | CargoOne`),
    h1: `Couriers and man and van in ${b.name}`,
    intro: `${b.character} Get a quote for any job in ${b.name}, book 24/7, and track your document-checked driver live.`,
    description: `Couriers, man and van, removals and recovery in ${b.name}, including ${list(b.districts.slice(0, 2))}. Get a quote, book 24/7 and track your driver live.`,
  };
}

export function boroughFaqs(b) {
  return [
    { q: `Which parts of ${b.name} do you cover?`, a: `All of ${b.name}, including ${list(b.districts.slice(0, 5))}, and anywhere else in London.` },
    { q: `Can I book a courier in ${b.name} right now?`, a: "Yes. You can book 24/7. ASAP Transport and ASAP Recovery jobs go to drivers available around the clock near the pickup, and you can follow your driver live once one accepts." },
    { q: `What should I know about parking and access in ${b.name}?`, a: `${b.parking} ${LOCAL_CITY_BY_SLUG.london.cleanAir.text}` },
    b.localFaq,
    { q: `Which booking types can I use in ${b.name}?`, a: "ASAP Transport, ASAP Recovery, Bid Jobs and Fixed Price Jobs are all available. Choose the one that fits when you book." },
  ];
}

const londonCrumbs = [["Home", "/"], ["Couriers", "/couriers"], ["London", "/couriers/london"], ["London areas", LONDON_AREAS_PATH]];

export function boroughJsonLd(b, faqs) {
  return [faqJsonLd(faqs), breadcrumbJsonLd([...londonCrumbs, [b.name, `/couriers/london/${b.slug}`]])];
}

export const LONDON_AREAS_SEO = {
  path: LONDON_AREAS_PATH,
  title: "London Couriers & Man and Van by Borough | CargoOne",
  h1: "Couriers and man and van across London",
  intro: "Find local pages for London boroughs, from Croydon and Bromley to Barnet, Enfield and Hillingdon. Get a quote, book 24/7 and track your driver live.",
  description: "Couriers, man and van, removals and recovery in London boroughs including Croydon, Barnet, Ealing and Newham. Get a quote and track it live.",
};

export const LONDON_AREAS_FAQS = [
  { q: "Do you cover every London borough?", a: "Yes. You can book a job anywhere in London. These pages cover some of the boroughs we're asked about most." },
  { q: "Does the ULEZ affect my booking?", a: LOCAL_CITY_BY_SLUG.london.cleanAir.text },
  { q: "Can I book across London, for example Croydon to Barnet?", a: "Yes. Enter any pickup and drop-off in London and you'll see your price straight away." },
];

export function londonAreasJsonLd() {
  return [faqJsonLd(LONDON_AREAS_FAQS), breadcrumbJsonLd(londonCrumbs)];
}

// ---------- SEO Phase 3 · Batch 5: guides (/guides, /guides/{slug}) ----------
// No prices or pound figures anywhere in guides; cost guides cover cost factors only.
const BT = {
  bid: ["Bid Jobs", "/how-it-works/bid-jobs"],
  fixed: ["Fixed Price Jobs", "/how-it-works/fixed-price-jobs"],
  asap: ["ASAP Transport", "/how-it-works/asap-transport"],
  recovery: ["ASAP Recovery", "/how-it-works/asap-recovery"],
};
const SV = (slug) => [ALL_SERVICE_BY_SLUG[slug].name, `/services/${slug}`];
const COST_FACTORS_FAQ = { q: "Why don't you publish a price list?", a: "Every job is different. Distance, size, access, vehicle and timing all change the price, so you get a price for your exact job when you enter the details instead of a range that may not apply." };

const GUIDES_BASE = [
  {
    slug: "how-much-does-furniture-delivery-cost", image: "furniture",
    title: "Furniture Delivery Cost UK: What Affects the Price | CargoOne",
    h1: "How much does furniture delivery cost?",
    description: "What sofa, wardrobe and furniture delivery costs depend on: size, distance, stairs, people and timing. Post your job free and compare driver prices.",
    intro: "There's no single price for furniture delivery, because no two jobs are the same. A bedside table across town and a corner sofa up three flights of stairs are very different jobs. This guide explains the factors that shape the cost, so you know what drivers are pricing and how to describe your job to get an accurate quote.",
    sections: [
      { h: "Size and weight of the item", p: ["The biggest factor is what you're moving. Larger and heavier pieces need a bigger vehicle, more space in the load area and often a second person to carry them. A sofa, wardrobe or dining table takes up far more room than a chair or a flat-packed box.", "Measure the height, width and depth of each item and estimate its weight if you can. Mention anything awkward, such as a sofa with fixed arms or a glass tabletop. Accurate details help match a vehicle that fits first time."] },
      { h: "Distance and route", p: ["Longer journeys take more time and fuel, so distance plays a big part. Routes matter too. A run on a motorway is usually quicker than the same distance through busy town centres, and tolls, bridges or charging zones can add to a driver's costs.", "If your item is going a long way, think about whether the date is flexible. Drivers already heading in that direction may be able to offer a better price."] },
      { h: "Access at pickup and drop-off", p: ["Access often affects the cost as much as distance. Stairs, narrow hallways, tight corners and long walks from the parking spot all add time and effort. A ground-floor flat with parking outside is quicker than a top-floor flat with no lift.", "Tell drivers about:"], list: ["The floor number and whether there's a lift", "How far the vehicle can park from the door", "Narrow stairs, tight turns or low doorways", "Parking restrictions or permits needed"] },
      { h: "How many people are needed", p: ["Some items can be moved by one driver. Heavier or bulkier pieces need two people to carry safely. If you can help carry, say so in the job. If you need full help loading and unloading, make that clear so drivers can plan and price for it."] },
      { h: "Vehicle type", p: ["Small items fit in a small van, while large or multiple items need a long wheelbase or Luton van. Very heavy pieces may need a van with a tail lift. The vehicle needed is one of the main things that sets the price, which is why accurate sizes matter."] },
      { h: "Timing and urgency", p: ["If you need something moved today, ASAP Transport sends your job to nearby drivers who are online. If you can wait, scheduling ahead gives drivers time to fit your job around others. Weekends, bank holidays and the end of the month can be busier, so flexible dates can help."] },
      { h: "Assembly, packing and extras", p: ["Dismantling, reassembly and packing are not included as standard. If an item needs taking apart to get it out of the room, do this before the driver arrives or mention it in the job. Wrapping items in blankets or bubble wrap protects them and reduces the chance of damage."] },
      { h: "How to get a price for your job", p: ["Enter your pickup, drop-off and items to see a price. You can also post the job as a Bid Job and drivers send you their own quotes, or set your own price with a Fixed Price Job and let drivers accept it. Whichever you choose, you can follow your driver live and get photo proof of delivery."] },
    ],
    faqs: [
      COST_FACTORS_FAQ,
      { q: "Is it cheaper to collect from a shop than a private seller?", a: "Not necessarily. The price depends on distance, size, access and timing rather than who is selling. Shops may have loading bays, which can make collection quicker." },
      { q: "Can I compare quotes from different drivers?", a: "Yes. Post your job as a Bid Job and approved drivers with suitable vehicles can send quotes, so you can choose the one that suits you." },
      { q: "Is installation included in sofa delivery?", a: "Assembly and installation aren't included as standard. If the sofa needs its feet or sections fitting, or an old sofa taking away, say so in your job so drivers can include it in their price." },
      { q: "I need a sofa delivered by a certain date. How can I compare delivery costs?", a: "Post your job as a Bid Job with the date you need it by. Drivers send their own quotes, so you can compare prices and choose one. Posting a few days ahead gives more drivers time to respond." },
      { q: "What's the cheapest way to send a mattress?", a: "Wrap it in a mattress bag, measure it and post it as a Bid Job with a flexible date, so local drivers can compare it with their other jobs and send offers. If it's going with other furniture, add everything to one job instead of booking separately." },
      { q: "How can I find cheap furniture delivery near me?", a: "Post your job free with your pickup, drop-off and items. Local drivers send offers on Bid Jobs, so you can compare prices, or you can set your own price with a Fixed Price Job. Accurate sizes, stairs and parking details help drivers price it properly." },
    ],
    links: [SV("furniture-delivery"), SV("single-item-delivery"), SV("man-and-van"), BT.bid, BT.fixed, BT.asap],
  },
  {
    slug: "how-much-does-car-transport-cost", image: "/images/car-transporter-hero.webp",
    title: "Car Transport Cost UK: What Affects the Price | CargoOne",
    h1: "How much does car transport cost?",
    description: "What moving a car on a transporter depends on: distance, vehicle size, runner or non-runner, open or enclosed, access and timing. Compare driver prices.",
    intro: "Car transport prices vary widely because every vehicle and journey is different. A small hatchback that drives onto a trailer is a simpler job than a low sports car that needs an enclosed trailer, or a non-runner that has to be winched. This guide explains what drivers consider when they price a car move.",
    sections: [
      { h: "Distance and route", p: ["Distance is the starting point. Longer journeys mean more fuel, more driving time and sometimes an overnight stop. The route matters too, as motorways are usually quicker than rural roads, and tolls, bridges or clean air zones can add costs.", "A one-way trip can also mean an empty return for the driver. If your dates are flexible, a driver already travelling your way may be able to take the job."] },
      { h: "Size and weight of the vehicle", p: ["Small cars fit most transporters. Large SUVs, pickups, vans and long-wheelbase vehicles may need a bigger transporter or recovery truck. Tell drivers the make, model and any modifications, such as roof boxes, tow bars or lowered suspension."] },
      { h: "Whether the car runs", p: ["A car that starts, steers and brakes can be driven onto the transporter. A non-runner needs a winch, skates or a vehicle with a crane, and often more time to load. Say exactly what works and what doesn't: whether it rolls, whether the wheels turn and whether you have the keys."] },
      { h: "Open or enclosed transport", p: ["Most cars travel on open transporters or trailers. Classic, prestige or newly restored cars are often moved on enclosed trailers to protect them from weather and road debris. Enclosed transport usually needs a specialist vehicle, which can affect the price."] },
      { h: "Access at collection and delivery", p: ["Transporters and recovery trucks need space to load. Narrow lanes, low bridges, tight car parks and underground garages can make collection harder. Tell drivers about:"], list: ["Height limits in car parks", "Whether the car is in a garage, driveway or on the street", "Whether the road is wide enough for a large vehicle", "Gate codes, keys and contact details at each end"] },
      { h: "Timing and urgency", p: ["Urgent jobs, such as moving a car that's broken down, can be booked 24/7 as ASAP Recovery. Planned moves, such as collecting a car you've bought, can be scheduled for a date that suits you. Flexible dates give drivers more chance to fit your car in."] },
      { h: "Collecting from dealers and auctions", p: ["If the car is at a dealer or auction, add the collection address, opening hours and any release paperwork the site needs. Delays at the gate can add time to the job, so having everything ready helps."] },
      { h: "How to get a price", p: ["Enter the collection and delivery addresses and the vehicle details to see a price. You can also post your car as a Bid Job, where approved drivers with suitable vehicles send quotes, or set your own price as a Fixed Price Job. Once a driver accepts, you can follow the car on the map and get photo proof at delivery."] },
    ],
    faqs: [
      COST_FACTORS_FAQ,
      { q: "Does a non-runner cost more to move?", a: "It can. Non-runners usually need a winch or a recovery vehicle and more time to load. Describe exactly what works so drivers can price accurately." },
      { q: "Can I book car transport for a specific date?", a: "Yes. Pick a date when you post the job. For urgent breakdowns, book ASAP Recovery instead." },
      { q: "How can I find cheap car transport in the UK?", a: "Post your job free as a Bid Job and compare offers from car transporters, or set your own price with a Fixed Price Job. Flexible dates help, because drivers can fit your car around routes they're already running. A car that drives is usually quicker to load than a non-runner, so describe its condition accurately." },
    ],
    links: [SV("car-transport"), SV("non-runner-car-transport"), SV("classic-car-transport"), SV("vehicle-recovery"), BT.bid, BT.fixed, BT.recovery],
  },
  {
    slug: "how-much-do-house-removals-cost", image: "house_moves",
    title: "How Much Do House Removals Cost? | CargoOne",
    h1: "How much do house removals cost?",
    description: "The factors behind house removal costs: how much you're moving, distance, access, number of movers, vehicle size and moving date.",
    intro: "The cost of a house move depends on what you're moving, how far it's going and how easy it is to load and unload. Two homes with the same number of bedrooms can need very different moves. This guide sets out the factors that matter, so you can describe your move clearly and get an accurate price.",
    sections: [
      { h: "How much you're moving", p: ["The volume of belongings is the biggest factor. A studio flat may fit in one van, while a family home may need a Luton van, a lorry or more than one trip. List your large items, such as beds, wardrobes, sofas, white goods and tables, and give a rough number of boxes.", "Clearing out before you move reduces the load. Selling, donating or recycling items you no longer need can make a real difference."] },
      { h: "Distance", p: ["Local moves are usually done in a day, often with time to spare. Long-distance moves take more driving time and fuel, and very long moves may need two days. The route, tolls and clean air zones can also add to a driver's costs."] },
      { h: "Access at both properties", p: ["Access affects how long loading and unloading takes. Stairs, lifts, long walks from the van and narrow corridors all add time. Tell drivers about:"], list: ["Floor levels and whether there's a lift", "Parking outside each property and any permits", "Narrow stairs, tight turns or low ceilings", "Items that need to go through windows or be hoisted"] },
      { h: "Number of movers", p: ["A small move may need one driver. Larger moves usually need two or more people to load safely and quickly. If friends or family are helping, mention it in the job. If you need full help with every item, make that clear."] },
      { h: "Vehicle size", p: ["The vehicle is matched to the volume of your belongings. Choosing one that's too small can mean extra trips. Choosing the right size from the start keeps the move simple. Lorries and vans with tail lifts can help with very heavy items."] },
      { h: "Moving date and time", p: ["Fridays, weekends, the end of the month and school holidays are often busy. If you can move midweek or have flexible dates, drivers have more chance to fit you in. You can book ahead as soon as you know your date."] },
      { h: "Packing and extra services", p: ["Packing, dismantling furniture and reassembly are not included as standard. Having everything packed, labelled and ready before the driver arrives saves time. Clearly mark fragile boxes and keep essentials, like documents, chargers and medicines, with you."] },
      { h: "How to get a price for your move", p: ["Enter your addresses and list your items to see a price. For larger moves, you can post the job as a Bid Job and approved drivers with suitable vehicles can send quotes. Or set your own price with a Fixed Price Job. On the day, you can follow your driver live."] },
    ],
    faqs: [
      COST_FACTORS_FAQ,
      { q: "Will it cost more if I have lots of stairs?", a: "Stairs and long carries take more time and effort, so they can affect the price. Describe access at both properties so drivers can price accurately." },
      { q: "How far ahead should I book a house move?", a: "As soon as you know your moving date. Booking early gives you the most choice of drivers, especially for busy dates." },
    ],
    links: [SV("house-removals"), SV("long-distance-removals"), SV("man-and-van"), SV("student-moves"), BT.bid, BT.fixed],
  },
  {
    slug: "house-move-checklist", image: "heroSeoBoxes",
    title: "House Move Checklist: What to Do and When | CargoOne",
    h1: "House move checklist",
    description: "A practical house move checklist: what to sort before moving day, how to pack, what to do on the day, and what to check once you're in.",
    intro: "Moving home is easier when you break it into steps. This checklist covers the main jobs to do in the weeks before your move, on moving day and once you've arrived. Use it alongside your own plans, and tick things off as you go.",
    sections: [
      { h: "As soon as you have a moving date", p: ["Start early with the jobs that take the longest to arrange."], list: ["Book your move and choose the vehicle size you need", "Tell your landlord or agree completion dates with your solicitor", "Check parking at both addresses and apply for permits if needed", "Start clearing out items you don't want to take", "Collect boxes, tape, marker pens and protective wrap"] },
      { h: "Two to three weeks before", p: ["Begin packing rooms you use least, such as lofts, spare rooms and garages. Label each box with its room and a short description of what's inside. Keep a simple list of boxes so you can check nothing goes missing."], list: ["Tell utility suppliers, your council and your bank your new address", "Arrange post redirection", "Update your address with your GP, dentist and employer", "Plan how pets and children will be looked after on the day"] },
      { h: "The week before", p: ["Pack most of your belongings, leaving only daily essentials. Dismantle furniture that won't fit through doors and keep screws in labelled bags taped to the furniture. Defrost the freezer if it's moving with you."], list: ["Confirm the time and addresses with your driver in the app", "Check access notes are up to date", "Pack an essentials box: kettle, mugs, toiletries, chargers, medicines, bedding", "Keep important documents and valuables with you, not in the van"] },
      { h: "The day before", p: ["Finish packing and make sure every box is sealed and labelled. Clear a path through the house so items can be carried out easily. If you need to reserve a parking space, check it's in place. Charge your phone so you can follow your driver live on the day."] },
      { h: "On moving day", p: ["Be ready for the driver to arrive and show them what's going and what's staying. Point out fragile items and heavy boxes. Before the van leaves, walk through every room, cupboard, loft and garden shed to check nothing is left behind."], list: ["Take meter readings at the old property", "Lock windows and doors and hand back keys", "Follow your driver on the map and meet them at the new address", "Direct boxes to the right rooms as they come in"] },
      { h: "Once you've moved in", p: ["Take meter readings at the new property and check the heating, hot water and smoke alarms work. Unpack the essentials box first and make up beds early so you can rest. Check items for damage as you unpack and raise anything straight away."] },
      { h: "Booking the right move", p: ["For a small flat or a few items, a man and van is often enough. For a whole house, choose a larger van or lorry and say how many people you need. You can get a price, post a Bid Job to receive quotes from approved drivers, or set your own price with a Fixed Price Job."] },
    ],
    faqs: [
      { q: "When should I start packing?", a: "Start two to three weeks before with rooms you use least, then pack the rest in the final week. Leave daily essentials until the last day." },
      { q: "What should I keep with me on moving day?", a: "Keep documents, keys, valuables, medicines, chargers and an essentials box with you rather than in the van." },
      { q: "Can I change my booking details before the move?", a: "Keep your addresses, timings and access notes up to date in the app so your driver has the latest information." },
    ],
    links: [SV("house-removals"), SV("man-and-van"), SV("long-distance-removals"), SV("student-moves"), BT.bid, BT.fixed],
  },
  {
    slug: "how-to-collect-a-marketplace-or-ebay-purchase", image: "auction_marketplace",
    title: "eBay and Marketplace Collection: Get Your Item Picked Up | CargoOne",
    h1: "How to collect a marketplace or eBay purchase",
    description: "Bought something collection only on eBay, Facebook Marketplace or Gumtree? How to arrange pick-up with the seller, measure it and book a driver.",
    intro: "Buying second-hand online is a great way to find furniture, appliances and more, but many listings are collection only. If you don't have a suitable vehicle, you can book a driver to collect it for you. This guide explains how to arrange a smooth collection and avoid common problems.",
    sections: [
      { h: "Check the listing before you buy", p: ["Before you commit, check the item's size, weight and condition. Ask the seller for measurements if they aren't listed, and for photos of any damage. Confirm the item is available and that the seller is happy for a driver to collect on your behalf."] },
      { h: "Agree collection details with the seller", p: ["Arrange a collection window that suits the seller, and ask about access. Sellers often know whether there are stairs, a lift or parking outside."], list: ["The collection address and a contact phone number", "A time window the seller will be in", "Floor level, lifts and parking", "Whether the seller can help carry the item"] },
      { h: "Pay safely", p: ["Use the platform's own payment and buyer protection options where available. Be cautious of sellers who ask for unusual payment methods or pressure you to pay before you've confirmed the item exists. If you're paying on collection, agree with the seller how this will work before the driver arrives."] },
      { h: "Measure where it's going", p: ["Measure doorways, hallways and stairs at your home as well as the item. A sofa that fits the room but not the front door can cause problems on delivery day. If it needs to be taken apart, agree with the seller who will do it before collection."] },
      { h: "Describe the item clearly", p: ["When you book, add the item's size, rough weight and a photo or link to the listing. Mention anything fragile, such as glass, mirrors or electrical items. Clear details help drivers bring the right vehicle and protection."] },
      { h: "Book the collection", p: ["If you need it collected quickly, ASAP Transport sends your job to nearby drivers who are online. If the seller has given you a later date, schedule the job for then. You can also post it as a Bid Job and compare quotes, or set your own price with a Fixed Price Job."] },
      { h: "On collection day", p: ["Share the driver's details with the seller if needed, and keep your phone handy in case the driver or seller has questions. You can follow the driver live on the map. When the item arrives, check it over before the driver leaves and you'll get photo proof of delivery."] },
    ],
    faqs: [
      { q: "Do I need to be at the seller's address?", a: "No. The driver collects from the seller and delivers to you. Make sure the seller knows a driver is coming and add their contact details to the job." },
      { q: "What if the item is bigger than the listing said?", a: "Ask the seller for measurements before booking. If the item is much larger than described, the driver may not be able to take it in the vehicle booked." },
      { q: "Can a driver collect from an auction house?", a: "Yes. Add the lot number, any collection reference and the auction house's opening times." },
    ],
    links: [SV("marketplace-collection"), SV("furniture-delivery"), SV("single-item-delivery"), BT.asap, BT.bid, BT.fixed],
  },
  {
    slug: "how-to-choose-a-courier-or-man-and-van", image: "heroServices",
    title: "How to Choose a Courier or Man and Van | CargoOne",
    h1: "How to choose a courier or man and van",
    description: "What to look for when choosing a courier or man and van: the right vehicle, clear pricing, driver checks, tracking, proof of delivery and reviews.",
    intro: "Whether you're moving a sofa, sending documents or clearing a flat, choosing the right driver makes the job easier. This guide covers what to look for, what to ask and how to describe your job so you get the right vehicle and a clear price.",
    sections: [
      { h: "Courier or man and van?", p: ["A courier service is usually best for parcels, documents and smaller items that just need moving from A to B. A man and van suits bulky items, furniture and small moves where you need help carrying. For whole house moves, look at removals with a larger vehicle and more people."] },
      { h: "Match the vehicle to the job", p: ["The right vehicle avoids extra trips and wasted cost. Small vans suit a few boxes or a single item. Long wheelbase and Luton vans suit furniture and flat moves. Vans with tail lifts help with heavy items, and lorries suit large house moves or pallets. Give accurate sizes so the vehicle fits first time."] },
      { h: "Look for clear pricing", p: ["You should know the price before you book. Be clear about what's included, such as help carrying, waiting time and extra stops. On CargoOne, you see a price for your job when you enter the details, or you can compare quotes from approved drivers with a Bid Job."] },
      { h: "Check the driver is document-checked", p: ["Drivers should be checked before they can take jobs. On CargoOne, drivers upload their documents and are reviewed before their account is activated, and you can see who's coming once a driver accepts."] },
      { h: "Tracking and proof of delivery", p: ["Live tracking means you know when your driver is on the way, and photo proof of delivery shows the item arrived safely. Both are useful when you're sending something to someone else or can't be there yourself."] },
      { h: "Questions to ask before you book", p: ["A few questions can avoid problems on the day:"], list: ["Will the driver help carry, or do I need to help?", "Is the vehicle big enough for everything?", "What happens if there are stairs or no parking?", "Can the driver bring blankets and straps for fragile items?"] },
      { h: "Describe your job well", p: ["The better your description, the smoother the job. Add sizes, weights, floor levels, parking details and photos. Mention anything fragile or valuable, and check whether you need your own insurance for very valuable items."] },
      { h: "Choose how to book", p: ["Use ASAP Transport if you need it done now. For planned jobs, post a Bid Job to receive quotes from approved drivers, or set your own price with a Fixed Price Job and let a driver accept it."] },
    ],
    faqs: [
      { q: "How do I know the driver can handle my job?", a: "Describe the job in detail. Drivers see sizes, access and notes before they accept, so they can check their vehicle is suitable." },
      { q: "Is a man and van cheaper than a removal company?", a: "It depends on the job. For smaller moves a man and van can be a good fit. Enter your details to see a price for your exact job." },
      { q: "Can I book for the same day?", a: "Yes. Choose ASAP Transport and your job goes to nearby drivers who are online." },
    ],
    links: [SV("man-and-van"), SV("same-day-courier"), SV("house-removals"), SV("parcel-delivery"), BT.asap, BT.bid, BT.fixed, ["Compare UK transport marketplaces", "/compare-transport-marketplaces"]],
  },
  {
    slug: "what-to-do-if-your-car-breaks-down", image: "/images/recovery-truck-hero.webp",
    title: "What to Do If Your Car Breaks Down | CargoOne",
    h1: "What to do if your car breaks down",
    description: "Safety first: get to a safe place, switch on hazard lights and call 999 if you're in danger. Then how to arrange recovery with ASAP Recovery.",
    intro: "A breakdown can be stressful, but your safety comes first. Before you think about recovery, make sure you and your passengers are safe. If anyone is in danger, call 999 straight away. Once everyone is safe, you can arrange for your vehicle to be recovered. This guide explains what to do, step by step.",
    sections: [
      { h: "1. Get to a safe place", p: ["If you can, move the car off the road or onto the hard shoulder, a verge or an emergency area. Switch on your hazard lights. If it's dark or visibility is poor, keep your sidelights on too.", "On a motorway or fast road, leave the car by the left-hand door and get behind a safety barrier if there is one. Keep well away from moving traffic and don't stand between your car and the road. Don't try to repair the car yourself on a motorway."] },
      { h: "2. Call 999 if you're in danger", p: ["If you feel you or anyone else is in danger, or the car has stopped in a live lane and you can't get out safely, call 999 immediately. Keep your seatbelt on and hazard lights on if you can't leave the vehicle safely. On a motorway, you can also use an emergency phone to contact the traffic officers."] },
      { h: "3. Keep yourself visible and warm", p: ["Wear bright or reflective clothing if you have it. Don't use a warning triangle on a motorway, as it isn't safe to walk back along the hard shoulder. On other roads, only place one if it's safe to do so. In cold or wet weather, keep warm and dry while you wait away from traffic."] },
      { h: "4. Work out what's wrong", p: ["Only once you're safe, note any warning lights, noises or smells, and whether the car will start. This helps a recovery driver bring the right vehicle. Note your exact location using road signs, marker posts, junction numbers or the location on your phone."] },
      { h: "5. Book ASAP Recovery", p: ["You can book ASAP Recovery 24/7. Enter where the car is, where it needs to go and what's wrong. Your job goes to recovery drivers available around the clock near you, and you can see when one accepts and follow them on the map.", "Include clear details so the right vehicle comes:"], list: ["The make, model and size of the vehicle", "Whether it rolls, steers and brakes", "Whether you have the keys", "Exactly where the car is and which way it's facing"] },
      { h: "6. While you wait", p: ["Stay somewhere safe, away from traffic. Keep your phone charged and nearby so the driver can contact you. If your situation changes and you feel unsafe, call 999."] },
      { h: "7. When the recovery driver arrives", p: ["Check the driver and vehicle match the details in the app. Tell them anything you've noticed about the fault. The driver will load the car and take it to the address you chose, such as your home or a garage, and you'll get photo proof at drop-off."] },
      { h: "If the car isn't urgent", p: ["If the car is already safe, for example on a driveway, you don't need an ASAP job. You can schedule a recovery for later, post a Bid Job to receive quotes, or set your own price with a Fixed Price Job."] },
    ],
    faqs: [
      { q: "What's the first thing I should do if I break down?", a: "Get yourself and your passengers to a safe place and switch on your hazard lights. If anyone is in danger, call 999." },
      { q: "Can I book recovery at night?", a: "Yes. You can book ASAP Recovery 24/7, and your job goes to recovery drivers available around the clock near you." },
      { q: "Where can the car be taken?", a: "Anywhere you choose, such as your home, a garage or another address. Add it as the drop-off when you book." },
    ],
    links: [SV("vehicle-recovery"), SV("non-runner-car-transport"), SV("car-transport"), BT.recovery, BT.bid, BT.fixed],
  },
  {
    slug: "how-to-transport-a-non-running-car", image: "/images/recovery-truck-hero.webp",
    title: "How to Transport a Non-Running Car | CargoOne",
    h1: "How to transport a non-running car",
    description: "How to move a car that won't start or drive: describing the fault, access for loading, winches and recovery vehicles, paperwork and booking.",
    intro: "A car that won't start or can't be driven still needs to get to a garage, a new owner or a scrapyard. Moving a non-runner takes a little more planning than a car that drives onto a trailer, but with the right details the job is straightforward. This guide explains what to prepare.",
    sections: [
      { h: "Describe exactly what works", p: ["Not all non-runners are the same. A car with a flat battery that rolls and steers is much easier to load than one with seized brakes or missing wheels. Tell drivers:"], list: ["Whether the car rolls freely", "Whether the steering works and the wheels turn", "Whether the handbrake can be released", "Whether you have the keys", "Any damage, flat tyres or missing parts"] },
      { h: "Choose the right type of vehicle", p: ["Most non-runners are moved on a recovery truck or a transporter with a winch. Cars that won't roll may need skates or a vehicle with a crane. Heavier vehicles, such as large SUVs or vans, may need a larger recovery truck. Accurate details help match a suitable vehicle."] },
      { h: "Check access for loading", p: ["Recovery vehicles need space to line up with the car and winch it on. A car in a tight garage, a narrow lane or an underground car park can be harder to reach. Add notes about height limits, gates, slopes and how close the truck can get. Photos of the car and its surroundings are very helpful."] },
      { h: "Prepare the car", p: ["Remove personal belongings and anything loose. If the car has been stood for a while, check whether tyres are flat and say so. Leave the keys with someone at the address, or arrange to meet the driver."] },
      { h: "Paperwork and ownership", p: ["If you're buying a non-runner, make sure the seller has the right to sell it and that you have the logbook details you need. If the car is going for scrap, use an authorised treatment facility so it's handled properly. Keep any paperwork with you, not in the car."] },
      { h: "Plan the drop-off", p: ["Tell the driver exactly where the car should go and whether someone will be there. Garages and scrapyards have opening hours, so check these before booking. If the car is going to a driveway, make sure there's space to unload."] },
      { h: "Book the move", p: ["If the car needs moving urgently, for example after a breakdown, book ASAP Recovery 24/7. If it's safe where it is, schedule a date, post a Bid Job to receive quotes from approved drivers with suitable vehicles, or set your own price with a Fixed Price Job. You can follow the car live and get photo proof at drop-off."] },
    ],
    faqs: [
      { q: "Can you move a car with no keys?", a: "Often yes, but say so in the job. Without keys the steering may lock, so drivers may need extra equipment." },
      { q: "Can you move a car that won't roll?", a: "Yes, with the right equipment, such as skates or a crane. Describe the problem so a driver with a suitable vehicle can take the job." },
      { q: "Can I book a non-runner collection for a set date?", a: "Yes. Pick a date when you post the job, or book ASAP Recovery if it's urgent." },
    ],
    links: [SV("non-runner-car-transport"), SV("vehicle-recovery"), SV("car-transport"), SV("classic-car-transport"), BT.recovery, BT.bid, BT.fixed],
  },
  {
    slug: "moving-a-static-or-touring-caravan", image: "caravans",
    title: "Moving a Static or Touring Caravan | CargoOne",
    h1: "Moving a static or touring caravan",
    description: "How to prepare for moving a touring or static caravan: sizes and weights, roadworthiness, site access, park rules, wide loads and booking.",
    intro: "Caravans come in very different sizes, from small touring caravans to large static holiday homes. Each needs a different kind of move. This guide explains what to check and prepare, so drivers with suitable vehicles can plan the job properly.",
    sections: [
      { h: "Touring or static?", p: ["Touring caravans are built to be towed and can usually be moved by a driver with a suitable tow vehicle. Static caravans and lodges are much larger and are moved on a flatbed, lowloader or specialist vehicle, often with lifting equipment. Choose the right service when you book."] },
      { h: "Know the size and weight", p: ["Find the length, width and weight of your caravan. For tourers, the weight and hitch type matter for towing. For statics, width is especially important, as very wide units may need permits or escorts on the road. Your caravan's handbook or the manufacturer's plate usually has these details."] },
      { h: "Check a touring caravan is roadworthy", p: ["For towing, the caravan's tyres, brakes, lights and hitch need to be safe. If it's been in storage for a long time, check the tyres for cracks and pressure, and make sure the brakes aren't seized. If you're unsure, say so in the job and describe any known problems."] },
      { h: "Prepare the inside", p: ["Remove or secure loose items, close all windows, roof lights and vents, and lock cupboards. Turn off and disconnect gas bottles. For statics, the park usually arranges disconnecting services, removing skirting and preparing the unit, so check this with them."] },
      { h: "Plan access at both sites", p: ["Access is often the hardest part of a caravan move. Tell drivers about:"], list: ["Gate widths and turning space", "Slopes, soft ground or grass", "Overhead cables and trees", "Park rules, permitted move times and a site contact"] },
      { h: "Wide and abnormal loads", p: ["Large static caravans may be wider than standard road limits. These moves can need extra planning, permits or escorts. Contact us first so we can check what's possible before you post the job."] },
      { h: "Book the move", p: ["Post your caravan move with the full details and photos. Approved drivers with suitable vehicles can send quotes through a Bid Job, or you can set your own price with a Fixed Price Job. Once a driver accepts, you can follow the move live."] },
    ],
    faqs: [
      { q: "Can you move a caravan from a storage site?", a: "Yes. Add the site name, opening times and any gate codes or booking references the driver needs." },
      { q: "Who prepares a static caravan for moving?", a: "This is usually arranged with the holiday park. Check with them and add what's been done to your job." },
      { q: "Can a caravan be moved at short notice?", a: "Touring caravans often can. Static moves usually need more planning, so book as early as you can." },
    ],
    links: [SV("caravan-transport"), SV("static-caravan-transport"), SV("horsebox-and-trailer-transport"), BT.bid, BT.fixed],
  },
  {
    slug: "shipping-container-transport-guide", image: "shipping_containers",
    title: "Shipping Container Transport Guide | CargoOne",
    h1: "Shipping container transport guide",
    description: "How to plan a shipping or storage container move: sizes, weight, site access, ground conditions, crane unloading and booking a suitable vehicle.",
    intro: "Shipping and storage containers are popular for farms, building sites, businesses and homes. Moving one takes the right vehicle and a site that's ready for it. This guide explains what to check before you book, so the delivery goes smoothly.",
    sections: [
      { h: "Container sizes", p: ["The most common sizes are 10, 20 and 40 foot containers, with standard and high-cube heights. The size sets what vehicle is needed and how much space is required on site. Check the exact size before booking, as some containers are converted or modified."] },
      { h: "Weight and contents", p: ["An empty container is heavy, and a loaded one can be much heavier. Tell drivers whether the container is empty or loaded and give an estimated total weight. Loaded containers may need a larger vehicle or crane and careful securing."] },
      { h: "How it will be unloaded", p: ["Containers are usually lifted on and off with a crane on the vehicle, or slid off a tilting bed. If there's a crane or forklift on site, say so. If not, the driver needs a vehicle with its own lifting equipment."] },
      { h: "Prepare the site", p: ["The ground where the container will sit should be firm and level. Soft grass, mud or steep slopes can make placement difficult or unsafe. Check for:"], list: ["Enough space for the vehicle to reach and manoeuvre", "Overhead cables, trees or roofs near the drop spot", "Gate widths and road access to the site", "A firm, level base for the container"] },
      { h: "Permissions and rules", p: ["Some sites need permission for a container, and building sites may have delivery rules and booking times. Check with your landlord, site manager or local council if you're unsure. Add site contacts and any rules to your job."] },
      { h: "Collecting from a depot or private seller", p: ["If you've bought a container, add the collection address, opening times and any release reference. Make sure the seller or depot can load it, or that the driver will be able to lift it."] },
      { h: "Book the move", p: ["Post your container job with the size, weight, photos of the drop spot and access notes. Approved drivers with suitable vehicles can send quotes through a Bid Job, or you can set your own price with a Fixed Price Job. You can follow the delivery live and get photo proof when it's placed."] },
    ],
    faqs: [
      { q: "Can you deliver a container to a farm or field?", a: "Often yes, if the ground is firm enough and the vehicle can reach. Add photos and ground conditions so drivers can check." },
      { q: "Do I need a crane on site?", a: "Not usually. Many vehicles have their own crane. Say whether you have lifting equipment on site when you book." },
      { q: "Can you move a loaded container?", a: "Tell us what's inside and the total weight so a driver with a suitable vehicle can take the job." },
    ],
    links: [SV("shipping-container-transport"), SV("freight-and-haulage"), SV("machinery-haulage"), SV("building-materials-delivery"), BT.bid, BT.fixed],
  },
  {
    slug: "bid-jobs-vs-fixed-price-jobs", image: "heroHow",
    title: "Bid Jobs vs Fixed Price Jobs: Which to Choose | CargoOne",
    h1: "Bid Jobs vs Fixed Price Jobs: which should you choose?",
    description: "The difference between Bid Jobs and Fixed Price Jobs on CargoOne, when each works best, and when to use ASAP Transport or ASAP Recovery instead.",
    intro: "CargoOne gives you four ways to book: ASAP Transport, ASAP Recovery, Bid Jobs and Fixed Price Jobs. For planned jobs, the main choice is between Bid Jobs and Fixed Price Jobs. This guide explains how each one works and which suits different situations.",
    sections: [
      { h: "How Bid Jobs work", p: ["With a Bid Job, you post the details of what you need moving and approved drivers send their own quotes. You can compare the quotes and choose the driver you prefer. Bid Jobs suit jobs where you'd like to see a range of offers, or where the job is unusual and drivers may price it differently."] },
      { h: "How Fixed Price Jobs work", p: ["With a Fixed Price Job, you set the price you want to pay and drivers can accept it. There's no back-and-forth, and you know your price from the start. Fixed Price Jobs suit people who know what they want to pay and want a simple booking."] },
      { h: "When to choose a Bid Job", p: ["Bid Jobs often work well for:"], list: ["Larger or unusual jobs, such as caravans, containers or machinery", "Long-distance moves where prices can vary", "Jobs where you want to compare offers before deciding", "Flexible dates that drivers can fit around other work"] },
      { h: "When to choose a Fixed Price Job", p: ["Fixed Price Jobs often work well for:"], list: ["Regular or repeat jobs where you know a fair price", "Simple jobs with clear sizes and easy access", "Business deliveries where budgets are set", "When you want a quick, simple booking"] },
      { h: "When to use ASAP instead", p: ["If you need something moved now, use ASAP Transport. Your job goes to nearby drivers who are online, and you see when one accepts. If your vehicle has broken down, use ASAP Recovery, which you can book 24/7, with recovery drivers available around the clock."] },
      { h: "Tips for either booking type", p: ["Whichever you choose, give clear details. Sizes, weights, photos, access notes and timings help drivers understand the job. Jobs that are clearly described are easier for drivers to quote for or accept."] },
      { h: "What happens after a driver accepts", p: ["Once a driver accepts your job, you'll see who's coming and can follow them live on the map. For scheduled jobs, you confirm with a deposit once a driver takes it. At delivery, you get photo proof that the job is done."] },
    ],
    faqs: [
      { q: "Can I choose a different booking type later?", a: "You choose the booking type when you post a job. If you'd rather compare quotes than set a price, post it as a Bid Job." },
      { q: "Which is better for a house move?", a: "Many people choose a Bid Job for house moves so they can compare quotes. If you know what you want to pay, a Fixed Price Job is simpler." },
      { q: "Is ASAP Transport the same as a Bid Job?", a: "No. ASAP Transport is for jobs that need doing now and goes to nearby drivers who are online. Bid Jobs are for planned jobs where drivers send quotes." },
    ],
    links: [BT.bid, BT.fixed, BT.asap, BT.recovery, SV("man-and-van"), SV("house-removals"), ["Compare UK transport marketplaces", "/compare-transport-marketplaces"]],
  },
  {
    slug: "preparing-items-for-a-courier", image: "parcels",
    title: "Preparing Items for a Courier | CargoOne",
    h1: "Preparing items for a courier",
    description: "How to pack, measure and prepare items for a courier or man and van: packing materials, labelling, measuring, weight and access notes.",
    intro: "A little preparation makes any delivery quicker and safer. Whether you're sending a single parcel, a piece of furniture or a van load of boxes, this guide covers how to pack, measure and describe your items, and what to tell the driver about access.",
    sections: [
      { h: "Choose the right packaging", p: ["Use strong boxes that are the right size for what's inside. Overfilled boxes can split, and half-empty boxes can crush. Fill gaps with paper or bubble wrap so items don't move around."], list: ["Double-walled boxes for heavy items", "Bubble wrap or paper for fragile items", "Blankets or furniture covers for large pieces", "Strong packing tape on every seam"] },
      { h: "Pack fragile items carefully", p: ["Wrap glass, ceramics and electronics individually. Pack them tightly so they can't move, and mark boxes clearly as fragile. For mirrors and pictures, protect corners with cardboard and tape across the glass. Mark the job as fragile so drivers know before they accept."] },
      { h: "Measure everything", p: ["Measure the height, width and depth of each large item. For furniture, measure at the widest points, including arms, legs and handles. Measure doorways and stairs at both addresses too. Accurate sizes help match the right vehicle and avoid surprises on the day."] },
      { h: "Estimate the weight", p: ["Give a rough weight for heavy items and boxes. Drivers use this to choose a suitable vehicle and decide whether two people are needed. Keep individual boxes to a weight that can be carried safely."] },
      { h: "Label clearly", p: ["Label every box with what's inside and where it's going. For deliveries to someone else, add their name and phone number. For multi-drop jobs, label items with the address they're going to."] },
      { h: "Describe access at both ends", p: ["Access affects how long a job takes. Tell drivers about:"], list: ["Floor levels, stairs and lifts", "Where the vehicle can park and any restrictions", "Narrow hallways, gates or tight corners", "Building rules, loading bays or booking times"] },
      { h: "Be ready on the day", p: ["Have everything packed and in one place before the driver arrives. Clear a path to the door. Make sure someone is at the pickup and drop-off, or add a contact who can meet the driver. You can follow your driver live and get photo proof at delivery."] },
      { h: "Book the right job", p: ["Need it moved now? Use ASAP Transport. Planning ahead? Post a Bid Job to compare quotes, or set your own price with a Fixed Price Job."] },
    ],
    faqs: [
      { q: "Will the driver bring packing materials?", a: "Packing isn't included as standard. Pack items before the driver arrives, and ask in the job if you need blankets or straps." },
      { q: "Should I take furniture apart?", a: "If an item won't fit through doors or into the vehicle, dismantle it before the driver arrives and keep fixings in a labelled bag." },
      { q: "What if my items are bigger than I said?", a: "The vehicle booked may not fit them. Measure carefully and update your job before the driver arrives." },
    ],
    links: [SV("same-day-courier"), SV("parcel-delivery"), SV("man-and-van"), SV("fragile-and-high-value-delivery"), BT.asap, BT.bid, BT.fixed],
  },
  {
    slug: "furniture-store-and-flat-pack-delivery", image: "furniture",
    title: "Getting Furniture Shop & Flat-Pack Purchases Delivered: Your Options | CargoOne",
    h1: "Getting furniture shop and flat-pack purchases delivered: your options",
    description: "Your options when a furniture store's own delivery doesn't suit: collect it yourself, use a man and van, or post a job and get quotes from local drivers.",
    intro: "You've found the right wardrobe or bookcase, but the store's own delivery is expensive, unavailable for your date or simply too slow. This guide explains your options, from collecting it yourself to posting a job for local drivers, and what to tell a driver so the collection goes smoothly.",
    sections: [
      { h: "When store delivery doesn't suit", p: ["Large furniture retailers, including stores such as IKEA, often offer their own delivery. Sometimes it's the right choice. Other times the next slot is days away, your postcode isn't covered, or you only need one or two boxes moved and the store service doesn't fit the job.", "CargoOne is independent and not connected with any retailer. If store delivery doesn't suit you, there are other ways to get your purchase home."] },
      { h: "Option 1: collect it yourself", p: ["If the boxes fit in your car, collecting it yourself is simple. Check the box sizes before you go, as flat-pack boxes are often longer and heavier than they look. Fold the seats down, bring blankets to protect the car and ask the store whether they have trolleys and help with loading.", "Long or heavy boxes can be awkward to carry alone, and a large order may need more than one trip."] },
      { h: "Option 2: book a man and van", p: ["A man and van is a good fit when the order is too big for your car or you'd like help carrying. The driver collects from the store's collection point, loads the boxes and brings them to your home. Say how many boxes there are and whether you need help carrying them inside."] },
      { h: "Option 3: post a job and get quotes", p: ["Post your job on CargoOne with the store, your address and what you've bought. Local drivers with suitable vehicles can send their price as a Bid Job, or you can set the price yourself as a Fixed Price Job. If it can't wait, ASAP Transport sends the job straight to available drivers nearby. You can book 24/7 and follow the driver live once they accept."] },
      { h: "What to tell the driver", p: ["Clear details help the driver collect the right items first time."], list: ["The store's address and the collection point, such as a click-and-collect desk or goods-out door", "Your order number and collection reference, ready to show at the store", "How many boxes or pieces there are, and the size of the largest", "Whether the furniture is flat-packed or already assembled", "Floors, stairs and lifts at your home, and whether you need help carrying"] },
    ],
    faqs: [
      { q: "Can a driver collect from the store for me?", a: "Yes. Add the store address, your order number and collection reference, and any ID the store asks for. Check the store's rules on who can collect an order." },
      { q: "Will the driver assemble the furniture?", a: "No. Drivers collect and deliver. Arrange assembly separately if you need it." },
    ],
    links: [SV("wardrobe-and-flat-pack-delivery"), SV("furniture-delivery"), SV("sofa-delivery"), SV("marketplace-collection"), SV("large-item-courier"), ["Post a job", "/get-quote"], BT.bid, BT.fixed],
  },
  {
    slug: "how-to-collect-a-car-from-copart-or-a-car-auction", image: "/images/car-transporter-hero.webp",
    title: "Copart Collection: How to Collect an Auction Car | CargoOne",
    h1: "How to collect a car from Copart or a car auction",
    description: "Collecting a car from Copart or another auction: lot number, release details, collection deadlines, non-runners and booking a car transporter or recovery truck.",
    intro: "Winning a car at Copart or another online auction is the easy part. Getting it home can be harder, especially if the yard is miles away or the car doesn't run. This guide explains what to have ready, what to check in the auction's own terms and how to book a driver with the right vehicle.",
    sections: [
      { h: "What to have ready before you book", p: ["Auction yards are busy, and drivers can only collect a vehicle when the paperwork is in order. Before you post a job, gather the details the auction gives you after you win.", "Have these to hand:"], list: ["The lot or stock number for the vehicle", "Proof of purchase or the release details the auction provides", "The full yard address, including any collection gate or bay", "The yard's opening and collection times", "Any collection reference, PIN or authorisation the yard asks a driver to show"] },
      { h: "Check collection deadlines and storage charges", p: ["Most auctions give you a set time to collect a vehicle after the sale, and some charge for storage after that. These rules are set by each auction, not by CargoOne, so read the auction's own terms or ask the yard directly.", "Knowing your deadline helps you choose how to book. If you have a few days, a scheduled job gives drivers time to fit you in. If the deadline is close, ASAP Recovery or ASAP Transport sends your job to drivers who are online now."] },
      { h: "Runner or non-runner?", p: ["Auction listings often say whether a car starts, drives or is a non-runner. Use that information, along with any photos, to describe the car honestly. It changes the vehicle a driver needs to bring.", "A car that drives can usually go on a car transporter or trailer. A non-runner, or a car with damage to the wheels, steering or brakes, may need a recovery truck with a winch. If you aren't sure, say so and add the auction photos so drivers can judge for themselves."] },
      { h: "Keys or no keys", p: ["Some auction cars come with keys and some don't. Check the listing and tell drivers clearly. A car without keys may be locked in gear or have the steering locked, which makes it harder to load and may need extra equipment such as skates.", "If the keys are held separately at the yard office, mention that too, so the driver knows to collect them before loading."] },
      { h: "Get quotes before or after you bid", p: ["You don't have to wait until you've won to find out about transport. Post the job as a Bid Job with the yard location and your address, and approved drivers with suitable vehicles can send quotes. Comparing quotes early helps you plan your total spend before you bid.", "If you've already won, a Bid Job still lets you compare drivers. If you know what you want to pay, you can set the price yourself with a Fixed Price Job and let a driver accept it."] },
      { h: "How booking works on CargoOne", p: ["Describe the job, including the car, its condition, the yard and where it's going. Create a free account, then enter the 6-digit code we email you. Your job is posted and you can see quotes or prices from drivers. All drivers are document-checked before they're approved to take jobs.", "You can book 24/7, with drivers available around the clock. Once a driver accepts, you can message them through the app and follow them live on the map."] },
    ],
    faqs: [
      { q: "Can a driver collect from Copart for me?", a: "Yes, as long as the auction allows a third party to collect. Check the auction's own collection rules and add any release details or references the yard needs to the job." },
      { q: "What if the car won't start at the yard?", a: "Describe it as a non-runner when you book. Drivers with recovery trucks can winch it on, so it doesn't need to drive." },
      { q: "Can I book collection the same day?", a: "For urgent collections, ASAP Recovery sends your job to recovery drivers who are online now. Timing depends on which drivers are nearby, so arrival times can't be promised." },
    ],
    links: [SV("vehicle-recovery"), SV("non-runner-car-transport"), SV("car-transport"), BT.bid, BT.recovery],
  },
  {
    slug: "how-to-move-a-sofa-or-one-large-item", image: "furniture",
    title: "How to Move a Sofa: Step-by-Step Guide | CargoOne",
    h1: "How to move a sofa or one large item",
    description: "How to move a sofa or one large item: measuring doors and stairs, taking it apart, one or two people, van size and booking a driver 24/7.",
    intro: "Moving just one big item, such as a sofa, wardrobe or fridge freezer, doesn't need a full removals booking. It does need a bit of planning so the item fits through the door, into the van and into its new room. This guide covers the steps that make a single-item move go smoothly.",
    sections: [
      { h: "Measure the item and the doorways", p: ["Measure the height, width and depth of the item, including any arms, legs or handles that stick out. Then measure the doorways, hallways and stair turns at both ends. Many sofas only fit through a door when tipped on end, so measure the diagonal depth too.", "If the item has removable legs, cushions or doors, take them off before the driver arrives. It makes the item lighter and easier to fit through tight spaces."] },
      { h: "One person or two?", p: ["Smaller items like an armchair can often be moved by one driver, especially if you can help carry. Heavier or bulkier items, such as a corner sofa, a wardrobe or an American-style fridge freezer, usually need two people to carry safely.", "Say clearly in your job whether you can help or whether you need full help loading and unloading. Drivers see this before they accept, so they can bring the right help."] },
      { h: "Protect the item", p: ["Wrap the item in blankets, dust sheets or bubble wrap to protect it from scuffs. Cover corners and legs, and tape drawers and doors closed with low-tack tape. For fabric sofas, a plastic cover keeps them clean and dry if it's raining at either end.", "If something is fragile or valuable, mention it in the job and add photos."] },
      { h: "Stairs, lifts and parking", p: ["Access affects how long the job takes. Tell drivers about:"], list: ["The floor number at each address and whether there's a lift", "The size of the lift, if the item needs to go in it", "Narrow stairs, tight turns or low ceilings", "How close the van can park and whether a permit is needed"] },
      { h: "Choosing a van size", p: ["A single sofa or wardrobe usually fits in a medium or long wheelbase van. Very large items, or an item plus a few boxes, may need a Luton van. Heavy appliances may suit a van with a tail lift. If you aren't sure, give accurate sizes and photos and drivers can tell you whether their vehicle is suitable."] },
      { h: "Fixed Price Job or Bid Job?", p: ["For a single item, both booking types work well. A Fixed Price Job lets you set the price you want to pay, and a driver who's happy with it can accept. A Bid Job lets drivers send their own quotes, so you can compare them and choose. If the item needs moving today, ASAP Transport sends the job to nearby drivers who are online.", "To book, describe the job, create a free account and enter the 6-digit code we email you. Your job is then posted and you see quotes or prices."] },
    ],
    faqs: [
      { q: "Will the driver take the sofa upstairs?", a: "Say exactly where the item needs to go, including floors and stairs, and whether you need help carrying. Drivers see this before they accept." },
      { q: "Can a driver collect from a shop or a private seller?", a: "Yes. Add the pickup address and the seller's contact details, and check the item is ready to collect." },
      { q: "What if the sofa doesn't fit through the door?", a: "Measure carefully before booking. If an item may need dismantling, do it beforehand or mention it in the job, as drivers don't dismantle furniture as standard." },
    ],
    links: [SV("sofa-delivery"), SV("single-item-delivery"), SV("large-item-courier"), BT.fixed, BT.bid],
  },
  {
    slug: "same-day-courier-and-man-and-van-how-it-works", image: "parcels",
    title: "Same-Day Courier and Man and Van: How It Works | CargoOne",
    h1: "Same-day courier and man and van: how it works",
    description: "How same-day courier and man and van bookings work: when to use ASAP Transport, what drivers need to know, being ready at pickup and following your driver live.",
    intro: "Sometimes a delivery can't wait until tomorrow. A forgotten document, a part for a broken machine or a piece of furniture you need moved today all call for a same-day booking. This guide explains how same-day jobs work on CargoOne and how to give them the best chance of going smoothly.",
    sections: [
      { h: "ASAP Transport or schedule ahead?", p: ["ASAP Transport is for jobs that need doing now. Your job goes straight to nearby drivers who are online, and you see when one accepts. It suits urgent parcels, small moves and items you need collected today.", "If the job can wait a day or more, scheduling ahead as a Bid Job or Fixed Price Job gives drivers time to plan. It's often the better choice for larger moves or long journeys."] },
      { h: "What details drivers need", p: ["The first driver to accept needs the right vehicle, so clear details matter. Include:"], list: ["The exact pickup and drop-off addresses", "What you're sending, with sizes and rough weight", "How many items there are", "Access notes, such as stairs, lifts and parking", "A contact name and phone number at each end"] },
      { h: "Be ready at pickup", p: ["Same-day jobs move quickly, so have everything ready before you book. Pack items securely, label them clearly and put them near the door. Make sure someone is at the pickup to hand items over, and that someone will be at the drop-off to receive them.", "Keep your phone close after booking, as the driver may call or message with a quick question. Double-check the addresses and postcodes before you post, and add clear notes about where to park and which entrance to use. If the item is heavy, say how many people it needs to lift it safely.", "If a business is collecting or receiving, check their opening hours and add any reference numbers to the job."] },
      { h: "Follow your driver", p: ["Once a driver accepts, you can follow them live on the map and message them through the app. When the item is delivered, you get photo proof of delivery, so you know it arrived even if you weren't there."] },
      { h: "Why arrival times can vary", p: ["Same-day jobs depend on which drivers are online and nearby when you book. In busy areas a driver may accept quickly. In quieter areas, or late at night, it can take longer. Traffic and the driver's current job also affect timing.", "That's why we don't promise arrival times. What you do get is a clear view of when a driver accepts and where they are on the way."] },
      { h: "How to book", p: ["Describe the job, create a free account and enter the 6-digit code we email you. Your job is posted and you see the price. You can book 24/7, with drivers available around the clock, and every driver is document-checked before they're approved."] },
    ],
    faqs: [
      { q: "Can I book a man and van for today?", a: "Yes. Use ASAP Transport and describe the items and access. Nearby drivers who are online can accept the job." },
      { q: "What if no driver accepts straight away?", a: "It depends on who is online nearby. Check your details are clear, and consider scheduling ahead if the job can wait." },
      { q: "Can I send something across the country the same day?", a: "Long journeys are possible, but timing depends on distance and driver availability. For long runs, scheduling ahead often works better." },
    ],
    links: [SV("same-day-courier"), SV("man-and-van"), SV("parcel-delivery"), BT.asap, BT.bid],
  },
  {
    slug: "buying-a-car-far-away-how-to-get-it-delivered", image: "/images/car-transporter-hero.webp",
    title: "Bought a Car Far Away? How to Get It Delivered | CargoOne",
    h1: "Bought a car far away? How to get it delivered",
    description: "How to get a car delivered after buying it from a private seller or dealer far away: arranging collection, documents and keys, condition photos and choosing a vehicle.",
    intro: "The right car isn't always down the road. If you've bought one from a private seller or dealer in another part of the country, you may not want to travel there and drive it back. This guide explains how to arrange delivery, what to agree with the seller and how to choose the right transport.",
    sections: [
      { h: "Agree collection with the seller", p: ["Before you book, agree with the seller when the car can be collected and who will hand it over. Check they're happy for a driver to collect on your behalf, and ask about parking and access at their address.", "If you're buying from a dealer, check their opening hours and their own rules for releasing a vehicle to a third party. Add the seller's name and phone number to the job so the driver can contact them.", "If the car is coming from an auction yard or a dealer, check their own rules for collection, such as opening times, release paperwork and whether they allow a third party to collect. Add any references they give you to the job, so the driver has everything ready when they arrive."] },
      { h: "Documents and keys", p: ["Make sure the paperwork you need is sorted before collection day. Agree with the seller how documents and spare keys will reach you, whether they travel with the car or are posted separately.", "Tell the driver what to expect at collection, for example a set of keys, a service book or a locking wheel nut key."] },
      { h: "Take condition photos", p: ["Ask the seller to take clear photos of the car on collection day, or ask the driver to note its condition when loading. Photos from all sides, plus the mileage, give you a record of how the car left.", "At delivery, check the car before signing anything and compare it with the photos. You'll also get photo proof of delivery through the app."] },
      { h: "Transporter or recovery truck?", p: ["If the car drives, a car transporter or trailer is usually the right choice. Low or valuable cars may suit an enclosed trailer. If the car doesn't run, or you aren't sure, a recovery truck with a winch can load it safely.", "Describe the car's make, model and condition honestly, and add photos. Drivers can then check their vehicle is suitable before they accept."] },
      { h: "Flexible dates help", p: ["Long-distance car moves are easier to arrange when your dates are flexible. Drivers already heading that way may be able to fit your job in. If you need the car by a set day, say so clearly in the job."] },
      { h: "Post a Bid Job and compare quotes", p: ["A Bid Job lets approved drivers with suitable vehicles send you quotes, so you can compare them and choose. If you know what you want to pay, a Fixed Price Job lets you set the price. Describe the job, create a free account and enter the 6-digit code we email you, and your job is posted."] },
    ],
    faqs: [
      { q: "Do I need to be at the collection?", a: "No, as long as the seller agrees to hand the car over. Add their contact details to the job." },
      { q: "Can the car be delivered to my work or a garage?", a: "Yes. Add the delivery address and a contact there, and check they're happy to receive it." },
      { q: "Are drivers checked?", a: "Yes. Drivers are document-checked before they're approved to take jobs on CargoOne." },
    ],
    links: [SV("car-transport"), SV("classic-car-transport"), SV("non-runner-car-transport"), BT.bid, BT.fixed],
  },
  {
    slug: "student-and-small-flat-moves-guide", image: "house_moves",
    title: "Student and Small Flat Moves: A Simple Guide | CargoOne",
    h1: "Student and small flat moves: a simple guide",
    description: "A simple guide to student and small flat moves: van sizes, packing, end-of-tenancy timing, sharing a move with flatmates, parking and helping to carry.",
    intro: "Moving out of halls or a small flat doesn't need a big removals lorry. With a bit of planning, a man and van can move everything in one trip. This guide covers how to choose a van, pack, time the move and share it with flatmates.",
    sections: [
      { h: "What fits in a small or large van", p: ["A small van suits a room's worth of boxes, bags and a few small items such as a desk chair or bedside table. A long wheelbase or Luton van suits a small flat with a bed, sofa, wardrobe and plenty of boxes.", "List your larger items and roughly how many boxes and bags you have. Drivers can then tell you whether their vehicle is big enough."] },
      { h: "Packing tips", p: ["Strong boxes stack better than bags and protect your things. Keep boxes to a weight you can lift, and put heavy items such as books in small boxes.", "A few simple habits help:"], list: ["Label each box with the room and what's inside", "Wrap glasses and plates in clothes or towels", "Keep chargers, documents and keys in a bag you carry yourself", "Take duvets and pillows in large bags to fill gaps in the van"] },
      { h: "End-of-tenancy timing", p: ["If you're leaving a rented flat or halls, check when your tenancy ends and when you need to return keys. Leave time for cleaning and a final check before the deadline. Booking the van a day or two before the end gives you a buffer if anything goes wrong.", "If you're moving into a new place, check when you can collect the keys, so the van isn't waiting outside.", "The start and end of term are busy times for student moves, as many people move on the same few days. Booking a little earlier gives you more choice. If your dates are flexible, moving a day before or after the busiest days can make things easier, and parking near halls is often quieter."] },
      { h: "Sharing a move with flatmates", p: ["If you and your flatmates are moving to different places, one van can often do the lot. Add each drop-off as a separate stop and label boxes with the person and address they're going to.", "Agree in advance who is paying and that everyone is packed and ready at the same time."] },
      { h: "Parking and access", p: ["City-centre flats and student streets often have tight parking. Check where the van can stop at both ends, and whether a permit or a loading bay is needed. Tell drivers about stairs, lifts and long walks from the parking spot."] },
      { h: "Helping to carry", p: ["Many small moves are quicker when you help carry. Say in your job whether you can help or whether you need the driver to do all the lifting. Drivers see this before they accept.", "To book, describe the job, create a free account and enter the 6-digit code we email you. Your job is posted and you can see quotes from drivers, or set your own price as a Fixed Price Job."] },
    ],
    faqs: [
      { q: "Can I book a move for this weekend?", a: "Yes. Pick your date and post the job. For a move today, use ASAP Transport." },
      { q: "Can the van stop at two addresses?", a: "Yes. Add each pickup and drop-off as a stop when you describe the job." },
      { q: "Do drivers provide boxes?", a: "Not as standard. Have everything packed and ready before the driver arrives." },
    ],
    links: [SV("student-moves"), SV("man-and-van"), SV("house-removals"), BT.bid, BT.fixed],
  },
  {
    slug: "how-to-post-a-job-on-cargoone", image: "heroHow",
    title: "How to Post a Job on CargoOne, Step by Step | CargoOne",
    h1: "How to post a job on CargoOne, step by step",
    description: "Step-by-step guide to posting a job on CargoOne: choosing a service, adding addresses, items and photos, picking a booking type, verifying your email and what happens next.",
    intro: "Posting a job on CargoOne takes a few minutes. You describe what needs moving, create a free account and confirm your email, and drivers can then see your job. This guide walks through each step so you know what to expect.",
    sections: [
      { h: "Step 1: choose the service", p: ["Start by choosing what you're moving, such as a parcel, furniture, a house move or a vehicle. Picking the right service helps match your job with drivers who have suitable vehicles."] },
      { h: "Step 2: add addresses and items", p: ["Enter the pickup and drop-off addresses. Then describe the items, with sizes, rough weight and how many there are. Add access details for both ends, such as stairs, lifts and parking, and whether you can help carry."] },
      { h: "Step 3: add photos", p: ["Photos help drivers understand the job. Add a picture of each large item, any awkward access and, for vehicles, the car from a few angles. Clear photos mean fewer questions and a better match.", "Photos taken in good light work best. If an item is going through a narrow hallway or up tight stairs, a quick photo of the route can help a driver decide how many people the job needs."] },
      { h: "Step 4: choose a booking type", p: ["There are four ways to book:"], list: ["Bid Jobs: drivers send their own quotes and you choose", "Fixed Price Jobs: you set the price and a driver accepts it", "ASAP Transport: your job goes to nearby drivers who are online now", "ASAP Recovery: for broken-down or non-running vehicles that need recovering"] },
      { h: "Step 5: create a free account and enter your code", p: ["Create a free account with your name, email and password. We'll email you a 6-digit code. Enter it to confirm your email and your job is posted.", "If the code doesn't arrive within a few minutes, check your spam or junk folder. You can also press \"Resend code\" to get a new one."] },
      { h: "Step 6: what happens next", p: ["Once your job is posted, you see quotes or prices from drivers. Choose the one that suits you. All drivers are document-checked before they're approved.", "If you posted a Bid Job, you may receive more than one quote. Look at what each driver offers, their vehicle and any message they send, not just the price. Choose the quote that best fits your job. If you set a Fixed Price Job, a driver who is happy with your price can accept it. For ASAP Transport and ASAP Recovery, you see the price before you confirm, and the job goes to nearby drivers who are online.", "After booking, you can message your driver through the app, follow them live on the map and get photo proof of delivery when the job is done. You can book 24/7, with drivers available around the clock."] },
    ],
    faqs: [
      { q: "Is it free to post a job?", a: "Yes. Creating an account and posting a job are free." },
      { q: "I didn't get my 6-digit code. What should I do?", a: "Check your spam or junk folder, then press \"Resend code\". If it still doesn't arrive, contact us." },
      { q: "Can I change my job after posting it?", a: "You can update details before a driver accepts. If a driver has already accepted, message them through the app so they know about the change. For bigger changes, such as a different address or extra items, it may be simpler to cancel and post a new job with the right details." },
    ],
    links: [BT.bid, BT.fixed, BT.asap, BT.recovery, SV("man-and-van")],
  },
  {
    slug: "recovery-truck-vs-car-transporter", image: "/images/recovery-truck-hero.webp",
    title: "Recovery Truck vs Car Transporter: Which Do You Need? | CargoOne",
    h1: "Recovery truck vs car transporter: which do you need?",
    description: "Recovery truck or car transporter? How they differ, when to use each, and how to book ASAP Recovery, a Bid Job or a Fixed Price Job with CargoOne.",
    intro: "Recovery trucks and car transporters both move vehicles, but they suit different jobs. Picking the right one helps your job reach drivers with the right equipment. This guide explains the difference and how to book each on CargoOne.",
    sections: [
      { h: "What a recovery truck does", p: ["A recovery truck usually carries a single vehicle. It has a winch, so it can load a car that won't start, drive or steer. Recovery trucks are the usual choice for breakdowns, accidents, non-runners and urgent jobs where a car is stuck at the roadside or in a car park."] },
      { h: "What a car transporter does", p: ["A car transporter is built for planned moves. Many can carry several cars at once, which suits dealers, auction collections and long-distance runs. Cars usually need to drive on, although some transporters also carry a winch."] },
      { h: "Side by side", p: ["A quick way to decide:"], list: ["Recovery truck: one vehicle, winch, breakdowns, accidents, non-runners, urgent jobs", "Car transporter: planned moves, often several cars, dealers and auctions, long distance", "Not sure? Describe the car's condition and add photos, and drivers can tell you if their vehicle suits the job"] },
      { h: "Broken down now? Use ASAP Recovery", p: ["If your car has broken down or needs moving urgently, use ASAP Recovery. Your job goes to recovery drivers nearby who are online now. Book 24/7. If you or anyone is in danger, call 999 first."] },
      { h: "Planned move? Post a Bid Job or Fixed Price Job", p: ["For a planned move, post your job free as a Bid Job and receive offers, or set your price as a Fixed Price Job. Add the car's make, model and condition, the collection and delivery addresses, and your dates.", "You pay CargoOne's booking fee by card to confirm the booking. The driver's price is paid directly to the driver on delivery."] },
      { h: "What to tell drivers", p: ["Whichever vehicle you need, clear details help:"], list: ["Whether the car starts, drives, steers and brakes", "Whether you have the keys", "Where the car is parked and how easy it is to reach", "Any low ground clearance or damage to the wheels", "Where the car needs to go and who will receive it"] },
    ],
    faqs: [
      { q: "Can a recovery truck move a car that drives?", a: "Yes. Recovery trucks can move running cars too, which can suit a single car going a short distance." },
      { q: "Can a car transporter take a non-runner?", a: "Some can, if they have a winch. Say the car is a non-runner when you post the job so drivers can check." },
      { q: "Which areas do you cover?", a: "England, Scotland, Wales and Northern Ireland." },
    ],
    links: [SV("vehicle-recovery"), SV("car-transport"), SV("non-runner-car-transport"), BT.recovery],
  },
  {
    slug: "large-item-courier-guide", image: "/images/guide-large-item-hero.webp",
    title: "Large Item Courier UK: Send Big, Heavy and Bulky Items | CargoOne",
    h1: "Large item courier: how to send big and bulky items in the UK",
    description: "A courier for items too big for a parcel service: sofas, wardrobes, gym equipment and flat-pack. How to measure, pack and book a van driver.",
    intro: "Some things are simply too big for a parcel service. Sofas, wardrobes, gym equipment, bikes in their boxes, garden furniture and large flat-pack orders all need a van and a driver who can collect and deliver them as one job. This guide explains how a large item courier works, what to measure and prepare, and how to book a driver on CargoOne.",
    sections: [
      { h: "What counts as a large item", p: ["Parcel networks usually set limits on weight and size, and anything beyond them is turned away or charged as an exception. A large item courier collects the item from one address and takes it straight to another in a van, without sorting depots or conveyor belts.", "Typical large items include:"], list: ["Sofas, beds, wardrobes and dining tables", "Fridges, washing machines and other appliances", "Treadmills, rowing machines and weight benches", "Garden furniture, sheds in kit form and hot tub covers", "Large boxes, artwork and items bought online or at auction"] },
      { h: "Measure and weigh before you book", p: ["The most useful thing you can do is give accurate sizes. Measure the height, width and depth of each item, including any packaging, and estimate the weight. Drivers use this to decide which van fits and whether one or two people are needed.", "Mention anything awkward, such as fixed legs, glass panels or an item that cannot be tipped on its side. A few extra lines in your job save problems on the day."] },
      { h: "Packing and protecting large items", p: ["Large items are rarely boxed, so protection matters. Wrap soft furniture in plastic covers, use blankets or bubble wrap on corners and glass, and tape drawers and doors shut. Remove loose parts such as shelves, cushions and feet and pack them separately.", "If the item is fragile or high value, say so in the job so drivers can bring extra blankets and straps."] },
      { h: "Access, stairs and help carrying", p: ["Access affects a large item job as much as distance. Tell drivers the floor number, whether there's a lift, how far the van can park from the door and about any narrow stairs or tight turns.", "Some items can be moved by one driver. Heavier or bulkier pieces need two people. If you can help carry, say so. If you need full help at both ends, make that clear so drivers can plan for it."] },
      { h: "How to book a large item courier on CargoOne", p: ["Post your job free with the pickup, drop-off, item sizes and access details. Choose how you want to book:"], list: ["Bid Jobs: document-checked drivers send you offers and you pick the one you like", "Fixed Price Jobs: set your own price and a driver accepts it", "ASAP Transport: for items that need moving today, sent to nearby drivers who are online"] },
    ],
    faqs: [
      { q: "Can a courier collect a large item from a private seller?", a: "Yes. Add the seller's address as the pickup and their name and phone number in the job, and let them know a driver is coming." },
      { q: "Do I need to be there when the item is collected?", a: "Someone needs to be there to hand the item over and sign off at both ends. It doesn't have to be you, as long as the job has their contact details." },
      { q: "What if the item is bigger than I said?", a: "The driver may not be able to take it if it doesn't fit the van. Measure carefully and update your job before a driver accepts if anything changes." },
      { q: "Can I send several large items in one job?", a: "Yes, as long as they fit in one vehicle. List every item with its size so drivers can check the space." },
    ],
    links: [SV("large-item-courier"), SV("single-item-delivery"), SV("furniture-delivery"), BT.bid, BT.fixed, BT.asap],
  },
  {
    slug: "washing-machine-and-appliance-delivery", image: "/images/guide-appliance-hero.webp",
    title: "Washing Machine and Fridge Freezer Delivery UK | CargoOne",
    h1: "Washing machine and appliance delivery: a practical guide",
    description: "How to move or deliver a washing machine, fridge freezer, cooker or dryer: preparing it, transit bolts, access, help carrying and booking a driver.",
    intro: "Washing machines, fridge freezers, tumble dryers and cookers are heavy, awkward and easy to damage if they're moved the wrong way. Whether you've bought one second-hand, are moving home or need one taken to a new address, this guide explains how to prepare an appliance for transport and how to book a driver on CargoOne.",
    sections: [
      { h: "Prepare the appliance before collection", p: ["Disconnect and drain the appliance before the driver arrives. Drivers move appliances; they don't plumb them in or disconnect gas or water.", "Before collection:"], list: ["Washing machines: drain the water and fit the transit bolts if you have them", "Fridges and freezers: empty, defrost and dry them the day before", "Cookers: have gas cookers disconnected by a qualified engineer", "Tape doors shut and coil cables and hoses so nothing trails"] },
      { h: "Transport fridges and freezers upright", p: ["Fridges and freezers are best kept upright during the journey. Tell drivers so they can secure the appliance standing up. Many manufacturers advise waiting a few hours before switching a fridge back on after it has been moved, so check the instructions for your model."] },
      { h: "Weight, access and help carrying", p: ["Appliances are heavy for their size, so most need two people or a sack truck. Tell drivers the floor number, whether there's a lift, steps at the entrance and how far the van can park from the door.", "If the appliance is going into a kitchen or utility room, say where it needs to go. If you need it left at the door, say that instead."] },
      { h: "Second-hand appliances and marketplace buys", p: ["If you've bought an appliance from a private seller, ask them to disconnect and drain it before the collection day. Add their name, address and phone number to the job, and check the appliance's size so the driver brings the right vehicle."] },
      { h: "How to book appliance delivery on CargoOne", p: ["Post your job free with the appliance type, size, pickup, drop-off and access details. Choose Bid Jobs to receive offers from document-checked drivers, Fixed Price Jobs to set your own price, or ASAP Transport if it needs moving today."] },
    ],
    faqs: [
      { q: "Will the driver install my washing machine?", a: "No. Drivers collect and deliver. Plumbing in, connecting gas or wiring should be done by a qualified person." },
      { q: "Can my old appliance be taken away at the same time?", a: "You can add it as a second item or stop in your job. Say where it needs to go, such as a recycling centre, so drivers can plan." },
      { q: "Can a fridge be laid on its side?", a: "It's best kept upright. Mention this in your job so the driver can secure it standing up." },
      { q: "Can I move several appliances in one job?", a: "Yes, as long as they fit in one vehicle. List each one with its size." },
    ],
    links: [SV("appliance-delivery"), SV("single-item-delivery"), SV("large-item-courier"), SV("man-and-van"), BT.bid, BT.fixed],
  },
  {
    slug: "how-to-transport-a-van", image: "/images/van-road-hero.webp",
    title: "How to Transport a Van in the UK | CargoOne",
    h1: "How to transport a van in the UK",
    description: "Ways to transport a van in the UK when it can't or shouldn't be driven: van size and weight, non-runners, access, paperwork and booking a transporter.",
    intro: "Vans are moved for all kinds of reasons: a new purchase from a dealer far away, a non-runner going to a garage, a conversion project, or a fleet vehicle that needs relocating. Because vans are bigger and heavier than cars, the transport needs a bit more planning. This guide explains what to tell drivers and how to book van transport on CargoOne.",
    sections: [
      { h: "Ways a van can be moved", p: ["Most vans travel on a recovery truck or a vehicle transporter. Smaller vans can go on the same transporters as cars, while larger panel vans, Lutons and campervans need a truck rated for their size and weight.", "If the van is a non-runner, the driver needs a winch or a way to load it safely, so say so clearly in the job."] },
      { h: "Tell drivers the size and weight", p: ["The van's length, height and weight decide which truck can carry it. Give the make, model and wheelbase, and say if it has a roof rack, high roof, tail lift or conversion. A loaded van weighs much more than an empty one, so empty it before collection if you can."] },
      { h: "Non-runners and damaged vans", p: ["Describe the van's condition honestly: does it start, steer and brake, are the wheels and tyres usable, and is the handbrake working? A van that won't roll needs different equipment from one that just won't start. Accurate details mean the right truck is sent first time."] },
      { h: "Access, keys and paperwork", p: ["Tell drivers about access at both ends, such as low bridges, narrow lanes, gravel drives or height-restricted car parks. Arrange for the keys and any release paperwork to be ready, especially when collecting from a dealer, auction or garage. Add the contact name and number for each end in your job."] },
      { h: "How to book van transport on CargoOne", p: ["Post your job free with the van details, condition, pickup and drop-off. Choose Bid Jobs to get offers from document-checked drivers, or set your own price with a Fixed Price Job. If the van has broken down and needs moving now, use ASAP Recovery."] },
    ],
    faqs: [
      { q: "Can a campervan or motorhome be transported?", a: "Yes, but give its exact length, height and weight, as larger campervans need a heavier truck." },
      { q: "Can a van be moved if it doesn't start?", a: "Yes. Say it's a non-runner and whether it rolls and steers, so a driver with the right equipment can take the job." },
      { q: "Do I need to empty the van first?", a: "It's best to. Tools and stock add weight and can move during the journey." },
      { q: "Can I move more than one van?", a: "Post one job per van, or explain in a single job if they're going between the same addresses." },
    ],
    links: [SV("van-transport"), SV("car-transport"), SV("vehicle-recovery"), BT.bid, BT.fixed, BT.recovery],
  },
  {
    slug: "pallet-delivery-for-small-businesses", image: "/images/guide-pallet-hero.webp",
    title: "Pallet Delivery for Small Businesses: A UK Guide | CargoOne",
    h1: "Pallet delivery for small businesses: a UK guide",
    description: "How small businesses can arrange pallet delivery in the UK, including same-day pallets: sizes and weights, wrapping, loading, access and booking a driver.",
    intro: "Small businesses often need to move a pallet or two without signing up to a freight network. Stock to a customer, materials to a site, a delivery to a trade show or an urgent same-day pallet across the city: all of these can be booked as a single job. This guide explains how to prepare a pallet and book a driver on CargoOne.",
    sections: [
      { h: "Know your pallet size and weight", p: ["Give the pallet's footprint, height and total weight, including the goods. A standard UK pallet is 1200 x 1000 mm, and a Euro pallet is 1200 x 800 mm. The height and weight decide which vehicle can carry it and whether a tail lift is needed."] },
      { h: "Wrap and label the pallet", p: ["Stack goods evenly with heavy items at the bottom, then shrink-wrap the whole load to the pallet. Label it with the delivery address and a contact name. Say if the goods are fragile or must stay upright."] },
      { h: "Loading and unloading", p: ["Most pallets need a forklift, pallet truck or a van with a tail lift. Tell drivers what's available at each end:"], list: ["A forklift or pallet truck on site", "A loading bay, dock or level ground", "Whether a tail lift is needed", "Opening times and booking-in rules at the delivery address"] },
      { h: "Same-day and urgent pallets", p: ["If a pallet has to move today, ASAP Transport sends your job to nearby drivers who are online. For planned deliveries, posting a day or two ahead gives drivers time to fit your job around their routes, which can help with the price."] },
      { h: "How to book pallet delivery on CargoOne", p: ["Post your job free with the pallet size, weight, pickup, drop-off and loading details. Use Bid Jobs to receive offers from document-checked drivers, or a Fixed Price Job if you already know your budget."] },
    ],
    faqs: [
      { q: "Can I send a single pallet?", a: "Yes. One pallet is a normal job. Add its size and weight so the right vehicle is sent." },
      { q: "What if there's no forklift at the delivery address?", a: "Say so in the job. The driver will need a van with a tail lift and a pallet truck." },
      { q: "Can I book pallet deliveries regularly?", a: "Yes. Post a job each time, or use a Fixed Price Job with the same details for repeat routes." },
      { q: "Can a pallet go to a residential address?", a: "Yes, as long as there's safe access. Mention steps, narrow drives or parking limits." },
      { q: "How can I ship a pallet cheaply?", a: "Give the pallet's exact size and weight, say whether there's a forklift at each end, and choose a flexible date. Then post a Bid Job and compare offers, or use a Fixed Price Job for regular routes. Accurate details mean the right vehicle is sent and there are no surprises on the day." },
    ],
    links: [SV("pallet-delivery"), SV("business-and-retail-deliveries"), SV("same-day-courier"), BT.fixed, BT.bid, BT.asap],
  },
  {
    slug: "piano-transport-guide", image: "/images/guide-piano-hero.webp",
    title: "Piano Transport: How to Move a Piano Safely | CargoOne",
    h1: "Piano transport: how to move a piano safely",
    description: "How to transport or deliver a piano in the UK: upright and grand pianos, access, stairs, protecting the instrument and booking an experienced driver.",
    intro: "Pianos are heavy, top-heavy and delicate inside, so moving one is a job for people with the right equipment and experience. Whether it's an upright piano bought second-hand, a digital piano going to a new home or a grand piano heading to a venue, this guide explains what to plan and how to book piano transport on CargoOne.",
    sections: [
      { h: "Upright, grand or digital", p: ["Say exactly what type of piano you're moving. Upright pianos are tall and very heavy for their size. Grand pianos usually need their legs and lyre removed and travel on their side on a special board. Digital pianos and keyboards are lighter but still easy to damage.", "Give the make and model if you know it, plus the height, width and depth."] },
      { h: "Access is the most important detail", p: ["Most of the work in a piano move happens at the doors and stairs. Tell drivers about:"], list: ["Steps at the entrance and the number of floors", "Whether there's a lift and its size", "Narrow hallways, tight turns and low doorways", "How far the van can park from the door"] },
      { h: "Equipment and people", p: ["Moving a piano usually needs at least two people, a piano trolley or skid board, straps and blankets. Stairs may need more help. Say if you need the piano placed in a specific room, so drivers can plan the route through the building."] },
      { h: "Protecting the piano", p: ["Close and lock the lid if you can, and remove anything on top of the piano. Drivers wrap it in blankets for the journey. After a move, a piano often needs tuning once it has settled into its new room, so plan for that."] },
      { h: "How to book piano transport on CargoOne", p: ["Post your job free with the piano type, size, pickup, drop-off and full access details. Choose Bid Jobs to receive offers from document-checked drivers with suitable equipment, or set your own price with a Fixed Price Job."] },
    ],
    faqs: [
      { q: "Can a piano be moved up stairs?", a: "Often, yes, with enough people and the right equipment. Describe the stairs in detail so drivers can plan." },
      { q: "Does a piano need tuning after a move?", a: "Usually, yes. Most pianos need tuning once they have settled in their new room." },
      { q: "Can a piano be collected from a seller or auction?", a: "Yes. Add the pickup address, contact details and any collection reference in your job." },
      { q: "Is a digital piano easier to move?", a: "It's lighter, but still fragile. Keep the original box if you have it, or ask the driver to bring extra blankets." },
    ],
    links: [SV("piano-transport"), SV("fragile-and-high-value-delivery"), SV("house-removals"), BT.bid, BT.fixed],
  },
  {
    slug: "how-much-does-car-recovery-cost", image: "/images/recovery-truck-hero.webp",
    title: "How Much Does Car Recovery or Towing Cost? | CargoOne",
    h1: "How much does car recovery or towing cost?",
    description: "What changes the cost of car recovery or towing in the UK: distance, time of day, where the car is, its size and condition, and how to get a price for your job.",
    intro: "There's no single price for car recovery, because every breakdown is different. A small hatchback on a driveway with the keys is a simpler job than a heavy van with a flat tyre in an underground car park. This guide explains what recovery drivers think about when they price a job, so you can give the right details and get a price that fits.",
    sections: [
      { h: "What changes the price", p: ["A few things shape the price of every recovery job. Tell the driver about each one when you book:"], list: ["Distance from the car to where it needs to go", "Time of day and day of the week, as nights, weekends and bank holidays can be busier", "Where the car is: a driveway, the roadside, a car park, an underground garage or a motorway", "The size and weight of the vehicle, such as a small car, a large SUV or a van", "Its condition: whether the wheels turn, whether you have the keys, whether the steering lock is on, flat tyres or accident damage"] },
      { h: "Recovery to a garage or to your home", p: ["Where the car is going matters as much as where it starts. A short trip to a local garage is a different job from a long run back to your home in another town. If it's going to a garage, call them first to check they can take it and when they're open. If it's going home, check there's space for the recovery truck to unload."] },
      { h: "Per-mile pricing: why one rate doesn't fit every job", p: ["It's natural to think of recovery as a price per mile. Distance does matter, but it isn't the whole story. Loading a car that won't roll from a tight car park can take longer than the drive itself. A night-time call-out, a heavy vehicle or a car that needs a winch all add time and effort that a simple mileage rate doesn't cover.", "That's why a price for your exact job is more useful than a rate per mile."] },
      { h: "ASAP Recovery or a planned recovery", p: ["If you've broken down and need help now, book ASAP Recovery 24/7. Your job goes straight to recovery drivers who are online near you, and you can follow your driver live.", "If the car can wait, such as a non-runner on a driveway or a car going for repair next week, you can plan it. Post it as a Bid Job and drivers send you their quotes, or set your own price with a Fixed Price Job and let a driver accept it."] },
      { h: "What to tell the driver so the price is right first time", p: ["Clear details help drivers price your job properly and bring the right equipment. Add:"], list: ["The exact location, with a postcode or road name", "The make, model and size of the vehicle", "What's wrong, and whether it rolls, steers and brakes", "Whether you have the keys and the locking wheel nut key", "Where it needs to go, and who will be there to receive it", "Photos, if it's safe to take them"] },
    ],
    faqs: [
      { q: "How much do recovery drivers charge per mile?", a: "Distance is only one part of the price. The time of day, where the car is, its size and its condition all change the job. Enter your job details to see a price for your exact job." },
      { q: "How much does it cost to tow a car to a garage?", a: "It depends on the distance to the garage, where the car is now, the vehicle and whether it rolls and steers. Enter your job details to see a price for your exact job." },
      { q: "Is a recovery truck more expensive at night?", a: "It can be. Nights, weekends and bank holidays can be busier, and that can affect the price. Enter your job details to see a price for your exact job." },
      { q: "Can I get a price before I book?", a: "Yes. Enter your job details, including where the car is, where it's going and what's wrong, and you'll see a price before you book." },
      { q: "How can I find cheap car recovery near me?", a: "If you've broken down and need help now, choose ASAP Recovery. If the car is somewhere safe and can wait, post a Bid Job instead and compare offers from recovery drivers, or set your own price with a Fixed Price Job." },
    ],
    links: [SV("vehicle-recovery"), SV("non-runner-car-transport"), BT.recovery, BT.bid, BT.fixed],
  },
  {
    slug: "breaking-down-on-a-motorway", image: "/images/recovery-truck-hero.webp",
    title: "Breaking Down on a Motorway: What to Do | CargoOne",
    h1: "Breaking down on a motorway: what to do",
    description: "What to do if you break down on a motorway, with or without a hard shoulder, based on Highway Code advice, and how to book ASAP Recovery once you're safe.",
    intro: "Breaking down on a motorway is frightening, but knowing what to do helps you stay safe. This guide follows the Highway Code and National Highways advice. Your safety, and the safety of anyone with you, always comes first. If anyone is in danger, call 999.",
    sections: [
      { h: "If there is a hard shoulder", p: ["If you can, leave the motorway at the next exit or services. If you can't, pull onto the hard shoulder and stop as far to the left as you can, with your wheels turned to the left.", "Then:"], list: ["Switch on your hazard lights", "Get out using the left-hand doors, away from the traffic, and take any passengers with you", "Leave animals in the vehicle, unless it isn't safe to", "Wait behind the safety barrier, well away from the traffic, if it's safe to do so", "Don't try even simple repairs"] },
      { h: "If there is no hard shoulder", p: ["On motorways without a hard shoulder, try to get to an emergency area, the next exit or the services. Emergency areas are marked with blue signs showing an orange SOS phone.", "If you can't reach a place of safety and you stop in a live lane:"], list: ["Keep your seatbelt on", "Switch on your hazard lights", "Call 999 straight away", "Only get out if you're sure it's safe and there's a safe place to go, such as behind a barrier"] },
      { h: "If you have a puncture on the motorway", p: ["Don't change a tyre on the hard shoulder or in an emergency area. Traffic is very close and moving fast. Get to a place of safety if you can, follow the steps above, and call for help."] },
      { h: "Don't use a warning triangle on a motorway", p: ["A warning triangle can be useful on other roads, but the Highway Code says you should not place one on a motorway. Walking along the hard shoulder or into the road to put one down puts you at risk. Use your hazard lights instead, and keep away from the traffic."] },
      { h: "Once you're safe: book ASAP Recovery", p: ["If the vehicle is on a live motorway, it should first be moved by the official services. Once you and the vehicle are somewhere safe, such as a services car park, a recovery yard or off the motorway, you can book ASAP Recovery 24/7.", "Share as much as you can:"], list: ["Your exact location, with the motorway, direction and junction", "The nearest marker post number, shown on the small blue signs along the edge of the road", "The vehicle's make and model", "What's wrong and whether it rolls and steers", "Where you'd like it taken"] },
    ],
    faqs: [
      { q: "What should you do if your vehicle has a puncture on a motorway?", a: "Don't change the tyre on the hard shoulder. Leave at the next exit if you can. Otherwise stop on the hard shoulder or in an emergency area, switch on your hazard lights, get out using the left-hand doors and wait behind the barrier. Then call for help." },
      { q: "What do you do if you break down on a motorway without a hard shoulder?", a: "Try to reach an emergency area, the next exit or the services. If you stop in a live lane, keep your seatbelt on, switch on your hazard lights and call 999 straight away." },
      { q: "Should I stay in my car on the motorway?", a: "Usually it's safer to get out and stand behind a barrier, away from traffic. If you can't get out safely, stay in with your seatbelt on and hazard lights on, and call 999." },
      { q: "Can a recovery driver collect from a motorway?", a: "If the vehicle is on a live motorway, it should first be moved by the official services. Once it is somewhere safe, such as a recovery yard, you can book ASAP Recovery from there." },
    ],
    links: [SV("vehicle-recovery"), BT.recovery, ["What to do if your car breaks down", "/guides/what-to-do-if-your-car-breaks-down"]],
  },
  {
    slug: "car-transport-england-to-northern-ireland", image: "/images/car-transporter-hero.webp",
    title: "Car Transport England to Northern Ireland | CargoOne",
    h1: "Car transport from England, Scotland or Wales to Northern Ireland",
    description: "How to move a car from England, Scotland or Wales to Northern Ireland: ferry routes, driving it yourself or booking a transporter, dates, details and paperwork.",
    intro: "Moving a car between Great Britain and Northern Ireland means a sea crossing as well as a drive. Whether you've bought a car, you're moving home or you're sending a car to family, this guide explains how it works and what to include when you book. CargoOne covers Northern Ireland only, not the Republic of Ireland.",
    sections: [
      { h: "How cars get to Northern Ireland", p: ["Cars travel by road to a ferry port, cross by ferry and are then driven or carried on to the delivery address. The main car ferry routes to Northern Ireland are:"], list: ["Cairnryan in Scotland to Belfast", "Cairnryan in Scotland to Larne", "Liverpool (Birkenhead) to Belfast"] },
      { h: "Driving it yourself or booking a transporter", p: ["Driving the car yourself means a long drive, a ferry booking and a way to get home again. It suits a car that runs well and a trip you have time for.", "Booking a transporter means a driver collects the car, plans the crossing and delivers it. It suits non-runners, cars you've bought without seeing, and anyone who can't take the time off. You can follow the car live and get photo proof at delivery."] },
      { h: "Planning dates around ferry times", p: ["Ferries run to a timetable, so collection and delivery dates need some room. Give a collection window rather than a single hour if you can, and let the person at the delivery address know the car may arrive later in the day. Flexible dates also give drivers already making the crossing a better chance to take your car."] },
      { h: "What to include in your job", p: ["Clear details help drivers plan the whole trip, including the crossing. Add:"], list: ["The full collection and delivery addresses", "The make, model and size of the car", "Whether it runs, steers and brakes", "Where the keys will be and who will hand them over", "A contact name and phone number at each end"] },
      { h: "Paperwork", p: ["Check any requirements with the ferry operator before the move, and keep the car's documents ready for the driver if they're needed. If the car has been sold, make sure the seller and buyer have agreed how the logbook and keys will be handed over."] },
      { h: "How to book", p: ["Post your job free with both addresses and the car's details. Choose a Bid Job to receive quotes from document-checked drivers with suitable vehicles, or set your own price with a Fixed Price Job and let a driver accept it. Once a driver accepts, you can follow the car on the map."] },
    ],
    faqs: [
      { q: "How do I get a car from England to Northern Ireland?", a: "You can drive it to a ferry port such as Cairnryan or Liverpool and cross to Belfast or Larne, or book a driver to collect it, plan the crossing and deliver it. Post your job with both addresses and the car's details." },
      { q: "Can a non-running car be taken to Northern Ireland?", a: "Yes. Say exactly what works and what doesn't, so drivers with a winch or a suitable transporter can quote." },
      { q: "Can you collect from Northern Ireland and deliver to England?", a: "Yes. Jobs can go either way between Great Britain and Northern Ireland. Add both addresses when you post your job." },
      { q: "Do you deliver to the Republic of Ireland?", a: "No. CargoOne covers Northern Ireland only." },
      { q: "What's the cheapest way to transport a car to Northern Ireland?", a: "It depends on your time and the car. If it drives and you can travel, driving it to Cairnryan or Liverpool and taking the ferry yourself can work. If you'd rather book a driver, post a Bid Job with flexible dates and compare offers: drivers who already have a crossing planned can sometimes offer a better price. You can also set your own price with a Fixed Price Job." },
      { q: "How much does car transport from England to Northern Ireland cost?", a: "It depends on the distance to the ferry port, the crossing, the car's size and whether it runs, and your dates. Enter both addresses and the car's details to see a price for your exact job." },
    ],
    links: [SV("car-transport"), ["Car transport in Belfast", "/services/car-transport/belfast"], SV("non-runner-car-transport"), BT.bid, BT.fixed],
  },
  {
    slug: "car-transporter-hire-or-book-a-driver", image: "/images/car-transporter-hero.webp",
    title: "Car Transporter Hire or Book a Driver? | CargoOne",
    h1: "Car transporter hire or book a driver: which is better?",
    description: "Should you hire a car transporter or trailer, or book a driver to move your car? What hiring involves, licence checks, time and when booking a driver suits.",
    intro: "If you need to move a car, you can hire a car transporter or trailer and do it yourself, or book a driver who does the whole job. Both can work. This guide explains what hiring really involves and when booking a driver makes more sense, so you can choose the right option for your car.",
    sections: [
      { h: "What hiring involves", p: ["Hiring a car transporter or trailer means doing every step yourself:"], list: ["Collecting the vehicle or trailer from the hire company, and checking it over", "Driving to the car, loading it and strapping it down safely", "Driving to the delivery address and unloading", "Returning the vehicle or trailer on time, often on a different day"] },
      { h: "Licence and insurance checks", p: ["Before you hire, check that your driving licence covers the vehicle or the trailer and car combination you plan to use. The rules depend on when you passed your test and on the weights involved, so check the DVLA guidance on towing and vehicle weights. Ask the hire company what their insurance covers, both for the trailer and for the car you're carrying."] },
      { h: "Time and cost factors", p: ["Hire charges are only part of the picture. Think about fuel, the time it takes to collect and return the trailer, the drive there and back, and the time spent loading and strapping the car. A driver who does the whole job prices in their vehicle, their time and their experience, and you don't need to take a day off to do it."] },
      { h: "When booking a driver makes more sense", p: ["Booking a driver is often the simpler choice when:"], list: ["It's a one-off move and you don't tow often", "The car doesn't run and needs a winch to load", "The journey is long, or the car is at the other end of the country", "You haven't loaded or strapped a car onto a trailer before", "You don't have a suitable vehicle to tow with"] },
      { h: "How to book a car transporter driver on CargoOne", p: ["Post your job free with the collection and delivery addresses and the car's details, including whether it runs. Choose a Bid Job to receive quotes from document-checked drivers with car transporters or recovery trucks, or set your own price with a Fixed Price Job. Once a driver accepts, you can follow the car live and get photo proof at delivery."] },
    ],
    faqs: [
      { q: "Do I need a special licence to tow a car transporter trailer?", a: "It depends on your licence and the weights of the towing vehicle, the trailer and the car. Check the DVLA guidance on towing before you hire." },
      { q: "Is it cheaper to hire a car transporter or book a driver?", a: "It depends on the job. Hire charges, fuel, your time, the distance and whether you can load the car safely all play a part. Enter your job details to see a price for a driver to do the whole job, and compare it with the full cost of hiring." },
      { q: "Can a driver move a car that doesn't run?", a: "Yes. Say what works and what doesn't, and drivers with a winch or recovery truck can quote." },
      { q: "Can I book a single car transporter for one car?", a: "Yes. Post a job for one car and drivers with suitable vehicles can take it." },
    ],
    links: [SV("car-transport"), SV("non-runner-car-transport"), SV("auction-car-transport"), BT.bid, BT.fixed, ["Recovery truck vs car transporter", "/guides/recovery-truck-vs-car-transporter"]],
  },
  {
    slug: "how-to-send-a-bike-in-the-uk", image: "parcels",
    title: "How to Send a Bike in the UK | CargoOne",
    h1: "How to send a bike in the UK",
    description: "How to send a bike or e-bike in the UK, boxed or unboxed: preparing it, what changes the price and how to book a driver to collect and deliver it, tracked live.",
    intro: "Sending a bike can feel awkward. It's an odd shape, it has parts that bend and it's easy to scratch. The good news is that a driver with a van can carry a bike without a box. This guide explains how to prepare a bike, what to say about an e-bike and how to book.",
    sections: [
      { h: "Boxed or unboxed", p: ["If you have a bike box, use it, as it protects the frame and parts. If you don't, that's fine. A man and van or courier can carry a bike unboxed, upright or on its side, with blankets and straps to keep it secure. Say in the job whether the bike is boxed or not, so the driver knows what to expect."] },
      { h: "Preparing the bike", p: ["A few minutes of preparation helps the bike travel safely:"], list: ["Turn the handlebars so they sit in line with the frame", "Remove the pedals if you can", "Protect the rear derailleur with some padding or bubble wrap", "Remove lights, bottles, bags and other accessories", "Take photos of the bike before collection and add them to the job"] },
      { h: "Sending an e-bike", p: ["E-bikes are heavier than standard bikes, so give the weight if you know it. Remove the battery if possible and say in the job whether it's travelling with the bike or separately. Pack the charger and keys with the bike or keep them with you."] },
      { h: "What changes the price", p: ["The price depends on the distance, the size and weight of the bike, whether it's boxed, access at each end and how soon you need it moved. Sending several bikes at once, or a bike with other items, also changes the job. Enter your job details to see a price for your exact job."] },
      { h: "How to book", p: ["Post your job with the pickup and drop-off, the bike type and size, and whether it's boxed. Choose a Bid Job to receive quotes from drivers, or set your own price with a Fixed Price Job. Once a driver accepts, you can track the bike live and get photo proof at delivery."] },
    ],
    faqs: [
      { q: "How do I send a bicycle without a box?", a: "Book a driver with a van. Turn the handlebars, remove the pedals and accessories, protect the derailleur and say in the job that the bike is unboxed. The driver secures it with blankets and straps." },
      { q: "How much does it cost to courier a bike?", a: "It depends on the distance, the bike's size and weight, whether it's boxed and access at each end. Enter your job details to see a price for your exact job." },
      { q: "Can you collect a bike I bought online?", a: "Yes. Add the seller's address, a contact name and any collection reference, and let the seller know a driver is coming." },
      { q: "Can you send an e-bike?", a: "Yes. Give the weight, remove the battery if possible and say in the job whether it's travelling with the bike." },
      { q: "What's the cheapest way to send a bike in the UK?", a: "Post it as a Bid Job with a flexible date and compare offers from drivers, or set your own price with a Fixed Price Job. A boxed bike with the pedals off and the handlebars turned takes up less space, and accurate size and weight help drivers price it properly." },
    ],
    links: [SV("bike-and-bicycle-delivery"), SV("marketplace-collection"), SV("motorbike-transport"), BT.bid, BT.fixed],
  },
  {
    slug: "how-to-send-a-large-or-heavy-item", image: "/images/guide-large-item-hero.webp",
    title: "How to Send Large or Heavy Items in the UK | CargoOne",
    h1: "Too big for a parcel service? How to send large or heavy items",
    description: "When an item is too big or heavy for a parcel service, here's what to do instead: sending it without a box, measuring it and booking a large item courier.",
    intro: "Standard parcel services have limits on weight, length and size, and most want items boxed. A TV without its box, a mattress, a pool table or a set of weights often won't qualify. This guide explains how to tell when an item is too big for a parcel service and how to get it moved by a driver with a van instead.",
    sections: [
      { h: "Signs your item is too big or heavy for a parcel service", p: ["Parcel services set limits on what they'll take. Your item may not qualify if:"], list: ["It's heavier than one person can comfortably lift", "It's longer than the service's maximum length", "Its length and girth together are too big for the service's size limit", "It can't be boxed or packed in the way the service asks"] },
      { h: "Sending without a box", p: ["A man and van or large item courier doesn't need your item boxed. Drivers protect items with blankets and secure them with straps, so a sofa, a TV or a treadmill can travel as it is. Wrap anything fragile if you can, and say in the job that the item isn't boxed."] },
      { h: "Examples of large and heavy items", p: ["Here are some of the items people send this way. Each has its own service page, linked below:"], list: ["TVs: keep them upright and protect the screen. Book them as single item delivery.", "Mattresses: wrap them to keep them clean and dry. Book them as bed and mattress delivery.", "Sofas: measure doorways and stairs first. Book them as sofa delivery.", "Pool tables: these are heavy and often need taking apart first. Book them as a large item courier job.", "Gym equipment: give the weight and remove loose plates. Book it as gym equipment delivery.", "Appliances: disconnect and drain them first. Book them as appliance delivery."] },
      { h: "Measuring and weighing", p: ["Accurate details give accurate quotes. Measure the length, width and height at the widest points, and give the weight or your best estimate. Check the item fits through doors, hallways and stairs at both ends. If drivers know the real size, they can send the right vehicle and the right number of people first time."] },
      { h: "Booking a large item courier on CargoOne", p: ["Post your job free with the pickup and drop-off, the item, its size and weight, and access at both ends. Choose a Bid Job to receive quotes from document-checked drivers, or set your own price with a Fixed Price Job. If it needs moving today, use ASAP Transport. Once a driver accepts, you can follow them live and get photo proof at delivery."] },
    ],
    faqs: [
      { q: "How do I send a heavy item in the UK?", a: "Book a driver with a van. Add the item's weight and size, and say if it needs two people to carry. Enter your job details to see a price for your exact job." },
      { q: "How do I send a TV without the box?", a: "Book a driver with a van, keep the TV upright, wrap the screen in a blanket and protect the corners. Say in the job that it isn't boxed." },
      { q: "How do I send a mattress?", a: "Wrap it in a mattress bag or plastic sheeting to keep it clean and dry, measure it and book a driver with a van that fits it flat or on its side." },
      { q: "Can one driver lift it, or do I need two people?", a: "It depends on the size and weight. Give accurate details and say whether you can help carry. If it needs two people, ask for that in the job." },
      { q: "What's the cheapest way to send a large parcel?", a: "For items too big for a standard parcel service, post a Bid Job with the exact size and weight and a flexible date, then compare offers from drivers with vans. Or set your own price with a Fixed Price Job. If you can help carry, say so in the job." },
    ],
    links: [SV("large-item-courier"), SV("single-item-delivery"), SV("sofa-delivery"), SV("bed-and-mattress-delivery"), SV("appliance-delivery"), SV("gym-equipment-delivery")],
  },
];

// Further sections and FAQs for each guide.
const GUIDE_MORE = {
  "how-much-does-furniture-delivery-cost": {
    sections: [
      { h: "Multiple items and extra stops", p: ["Moving several pieces at once is usually more efficient than booking separate jobs, as long as they fit in one vehicle. If items are coming from different places, such as a shop and a private seller, add each pickup as a stop. Extra stops add time, so list them all at the start rather than asking the driver to add them on the day."] },
      { h: "Ways to keep the cost down", p: ["You can't change the size of a sofa, but you can make the job easier:"], list: ["Measure carefully so the right vehicle is sent first time", "Have items ready by the door, wrapped and dismantled if needed", "Offer to help carry if you're able to", "Choose a flexible date rather than a fixed time slot", "Check parking in advance so the driver can stop close by"] },
    ],
    faqs: [{ q: "Does furniture delivery include taking items upstairs?", a: "Say exactly where the item needs to go, including floors and stairs. Drivers see this before they accept and can plan the help needed." }],
  },
  "how-much-does-car-transport-cost": {
    sections: [
      { h: "Preparing the car for collection", p: ["Remove personal belongings and loose items, and leave about a quarter of a tank of fuel or some charge if the car runs. Note any existing damage and take your own photos before collection. Make sure the driver has the keys, any locking wheel nut key and details of anything unusual about the car, such as an alarm or immobiliser."] },
      { h: "Ways to keep the cost down", p: ["A few simple steps can make the job easier to price:"], list: ["Give flexible collection dates where you can", "Describe the car's condition accurately", "Make sure there's space for a transporter to load", "Have keys, paperwork and contacts ready at both ends"] },
    ],
    faqs: [{ q: "Can I travel with the car?", a: "No. The car is moved by the driver. You can follow it live on the map and get photo proof at delivery." }],
  },
  "how-much-do-house-removals-cost": {
    sections: [
      { h: "Storage and split moves", p: ["If your new home isn't ready, you may need to move some belongings into storage and the rest later. This means two or more jobs, so plan each one with its own addresses and timings. A split move can still be efficient if you list exactly what's going where."] },
      { h: "Ways to keep the cost down", p: ["You can make a removal simpler and quicker by:"], list: ["Clearing out items you don't need before moving day", "Packing and labelling everything in advance", "Dismantling large furniture beforehand", "Booking a midweek date if you can", "Reserving parking close to both doors"] },
    ],
    faqs: [{ q: "Can I book a smaller van and do two trips?", a: "You can, but two trips add time. It's often simpler to choose a vehicle that fits everything in one go." }],
  },
  "house-move-checklist": {
    sections: [
      { h: "Moving with children and pets", p: ["Moving day can be busy and noisy. If you can, arrange for young children and pets to be looked after elsewhere, or set aside one quiet room with their things. Pack a separate bag with snacks, toys, food, leads and bedding so you don't have to search through boxes at the end of a long day."] },
      { h: "Rooms that need extra attention", p: ["Kitchens, garages and lofts often take longest. Start the loft and garage early, as they're easy to forget. In the kitchen, use up frozen food, clean out the fridge and pack heavy items in small boxes. Keep a set of plates, cutlery and a kettle for the last day."] },
    ],
    faqs: [{ q: "How do I make sure nothing gets left behind?", a: "Before the van leaves, walk through every room, cupboard, loft, shed and garden, and check under stairs and behind doors." }],
  },
  "how-to-collect-a-marketplace-or-ebay-purchase": {
    sections: [
      { h: "Items that need extra care", p: ["Some second-hand items need a little more thought. Fridges and freezers should ideally travel upright and be left to settle before switching on. Washing machines may need transit bolts fitted. Glass tables, mirrors and large televisions need protecting. Ask the seller whether they have original packaging or fittings."] },
      { h: "If the seller can't be there", p: ["If the seller has arranged for someone else to hand over the item, add that person's name and number to the job. Agree a backup plan in case the collection window changes, and keep messages with the seller in one place so details are easy to check."] },
      { h: "Collecting several items at once", p: ["If you've bought more than one item, you can add each pickup as a stop on one job, as long as everything fits in the vehicle. List the items and sizes for each stop so the driver can plan the load."] },
    ],
    faqs: [{ q: "Can the driver check the item before collecting?", a: "Drivers collect what you've agreed with the seller. Check condition and details with the seller before you book." }],
  },
  "how-to-choose-a-courier-or-man-and-van": {
    sections: [
      { h: "Things to watch out for", p: ["Be cautious of prices that seem unusually low, vague descriptions of what's included, or a driver who won't confirm the vehicle size. Make sure you know who is coming and when. Booking through a platform that checks drivers' documents, shows the price before you book and lets you track the job gives you more confidence."] },
      { h: "Business and regular deliveries", p: ["If you run a business, look for a service that can handle regular runs, different vehicle sizes and urgent jobs. Live tracking and photo proof of delivery help you keep customers updated. You can post jobs whenever you need them."] },
      { h: "After the job", p: ["Check items on arrival and raise any problem straight away. Photo proof of delivery helps if there's a question later. If you were happy with the job, a review helps other customers choose."] },
    ],
    faqs: [{ q: "Do I need my own insurance?", a: "For very valuable items, check whether you need your own insurance for their full value before you book." }],
  },
  "what-to-do-if-your-car-breaks-down": {
    sections: [
      { h: "Breaking down on a smart motorway", p: ["If there's no hard shoulder, try to reach an emergency area, marked with orange surfacing and an SOS sign, or leave at the next junction. If you can't, move as far left as possible, switch on hazard lights and call 999 if you feel in danger. Stay in the vehicle with your seatbelt on if it isn't safe to get out."] },
    ],
    faqs: [{ q: "Should I try to fix the car myself?", a: "Never attempt repairs on a motorway. On other roads, only do so if you're completely safe and away from traffic." }],
  },
  "how-to-transport-a-non-running-car": {
    sections: [
      { h: "Common reasons a car becomes a non-runner", p: ["Flat batteries, failed starter motors, fuel problems, engine faults and accident damage are all common causes. Cars that have stood for months may also have flat tyres or brakes that have stuck. Knowing the likely cause helps drivers decide what equipment they need, even if you can't fix it yourself."] },
      { h: "Moving a project or classic car", p: ["Restoration projects and classics are often non-runners. They may have missing panels, no interior or fragile trim. Mention this in the job and ask for enclosed transport if you need extra protection. Point out jacking and tie-down points if you know them."] },
      { h: "Selling a non-runner", p: ["If you're selling, agree with the buyer who is arranging collection. Make sure the car is accessible, the keys and paperwork are ready, and someone is there to hand it over."] },
    ],
    faqs: [{ q: "Is a non-runner the same as a breakdown?", a: "Not always. A breakdown usually needs urgent recovery, while a non-runner may be parked safely and can be moved on a planned date." }],
  },
  "moving-a-static-or-touring-caravan": {
    sections: [
      { h: "Timing your move", p: ["Many holiday parks have set times or seasons for moving caravans in and out. Check these first, as they may decide your date. For touring caravans, consider the weather, as high winds can make towing unsafe. Allow time for preparing the caravan at both ends."] },
      { h: "Buying a caravan privately", p: ["If you're buying, check the caravan's condition, paperwork and that the seller has the right to sell it. Agree who will prepare it for collection, and add the seller's contact details to the job."] },
      { h: "After delivery", p: ["When the caravan arrives, check it over with the driver before they leave. For static caravans, the park usually arranges reconnecting services and levelling. For touring caravans, check the tyres, brakes and lights before you next tow it yourself."] },
    ],
    faqs: [{ q: "Can a touring caravan be moved if the brakes have seized?", a: "Describe the problem in the job. A driver with a suitable vehicle may be able to carry it rather than tow it." }],
  },
  "shipping-container-transport-guide": {
    sections: [
      { h: "New or used containers", p: ["New containers, sometimes called one-trip containers, are usually in better condition. Used containers can vary, so check doors, seals and the floor before you buy. Either way, the size and weight decide the vehicle needed."] },
      { h: "Using a container for storage", p: ["Containers make secure, weatherproof storage on farms, sites and at businesses. Place the doors where you can open them fully, and leave room around the container for access. Raising it slightly off the ground on a firm base can help keep it dry."] },
      { h: "Moving a container again later", p: ["If you might need to move the container in future, keep access to the spot clear and record its size and weight. Empty it before it's moved where possible."] },
    ],
    faqs: [{ q: "How much space do I need for delivery?", a: "Enough for the vehicle to reach the spot and manoeuvre, plus clear space around the drop point. Add photos so drivers can check." }],
  },
  "bid-jobs-vs-fixed-price-jobs": {
    sections: [
      { h: "Example: a sofa from a seller", p: ["Say you've bought a sofa from a private seller across town. If you know roughly what you'd like to pay, a Fixed Price Job lets a driver accept your price. If you're not sure, a Bid Job lets drivers send their quotes so you can compare."] },
      { h: "Example: a caravan or container", p: ["For larger or specialist jobs, such as moving a caravan or shipping container, prices can vary depending on the vehicle and equipment. A Bid Job lets approved drivers with suitable vehicles send quotes based on your exact job."] },
      { h: "Example: a breakdown", p: ["If your car has broken down, don't wait for quotes. Get to a safe place, switch on your hazard lights and call 999 if you're in danger. Then book ASAP Recovery so your job goes straight to recovery drivers nearby."] },
      { h: "Making your job attractive to drivers", p: ["Whether you choose a Bid Job or a Fixed Price Job, clear details help. Add photos, sizes, access notes and flexible times where you can."] },
    ],
    faqs: [{ q: "Can I see who's coming before the driver arrives?", a: "Yes. Once a driver accepts your job, you can see who's coming and follow them live on the map." }],
  },
  "preparing-items-for-a-courier": {
    sections: [
      { h: "Appliances and electronics", p: ["Disconnect appliances ahead of time. Defrost and dry fridges and freezers, and drain washing machines and fit transit bolts if you have them. Pack computers and televisions in their original boxes where possible, or wrap them well and mark them fragile."] },
      { h: "Items that can't be carried", p: ["Some items aren't suitable for a standard courier, such as flammable liquids, gas bottles, chemicals or anything illegal. If you're unsure, ask before you book. Remove fuel from garden machinery and empty paint tins."] },
      { h: "Sending to someone else", p: ["If you're sending items to a friend, family member or customer, add their name and phone number and tell them a driver is coming. They can meet the driver and you'll get photo proof when it's delivered."] },
    ],
    faqs: [{ q: "How should I send documents?", a: "Use a sealed envelope or document wallet, clearly addressed. For urgent papers, book a document courier or same-day courier." }],
  },
  "furniture-store-and-flat-pack-delivery": {
    sections: [
      { h: "Assembled furniture and display items", p: ["Not everything comes flat-packed. Ex-display pieces and some sofas, beds and cabinets are sold already assembled, and they need more space in the van. Measure them and check they'll fit through your doors, hallways and stairs. Say clearly in the job that the item is assembled, so drivers bring a suitable vehicle and enough help."] },
      { h: "Choosing the right vehicle", p: ["Flat-pack boxes are heavy for their size and often longer than you expect. A small order of a few boxes usually fits in a small or short wheelbase van. A full room of furniture, a wardrobe set or a large corner sofa often needs a long wheelbase or Luton van. If the store's loading bay is busy or the boxes are very heavy, a van with a tail lift makes loading easier.", "You don't need to know the exact vehicle. List the boxes, their sizes and weights from your order confirmation, and drivers can work out what fits."] },
    ],
    faqs: [{ q: "Can one driver collect from more than one store?", a: "Yes. Add each store as a pickup stop, with the order details for each one." }],
  },
  "how-to-collect-a-car-from-copart-or-a-car-auction": { sections: [], faqs: [] },
  "how-to-move-a-sofa-or-one-large-item": { sections: [{ h: "Moving an item to or from a shop", p: ["If you're buying a sofa from a shop or a second-hand store, check when it will be ready and where the driver should collect it, such as a goods-out door or loading bay. Add the order number to the job. If you're selling an item, agree a collection time with the buyer and make sure the item is clean, empty and ready by the door."] }], faqs: [] },
  "same-day-courier-and-man-and-van-how-it-works": { sections: [{ h: "What you can send same day", p: ["Same-day bookings aren't just for envelopes and small parcels. Drivers with vans can take furniture, appliances, boxes from a small move and items bought from shops or online marketplaces. The key is matching the vehicle to the load.", "Common same-day jobs include:"], list: ["Documents and contracts that need signing today", "Spare parts for a vehicle or machine that has stopped working", "Furniture collected from a shop or a private seller", "Stock or equipment moved between business sites", "A few boxes and bags from a small flat or room move"] }], faqs: [] },
  "buying-a-car-far-away-how-to-get-it-delivered": { sections: [{ h: "What to put in your job", p: ["The more the driver knows, the easier the collection. When you describe the job, include:"], list: ["The make, model and registration of the car", "Whether it drives, and any known faults", "The seller's address, name and phone number", "Your delivery address and who will receive the car", "Your preferred dates, and whether they're flexible", "Photos of the car from the listing or the seller"] }], faqs: [] },
  "student-and-small-flat-moves-guide": { sections: [{ h: "Things that often get forgotten", p: ["Small moves are quick, which makes it easy to leave things behind. Before the van leaves, check the places people often forget:"], list: ["The fridge, freezer and kitchen cupboards", "Under the bed and on top of wardrobes", "The bathroom cabinet and shower", "Chargers and cables behind furniture", "Post, parcels and bike locks in shared areas"] }], faqs: [] },
  "how-to-post-a-job-on-cargoone": { sections: [{ h: "Tips for a clear job", p: ["Clear jobs get better matches. A few simple habits help drivers understand exactly what you need:"], list: ["Give a short title that says what is moving, such as \"Two-seater sofa to a first-floor flat\"", "Add sizes for anything large and say how many items there are", "Mention anything fragile, heavy or awkward", "Describe parking at both ends, including permits or loading bays", "Say whether you can help carry or need full help", "Add a contact name and phone number if someone else will be there"] }], faqs: [] },
  "recovery-truck-vs-car-transporter": { sections: [], faqs: [] },
  "large-item-courier-guide": { sections: [], faqs: [] },
  "washing-machine-and-appliance-delivery": { sections: [], faqs: [] },
  "how-to-transport-a-van": { sections: [], faqs: [] },
  "pallet-delivery-for-small-businesses": { sections: [], faqs: [] },
  "piano-transport-guide": { sections: [], faqs: [] },
};

// Closing sections: a worked example or common mistakes, plus a short summary.
const GUIDE_SUMMARY = {
  "how-much-does-car-transport-cost": [
    { h: "Common mistakes to avoid", p: ["The most common problems come from missing details. A car described as a runner that won't start on the day may need a different vehicle. A collection from an underground car park with a low height limit may not be possible for a large transporter. Keys left with the wrong person, or a dealer who hasn't released the car, can delay the job. Check these points before you book, and update your job if anything changes."] },
    { h: "In summary", p: ["The cost of car transport depends on distance, the size and condition of the car, open or enclosed transport, access at both ends and how soon you need it moved. Give drivers accurate details, choose the booking type that suits you, and you'll get a price that reflects your exact job."] },
  ],
  "how-much-do-house-removals-cost": [
    { h: "A worked example", p: ["Imagine two moves of the same distance. In the first, a two-bedroom flat on the ground floor is moving to a house with a driveway, with everything packed and furniture dismantled. In the second, a two-bedroom flat on the third floor with no lift is moving to a street with no parking, and packing isn't finished. The second move takes much longer, needs more help and is likely to cost more, even though the distance is the same. That's why describing access and readiness matters so much."] },
    { h: "In summary", p: ["Removal costs depend on how much you're moving, the distance, access at both properties, the number of movers, the vehicle and your date. Clear details and good preparation help you get an accurate price."] },
  ],
  "house-move-checklist": [
    { h: "Common mistakes to avoid", p: ["Leaving packing until the last day is the most common problem, followed by forgetting to check parking at the new address. Other mistakes include packing keys, documents or chargers in the van, not measuring large furniture against new doorways, and forgetting the loft, shed or garage. Working through this checklist a little at a time helps you avoid all of them."] },
    { h: "In summary", p: ["Book early, clear out, pack room by room and keep essentials with you. Confirm details with your driver, check access at both ends and follow your driver live on the day."] },
  ],
  "how-to-collect-a-marketplace-or-ebay-purchase": [
    { h: "Common mistakes to avoid", p: ["Buyers sometimes book before confirming the item's size, only to find it won't fit the vehicle or their front door. Others forget to tell the seller a driver is coming, or give a collection window the seller can't make. Paying outside the platform's protection can also leave you at risk. Confirm details with the seller first, measure carefully and keep payment safe."] },
    { h: "In summary", p: ["Agree collection details with the seller, measure the item and your home, describe the job clearly and choose ASAP Transport, a Bid Job or a Fixed Price Job. You can follow the driver live and get photo proof when it arrives."] },
  ],
  "how-to-choose-a-courier-or-man-and-van": [
    { h: "In summary", p: ["Choose a courier for smaller items and a man and van for bulky items or small moves. Match the vehicle to the job, look for clear pricing, document-checked drivers, live tracking and photo proof of delivery, and describe your job in detail. Then pick ASAP Transport for urgent jobs, or a Bid Job or Fixed Price Job for planned ones. Taking a few minutes to describe the job properly is the simplest way to make sure the right driver and vehicle turn up."] },
  ],
  "what-to-do-if-your-car-breaks-down": [
    { h: "Be prepared before you travel", p: ["A little preparation can help if you do break down. Keep your phone charged, and carry a warm layer, water and a torch in the car. A reflective jacket is useful on any journey. Check tyres, oil, coolant and lights regularly, and plan longer trips so you know where services and junctions are."] },
    { h: "In summary", p: ["Safety comes first: get to a safe place, switch on your hazard lights and call 999 if anyone is in danger. Once you're safe, book ASAP Recovery with clear details, wait somewhere away from traffic and follow your recovery driver live."] },
  ],
  "how-to-transport-a-non-running-car": [
    { h: "Common mistakes to avoid", p: ["The most common problem is describing a car as a runner when it isn't, or not mentioning that it won't roll. Others include forgetting height limits in car parks, not having keys available, and not checking the drop-off address is open. Clear photos and an honest description solve most of these."] },
    { h: "In summary", p: ["Describe what works and what doesn't, check access for loading, prepare the car and paperwork, and plan the drop-off. Book ASAP Recovery if it's urgent, or schedule it as a Bid Job or Fixed Price Job if not."] },
  ],
  "moving-a-static-or-touring-caravan": [
    { h: "Common mistakes to avoid", p: ["The most common problems are underestimating the size or weight, not checking gate widths and overhead cables, and booking a date the park doesn't allow. With touring caravans, flat or perished tyres and seized brakes after storage often cause delays. For static caravans, not confirming who is preparing the unit can hold up the move. Checking these points early saves time on the day."] },
    { h: "Questions to ask the park or site", p: ["Before you book, ask the park or site:"], list: ["When are caravans allowed to be moved in or out?", "Who disconnects services and removes skirting?", "Is there a site contact for the day?", "Are there any vehicle size limits on site roads?"] },
    { h: "In summary", p: ["Know your caravan's size and weight, check it's ready to move, plan access at both sites and follow park rules. Post your job with full details and photos, and approved drivers with suitable vehicles can quote."] },
  ],
  "shipping-container-transport-guide": [
    { h: "Common mistakes to avoid", p: ["The most common problems are soft ground, overhead cables near the drop spot and not enough room for the vehicle to manoeuvre. Others include forgetting the doors need space to open, not confirming the exact container size, and not telling drivers the container is loaded. Photos of the site and accurate details avoid most of these."] },
    { h: "Questions to ask before buying", p: ["If you're buying a container, ask the seller:"], list: ["What size and height is it?", "Is it wind and watertight?", "Can it be loaded at the depot or site?", "Are there any collection times or access limits?"] },
    { h: "In summary", p: ["Check the size and weight, plan how it will be unloaded, prepare a firm and level site and post your job with photos. Approved drivers with suitable vehicles can then send quotes."] },
  ],
  "bid-jobs-vs-fixed-price-jobs": [
    { h: "Quick comparison", p: ["Here's a simple way to decide:"], list: ["Want to compare offers? Choose a Bid Job.", "Know what you want to pay? Choose a Fixed Price Job.", "Need it moved now? Choose ASAP Transport.", "Broken down? Get safe, then choose ASAP Recovery."] },
    { h: "In summary", p: ["Bid Jobs let drivers send quotes so you can compare. Fixed Price Jobs let you set the price and a driver accepts it. Both suit planned jobs, while ASAP Transport and ASAP Recovery are for jobs that need doing now. Whichever you choose, clear details, photos and accurate sizes make your job easier for drivers to quote or accept."] },
  ],
  "preparing-items-for-a-courier": [
    { h: "Common mistakes to avoid", p: ["The most common problems are underestimating sizes, using weak or oversized boxes and forgetting to mention stairs or parking. Others include leaving items unpacked when the driver arrives and not telling the recipient a delivery is on the way. A quick check through this guide before booking avoids most of them."] },
    { h: "A quick checklist", p: ["Before the driver arrives:"], list: ["Everything packed, sealed and labelled", "Fragile items wrapped and marked", "Sizes and weights added to the job", "Access and parking notes up to date", "Someone ready at pickup and drop-off"] },
    { h: "In summary", p: ["Pack items securely, measure and weigh them, label clearly and describe access at both ends. Then choose ASAP Transport, a Bid Job or a Fixed Price Job and follow your driver live."] },
  ],
  "furniture-store-and-flat-pack-delivery": [
    { h: "Practical tips", p: ["A little planning makes store collections much easier, and most of it takes only a few minutes."], list: ["Check the order is ready for collection before the driver sets off", "Photograph your order confirmation so you can share the reference quickly", "Keep small fixings bags with their boxes, as they're easy to lose", "Clear a space at home for the boxes before they arrive", "Check the boxes against your order at delivery"] },
    { h: "In summary", p: ["If a store's delivery doesn't suit, you can collect it yourself, book a man and van or post a job for local drivers to quote. Share the store details, order reference, box sizes and access at home, and you can follow the driver live once they accept."] },
  ],
};

// Final extra section and FAQ per guide.
const GUIDE_FINAL = {
  "how-much-does-furniture-delivery-cost": [{ h: "Delivering to someone else", p: ["If the furniture is a gift or going to a family member, add their name and phone number to the job and let them know a driver is coming. Make sure they know where the item should go in the home and whether they need to help carry. You can still follow the driver live and get photo proof when it's delivered, even if you're not there yourself."] }, { q: "Can I add a second item after booking?", a: "Update your job with the new item and its size before the driver accepts, so they can check it fits." }],
  "how-much-does-car-transport-cost": [{ h: "Moving more than one vehicle", p: ["If you need two or more cars moved, say so in a single job or post separate jobs for each one. Some transporters can carry more than one car, which may suit dealers or people moving home with two vehicles. Give the details for each car, including whether it runs, so drivers can check what they can carry."] }, { q: "Do you move vans and motorbikes too?", a: "Yes. See our van transport and motorbike transport pages, or describe the vehicle when you book." }],
  "how-much-do-house-removals-cost": [{ h: "Moving white goods and heavy items", p: ["Washing machines, fridges, freezers, pianos and gym equipment are heavy and awkward. Disconnect appliances ahead of time, drain washing machines and defrost freezers. Tell drivers about any very heavy items so they can bring enough help and suitable equipment, such as a van with a tail lift."] }, { q: "Can I move on the same day I book?", a: "For small moves, ASAP Transport sends your job to nearby drivers who are online. Larger moves are best booked ahead." }],
  "house-move-checklist": [{ h: "Useful things to have on the day", p: ["A few small items make moving day easier: a roll of tape, scissors, a marker pen, bin bags, cleaning cloths, a basic toolkit, light bulbs, phone chargers and plenty of water and snacks. Keep them together in a clearly labelled bag or box that travels with you, not in the van."] }, { q: "Should I clean before I leave?", a: "Yes, especially if you're renting. Leave cleaning products and cloths out until last so you can do a final clean once the van is loaded." }],
  "how-to-collect-a-marketplace-or-ebay-purchase": [{ h: "Booking a collection from further away", p: ["Sometimes the best deal is in another town or city. Longer collections are still simple to book, but think about timing. A flexible date gives drivers more chance to fit your job in, and a Bid Job lets you compare quotes for longer journeys. Check the seller is happy to hold the item until the collection date."] }, { q: "What if the seller cancels?", a: "Contact the driver as soon as you can through the app and update or cancel the job." }],
  "how-to-choose-a-courier-or-man-and-van": [{ h: "Same-day and urgent jobs", p: ["When something needs moving today, speed matters. ASAP Transport sends your job to nearby drivers who are online, and you see when one accepts. Describe the job clearly so the first driver to accept has the right vehicle. For broken-down vehicles, ASAP Recovery works the same way with recovery drivers."] }, { q: "Can I message the driver?", a: "Once a driver accepts, you can keep in touch through the app and follow them live on the map." }, { q: "What if my job is unusual?", a: "Post it as a Bid Job with full details and photos, and approved drivers with suitable vehicles can send quotes." }],
  "what-to-do-if-your-car-breaks-down": [{ h: "After a collision", p: ["If you've been in a collision, check everyone is safe and call 999 if anyone is injured or the road is blocked. Exchange details with other drivers involved. Once the police or emergency services have done what they need to and it's safe, you can arrange recovery of your vehicle."] }, { q: "What details should I give when I book recovery?", a: "Your exact location, the vehicle's make and model, what's wrong, whether it rolls and steers, and where you want it taken." }],
  "how-to-transport-a-non-running-car": [{ h: "Taking a car to a garage", p: ["If the car is going for repair, call the garage first to check they can accept it and when. Tell them it's arriving on a recovery vehicle and agree where it should be left and what happens with the keys. Add the garage's contact details to your job."] }, { q: "Can a non-runner be delivered to my driveway?", a: "Yes, if there's space for the vehicle to unload. Add access notes and photos of the driveway." }],
  "moving-a-static-or-touring-caravan": [{ h: "Insurance and paperwork", p: ["Check your own caravan insurance before the move, and keep any paperwork, such as purchase documents or park agreements, with you. For static caravans, the park may need confirmation of the move date and the vehicle coming onto site. Having this ready avoids delays at the gate."] }, { q: "Do you move trailer tents and folding campers?", a: "Yes. Choose caravan transport and describe the trailer, its size and how it hitches." }, { q: "Can a static caravan be moved onto private land?", a: "Often, if there's suitable access and any permissions you need are in place. Contact us first for very large units." }],
  "shipping-container-transport-guide": [{ h: "Containers on building sites", p: ["Building sites often use containers for tool storage and welfare. Sites usually have delivery booking times, a banksman to guide vehicles and rules about where vehicles can go. Add the site manager's contact details and the delivery booking reference to your job so the driver can get on and off site safely."] }, { q: "Can you collect a container from a port?", a: "Add the collection details, release reference and terminal rules, and drivers with suitable vehicles can check whether they can take the job." }, { q: "Can you move site offices and welfare units?", a: "Yes. Describe the unit, its size and weight, and how it will be lifted." }],
  "bid-jobs-vs-fixed-price-jobs": [{ h: "Using both for a business", p: ["Businesses often use both. Fixed Price Jobs work well for regular runs where you know the price you want to pay. Bid Jobs work well for one-off or larger jobs, such as moving stock between sites or delivering equipment to an event. ASAP Transport is there for urgent deliveries that can't wait."] }, { q: "Are drivers checked for both booking types?", a: "Yes. Drivers are checked before they can take any jobs, whichever booking type you choose." }, { q: "Can I post a Bid Job for a specialist load?", a: "Yes. Approved drivers with suitable vehicles can send quotes. Add full details and photos." }],
  "preparing-items-for-a-courier": [{ h: "Preparing large furniture", p: ["Empty drawers and cupboards before the driver arrives, as full furniture is heavier and can break. Remove glass shelves and pack them separately. Tape doors and drawers closed with low-tack tape, and wrap furniture in blankets to protect corners. Keep fixings from dismantled items in a labelled bag."] }, { q: "Can a driver collect from one place and deliver to several?", a: "Yes. Add each drop-off as a stop and label items with the address they're going to." }, { q: "Do I need to be at the pickup?", a: "Someone should be there to hand over the items. Add their contact details if it isn't you." }],
  "furniture-store-and-flat-pack-delivery": [{ h: "Returns and exchanges", p: ["If something arrives damaged or isn't right, check the store's returns policy first. Many stores accept returns in store, so you can post another job to take the item back. Keep the original packaging where you can, and add the returns reference to the job."] }, { q: "What if the boxes don't fit in one van?", a: "Add the number and size of the boxes to the job so drivers can choose a big enough vehicle, such as a Luton van." }],
  "how-to-collect-a-car-from-copart-or-a-car-auction": [{ h: "On collection day", p: ["Make sure the driver has the yard address, lot number and any release details before they set off. Yards can be large, so mention the gate or collection bay if the auction gives one. Ask the driver to check the car against the listing and photos when loading, and keep your phone handy in case the yard needs to confirm anything with you. When the car arrives, check it over and keep the photo proof of delivery from the app."] }, { q: "Can one driver collect two auction cars?", a: "Some transporters can carry more than one car. Add both vehicles to the job with their lot numbers and condition, so drivers can check what they can carry." }],
  "how-to-move-a-sofa-or-one-large-item": [{ h: "On the day", p: ["Clear a path from the item to the door at the pickup, and from the door to the room at the drop-off. Move rugs, plants and anything fragile out of the way. Keep pets in another room. Have any removed legs or fixings in a labelled bag that travels with the item. When the item arrives, check it over before the driver leaves, and you'll get photo proof of delivery in the app."] }, { q: "Can I add a second item?", a: "Yes. Update the job with the new item and its size before a driver accepts, so they can check it fits." }],
  "same-day-courier-and-man-and-van-how-it-works": [{ h: "Same-day jobs for businesses", p: ["Businesses use same-day bookings for urgent parts, documents, stock between sites and last-minute event deliveries. Add opening hours, loading bay details and a named contact at each end. If you send urgent jobs often, keep your item descriptions and addresses handy so each booking takes less time."] }, { q: "Do I need to be at the drop-off?", a: "Someone should be there to receive the item. Add their name and phone number to the job if it isn't you." }],
  "buying-a-car-far-away-how-to-get-it-delivered": [{ h: "When the car arrives", p: ["Check the car over before the driver leaves, including the bodywork, wheels and mileage, and compare it with the photos from collection. Make sure you have the keys and any documents that travelled with it. If anything looks wrong, raise it with the driver straight away and contact us through the app."] }, { q: "Can a car be delivered to a different address from mine?", a: "Yes. Add the delivery address and a contact who will receive it." }],
  "student-and-small-flat-moves-guide": [{ h: "Moving day checklist", p: ["On the day, have everything packed, labelled and near the door before the van arrives. Take meter readings and photos of each room for your deposit. Hand back keys as your tenancy agreement asks. Keep your phone charged so the driver can reach you, and follow them live on the map on the way to your new place."] }, { q: "Can I move a bike as well?", a: "Yes. Add it to your list of items so the driver knows to make room for it." }],
  "how-to-post-a-job-on-cargoone": [{ h: "Where to get help", p: ["If you're stuck at any step, or have a question about a job, we're happy to help. Message us on WhatsApp on 07983 299049 or email support@cargoone.co.uk. Include your job details or the email address on your account, so we can find it quickly."] }, { q: "Can I post a job from my phone?", a: "Yes. The website works on phones, tablets and computers." }],
  "recovery-truck-vs-car-transporter": [{ h: "In summary", p: ["Use a recovery truck for breakdowns, accidents, non-runners and urgent jobs. Use a car transporter for planned moves, several cars, dealers, auctions and long distances. Post your job free and choose your driver."] }, { q: "Can I book at night?", a: "Yes. Book 24/7, with drivers available around the clock." }],
  "large-item-courier-guide": [{ h: "Large items bought online or at auction", p: ["If you've bought something large from an online marketplace or an auction house, check the collection rules first: opening times, deadlines and whether staff will help load. Add any collection reference to your job so the driver can show it on arrival."] }, { q: "Is a large item courier the same as a man and van?", a: "They overlap. A large item courier focuses on one or a few big items from A to B. A man and van can also help with small moves and several stops." }],
  "washing-machine-and-appliance-delivery": [{ h: "Moving appliances when you move home", p: ["If appliances are part of a house move, list them with the rest of your items so the right size of van is sent. Disconnect and drain them the day before so nothing holds up loading on moving day."] }, { q: "Can appliances go with other furniture in one job?", a: "Yes. Add every item to the same job so one driver can collect and deliver them together." }],
  "how-to-transport-a-van": [{ h: "Buying a van far away", p: ["If you're buying a van from a dealer or private seller in another part of the UK, transport saves a long round trip. Check that the seller will release the van to a driver, agree a collection time, and make sure the van is taxed and the paperwork is sorted before it arrives."] }, { q: "Can van transport cover Northern Ireland?", a: "Yes. Jobs between Great Britain and Northern Ireland can be posted, and the driver will plan the crossing." }],
  "pallet-delivery-for-small-businesses": [{ h: "Multiple pallets and drops", p: ["If you're sending several pallets, list each one with its size and weight. If they're going to different addresses, add each drop as a stop in the order you'd like them delivered, so drivers can plan the route."] }, { q: "Can I add delivery instructions for the customer?", a: "Yes. Add booking-in references, opening times and a contact name in the job so the driver has everything on arrival." }],
  "piano-transport-guide": [{ h: "Moving a piano as part of a house move", p: ["If the piano is moving with the rest of your home, mention it at the start of your removals job. It's often loaded first or last, and it affects the size of the team and the equipment the driver brings."] }, { q: "Can a piano go to a school, church or venue?", a: "Yes. Add the venue's access details, opening times and a contact name so the driver can arrange delivery." }],
};

const GUIDE_LAST_FAQS = {
  "bid-jobs-vs-fixed-price-jobs": [{ q: "Which booking type is quickest to arrange?", a: "For jobs that need doing now, ASAP Transport is quickest because it goes straight to nearby drivers who are online. For planned jobs, a clear Fixed Price Job is simple for drivers to accept." }],
  "how-to-choose-a-courier-or-man-and-van": [{ q: "Should I choose the cheapest quote?", a: "Price matters, but so does the right vehicle, clear details of what's included and a document-checked driver. Read each quote carefully before you choose." }, { q: "Can a man and van help with a small office move?", a: "Yes, for smaller office moves. For larger moves with lots of furniture and IT equipment, see office removals." }],
  "how-to-collect-a-marketplace-or-ebay-purchase": [{ q: "Can the driver bring the item into my home?", a: "Say where the item needs to go, including floors and stairs, and whether you need help carrying. Drivers see this before they accept." }, { q: "What if the item is fragile?", a: "Mark the job as fragile, describe the item and ask the seller to wrap it if possible." }],
  "how-to-transport-a-non-running-car": [{ q: "Can a car with flat tyres be moved?", a: "Usually yes, but say so in the job. Drivers may need skates or extra equipment to load it." }, { q: "Can you take a non-runner to a scrapyard?", a: "Yes. Add the scrapyard's address and opening hours, and use an authorised treatment facility." }, { q: "Do I need to be there at collection?", a: "Someone should hand over the keys and confirm the car. Add their contact details if it isn't you." }],
  "moving-a-static-or-touring-caravan": [{ q: "Can you tow a caravan to a workshop for a service?", a: "Yes. Add the workshop's address and opening times, and any booking reference they've given you." }, { q: "What if the caravan hasn't moved for years?", a: "Check the tyres, brakes and hitch, and describe their condition. A driver may need to carry it rather than tow it." }, { q: "Can the move be booked for a weekend?", a: "Pick the date that suits you and the park. Some parks have rules about weekend moves, so check first." }],
  "preparing-items-for-a-courier": [{ q: "How should I pack a television?", a: "Use the original box if you have it. Otherwise, wrap the screen in a blanket, protect the corners and keep it upright." }, { q: "Can I send a single box?", a: "Yes. See our parcel delivery and same-day courier pages for smaller items." }, { q: "What if I can't lift heavy boxes?", a: "Say so in the job and ask for help carrying, so drivers can plan for it." }],
  "shipping-container-transport-guide": [{ q: "Can a container be placed next to a building?", a: "Often yes, if there's room for the crane and no overhead obstacles. Add photos so drivers can check." }, { q: "Can you deliver to a business park?", a: "Yes. Add site rules, delivery times and a site contact." }, { q: "How do I describe the drop spot?", a: "Add photos, the ground surface, the distance from the road and anything overhead such as cables or trees." }],
  "what-to-do-if-your-car-breaks-down": [{ q: "Is it safe to stay in my car?", a: "Usually it's safer to get out and stand behind a barrier, away from traffic. If you can't get out safely, stay in with your seatbelt on and hazard lights on, and call 999." }],
};

// Search-data batch: new guides need entries in GUIDE_MORE and GUIDE_FINAL.
const NEW_GUIDE_MORE = {
  "how-much-does-car-recovery-cost": { sections: [], faqs: [] },
  "breaking-down-on-a-motorway": { sections: [], faqs: [] },
  "car-transport-england-to-northern-ireland": { sections: [], faqs: [] },
  "car-transporter-hire-or-book-a-driver": { sections: [], faqs: [] },
  "how-to-send-a-bike-in-the-uk": { sections: [], faqs: [] },
  "how-to-send-a-large-or-heavy-item": { sections: [], faqs: [] },
};
Object.assign(GUIDE_MORE, NEW_GUIDE_MORE);

Object.assign(GUIDE_FINAL, {
  "how-much-does-car-recovery-cost": [{ h: "In summary", p: ["The cost of car recovery depends on distance, timing, where the car is, its size and its condition. Book ASAP Recovery 24/7 if you need help now, or plan it as a Bid Job or Fixed Price Job if it can wait. Enter your job details to see a price for your exact job."] }, { q: "Can I book recovery for someone else?", a: "Yes. Add their location, the vehicle details and their phone number, so the driver can contact them." }],
  "breaking-down-on-a-motorway": [{ h: "Be ready before a long drive", p: ["Before a motorway journey, check your tyres, fuel or charge, oil and lights. Keep your phone charged and carry a warm layer, water and a reflective jacket. Knowing which junction you've passed and watching the marker posts makes it easier to say where you are if you need help."] }, { q: "What if I break down on a smart motorway at night?", a: "Follow the same steps: get to an emergency area or exit if you can. If you stop in a live lane, keep your seatbelt on, switch on your hazard lights and call 999." }],
  "car-transport-england-to-northern-ireland": [{ h: "In summary", p: ["Cars reach Northern Ireland by road and ferry. You can drive it yourself or book a driver to do the whole trip. Give flexible dates, full details of the car and a contact at each end, then choose a Bid Job or a Fixed Price Job."] }, { q: "Can I track the car on the way to Northern Ireland?", a: "Yes. Once the driver accepts and sets off, you can follow the car live and get photo proof at delivery." }],
  "car-transporter-hire-or-book-a-driver": [{ h: "In summary", p: ["Hiring a transporter suits people who tow often and have the right licence and time. Booking a driver suits one-off moves, non-runners and long journeys. Post your job free and compare it with the full cost of hiring."] }, { q: "Can a driver collect from an auction or dealer?", a: "Yes. Add the lot number or order reference, opening hours and any release details to the job." }],
  "how-to-send-a-bike-in-the-uk": [{ h: "Sending more than one bike", p: ["If you're sending several bikes, such as a family set or bikes for an event, put them in one job and list each bike with its size. One van can often carry several bikes, which is simpler than booking separate jobs."] }, { q: "Can a bike go with other items in the same job?", a: "Yes. Add every item to the job so the driver brings a van with enough space." }],
  "how-to-send-a-large-or-heavy-item": [{ h: "In summary", p: ["If an item is too heavy, too long or can't be boxed for a parcel service, book a driver with a van instead. Measure and weigh it, describe access at both ends and choose a Bid Job, a Fixed Price Job or ASAP Transport."] }, { q: "Can a large item be collected from a shop?", a: "Yes. Add the shop's address, opening hours and your order reference, and check the order is ready before the driver sets off." }],
});

// Search-data batch: extra sections and FAQs for guides that already appear in search.
const GUIDE_SEARCH = {
  "how-much-does-furniture-delivery-cost": {
    sections: [],
    faqs: [
      { q: "How much does corner sofa delivery usually cost?", a: "Corner sofas are large and often come in sections, so the price depends on the size, the number of pieces, the distance and access at both ends. Enter your job details to see a price for your exact job." },
      { q: "What's a reasonable delivery charge for dining chairs?", a: "Chairs are light but take up space. The number of chairs, the distance and whether they're going with a table all change the job. Enter your job details to see a price for your exact job." },
      { q: "How much extra does fast sofa delivery cost?", a: "Same-day jobs are booked with ASAP Transport and go to drivers who are online now. Timing, distance and access all affect the price. Enter your job details to see a price for your exact job." },
      { q: "What's a fair delivery and installation charge for a large sofa?", a: "Delivery depends on the sofa's size and weight, the distance and access. If you need legs or sections fitted, say so in the job so drivers can include it. Enter your job details to see a price for your exact job." },
      { q: "I live in a flat with shared stairs. What delivery costs should I check before buying a sofa?", a: "Check the floor, the stair width and turns, whether there's a lift and how far the van can park. Measure the sofa against the narrowest point. These details change the time and help needed. Enter your job details to see a price for your exact job." },
      { q: "How much does delivery add on top of a sofa bed price?", a: "Sofa beds are heavier than most sofas, so weight, size, distance and access all matter. Enter your job details to see a price for your exact job." },
      { q: "How much does a furniture courier charge?", a: "It depends on the size and weight of the furniture, the distance, access at both ends and how soon you need it. Post a Bid Job and drivers send you their own prices to compare, or enter your job details to see a price for your exact job." },
      { q: "What's included in the sofa delivery cost, and do I pay extra for installation?", a: "The price covers collection and delivery as you describe them in the job. Assembly, fitting legs, unpacking and taking packaging away are not included as standard. Add anything you need to the job before you book, so drivers can include it in their price." },
      { q: "What extra charges should I expect for a leather sofa delivered and assembled?", a: "The things most likely to add to the price are a second person to carry, stairs, assembly and extra wrapping to protect the leather. List them all in your job at the start, so the price you agree covers everything." },
      { q: "How much does it cost to send furniture across the country?", a: "Longer trips take more driving time and fuel, so distance matters, along with size, weight and access. Flexible dates can help, as a driver may already be heading that way. CargoOne covers England, Scotland, Wales and Northern Ireland." },
      { q: "Can I get a sofa delivered within a few days without paying extra?", a: "Often, yes. Post a Bid Job with the dates you can do and compare the offers. Giving a range of days instead of a fixed time gives drivers more room to fit you in. If you need it today, use ASAP Transport and see the price before you book." },
      { q: "How much does furniture weigh?", a: "It varies a lot with the size, material and contents, so check the label, the shop's product page or the maker's website. Empty drawers and wardrobes first. If you can't find the weight, add the measurements and say whether one or two people can lift it." },
      { q: "I'm buying second-hand furniture but can't transport it. What are my options?", a: "You can hire a van and move it yourself, ask the seller if they deliver, or book a driver to collect it. If you book a driver, confirm the seller's address, the collection time, the size, any stairs and who will help load before you pay for the item." },
      { q: "Is there a furniture delivery cost calculator?", a: "Yes. Enter your pickup, drop-off and item details on CargoOne to see a price for most jobs. Very large or heavy items go to drivers as Bid Jobs, so you get their prices instead." },
    ],
  },
  "shipping-container-transport-guide": {
    sections: [],
    faqs: [
      { q: "What vehicle moves a shipping container?", a: "Usually a lorry with a crane, such as a Hiab, or a tilt-bed or flatbed truck. Add the container size and how it will be unloaded so drivers with the right vehicle can quote." },
      { q: "Do I need a crane to deliver a container?", a: "Not always. A tilt-bed vehicle can slide a container off, but needs more room. A crane can lift it into tighter spots. Add photos of the drop spot so drivers can check." },
    ],
  },
  "moving-a-static-or-touring-caravan": {
    sections: [{ h: "How much does it cost to move a static caravan?", p: ["Every static caravan move is different. The things that change the price are:"], list: ["The size and weight of the caravan", "The distance between the two sites", "Access at both sites, including gates, site roads and overhead cables", "Whether a crane is needed to lift it", "Who is disconnecting and reconnecting services, such as gas, water and electricity"] }],
    faqs: [
      { q: "Can you tow a static caravan?", a: "Static caravans aren't built to be towed on the road like a touring caravan. They're usually moved on a low loader or lifted with a crane. Describe the caravan and access so drivers with suitable vehicles can quote." },
      { q: "How heavy is a static caravan?", a: "It varies a lot with the size and model. Check the manufacturer's details or ask the park, and add the weight to your job if you can." },
      { q: "How do you move a static caravan?", a: "It's prepared on site, with services disconnected and skirting removed, then loaded onto a low loader, often with a crane or tractor. It's delivered and set down at the new site, ready to be reconnected." },
      { q: "Is static caravan transport priced per mile?", a: "Distance is only one part. Size, weight, access, any crane and the work at each site all change the price. Enter your job details to see a price for your exact job." },
    ],
  },
  "washing-machine-and-appliance-delivery": {
    sections: [],
    faqs: [
      { q: "Can you deliver a washing machine?", a: "Yes. Drain it, fit the transit bolts if you have them and add the size and access details to your job." },
      { q: "Do you transport white goods?", a: "Yes. Washing machines, tumble dryers, fridges, freezers, cookers and dishwashers can all be booked. List each one in your job." },
      { q: "Can you deliver a fridge freezer?", a: "Yes. Defrost it, keep it upright where you can and add its height and access details to your job." },
      { q: "Can the driver take my old appliance away?", a: "Say what you need in the job. Drivers who can help will say so in their quote." },
    ],
  },
  "how-much-does-car-transport-cost": {
    sections: [{ h: "Car transport cost by distance and per mile", p: ["Distance matters, as a longer trip means more driving time and fuel. But it isn't the only factor, so a simple rate per mile rarely fits. The vehicle, whether it runs or needs winching, open or enclosed transport, your dates and access at each end all change the job. Two moves of the same distance can be priced very differently.", "Enter your job details to see a price for your exact job."] }],
    faqs: [
      { q: "How much does it cost to transport a car 200 miles?", a: "It depends on the car, whether it runs, open or enclosed transport, your dates and access at each end, as well as the distance. Enter your job details to see a price for your exact job." },
      { q: "How much is car transport per mile?", a: "Distance is only one part of the price. The vehicle, its condition, the type of transport, timing and access all count. Enter your job details to see a price for your exact job." },
      { q: "Is there a car transport cost calculator?", a: "Yes. Enter your job details on CargoOne to see a price for your exact job." },
    ],
  },
  "house-move-checklist": {
    sections: [{ h: "Moving house to-do list: week by week", p: ["Here's a simple timeline to work through:"], list: ["8 weeks before: decide what to keep, sell or donate, and start clearing the loft, shed and garage", "4 weeks before: book your move, gather boxes and tape, and tell your energy, water, broadband and council tax providers", "2 weeks before: pack rooms you use least, arrange parking or permits, and update your address with your bank and GP", "1 week before: pack most rooms, label every box and confirm the details with your driver", "The day before: defrost the freezer, pack an essentials bag and charge your phone", "Moving day: take meter readings, do a final check of every room and follow your driver live", "The first week in your new home: unpack the essentials first, check your post is redirected and register with local services"] }],
    faqs: [
      { q: "What should I do first when moving house?", a: "Decide what you're taking and start clearing out. Then book your move date, so you have time to plan everything else around it." },
      { q: "What should I do on moving-in day?", a: "Take meter readings, check the keys work, make sure the essentials bag arrives with you, and show the driver where large items should go." },
    ],
  },
};
Object.entries(GUIDE_SEARCH).forEach(([slug, add]) => {
  GUIDE_MORE[slug].sections.push(...add.sections);
  GUIDE_LAST_FAQS[slug] = [...(GUIDE_LAST_FAQS[slug] || []), ...add.faqs];
});

// Guides batch 9 Dec 2026: five new guides from search data.
const L = (label, to) => [label, to];
GUIDES_BASE.push(
  {
    slug: "courier-and-delivery-jobs-for-self-employed-drivers", image: "parcels",
    title: "Courier Jobs and Delivery Jobs Near Me for Owner Drivers",
    h1: "Courier jobs and delivery jobs near me: how self-employed drivers find work",
    description: "Looking for courier jobs or delivery jobs near you? How self-employed van, recovery and haulage owner drivers find and bid on UK jobs with CargoOne.",
    intro: "If you own a van, recovery truck, transporter or lorry, you can find courier and delivery jobs near you without working for one company. On CargoOne, customers post jobs and self-employed drivers choose the ones that suit their vehicle, area and diary.",
    sections: [
      { h: "Where to find courier jobs and delivery jobs near me", p: ["Most self-employed courier work comes from three places: regular contracts with local businesses, subcontracting for larger firms, and job marketplaces where customers post one-off jobs.", "A marketplace suits owner drivers who want to fill gaps in the week, pick up return loads or work in a new area. On CargoOne you see jobs posted by private customers and businesses across England, Scotland, Wales and Northern Ireland, and you decide which ones to take."], list: ["Search jobs by town, such as Aberdeen, Hull or Sunderland, from the Find jobs page.", "Check each job's item details and sizes to make sure it suits your vehicle, from small vans to low loaders.", "Take one-off jobs, return loads or regular work: your choice."] },
      { h: "Which vehicles and job types are wanted", p: ["Customers post jobs for almost every type of vehicle. Van drivers cover parcels, furniture, single items and small moves. Recovery truck drivers cover breakdowns, non-runners and vehicle moves. Car transporter, HGV, low loader and HIAB owner drivers cover cars, machinery, containers and heavy loads.", "Motorcycle couriers can take urgent documents and small parcels. Light haulage owner drivers can take pallets and business deliveries. The more accurately your profile describes your vehicle, the better the jobs you will be shown."] },
      { h: "How to become a self-employed courier owner driver on CargoOne", p: ["Signing up as a driver is free. You create a driver account in the CargoOne Driver app, add your vehicle and upload your documents."], list: ["Download the CargoOne Driver app from the App Store or Google Play.", "Add your vehicle type, size and payload.", "Upload your driving licence, vehicle and insurance documents for checking.", "Once your documents are checked and approved, start bidding."], after: ["CargoOne drivers are document-checked. We approve drivers area by area as jobs come in, so it is worth completing your documents early."] },
      { h: "Bid Jobs and Fixed Price Jobs: how you win work", p: ["There are two main ways to take a job. With Bid Jobs, the customer posts the details and drivers send a price; the customer chooses the bid that suits them. With Fixed Price Jobs, the customer sets the price up front and a driver can accept it."], list: ["Price Bid Jobs on the real distance, loading time, tolls and the return journey.", "Read the item details and photos before you bid.", "Only accept Fixed Price Jobs that work for your costs."] },
      { h: "HGV, heavy recovery and haulage subcontractor work", p: ["If you run an HGV, 7.5-tonne lorry, low loader or heavy recovery truck, a marketplace can bring in specialist jobs that local firms turn away, such as machinery, boats, containers and heavy vehicles.", "If you run a small company with your own vehicle, you can sign up in the Driver app and bid on jobs the same way. Business and fleet accounts are coming soon."] },
    ],
    faqs: [
      { q: "Where can I find delivery jobs near me?", a: "Open Find jobs on CargoOne and search your town. Jobs are posted by private customers and businesses, and you choose which ones to bid on or accept." },
      { q: "Do I need my own vehicle for courier jobs?", a: "Yes. CargoOne is for self-employed drivers and companies with their own vehicles, from small vans to HGVs and recovery trucks." },
      { q: "Can an HGV owner driver or subcontractor use CargoOne?", a: "Yes. HGV, low loader, HIAB and heavy recovery owner drivers can sign up and bid on specialist jobs that need their vehicle." },
    ],
    links: [L("Find jobs", "/find-jobs"), L("Self-employed drivers", "/drivers/self-employed"), L("Van drivers", "/drivers/van-drivers"), L("Motorcycle couriers", "/drivers/motorcycle-couriers"), L("Recovery trucks", "/drivers/recovery-trucks"), L("Haulage", "/drivers/haulage"), BT.bid, BT.fixed, L("Have something to move yourself? Post a job", "/get-quote")],
  },
  {
    slug: "time-critical-and-urgent-courier-delivery", image: "parcels",
    title: "Time Critical Delivery and Urgent Couriers in the UK",
    h1: "Time critical delivery: urgent, next day and 24 hour courier options",
    description: "Need a time critical delivery or urgent courier? Compare same-day, next day and 24 hour courier options and book a driver 24/7 with CargoOne.",
    intro: "A time critical delivery is any job where arriving late causes a real problem: a part that stops a production line, a legal document with a deadline, or stock a shop needs today. The right option depends on how soon it must arrive and how much you are sending.",
    sections: [
      { h: "What is a time critical delivery?", p: ["Time critical means the delivery time matters more than anything else. Instead of joining a parcel network with sorting hubs, the item usually goes direct, in one vehicle, from collection to delivery.", "Common examples are spare parts for machines and vehicles, medical and dental supplies, documents for signing, event equipment and goods for a business that has run out of stock."] },
      { h: "Urgent courier, next day courier or 24 hour courier: which do you need?", p: [], list: ["Urgent or same-day courier: a driver collects and delivers the same day, direct. Best when it must arrive within hours.", "Next day courier: collected today, delivered tomorrow. Works when the deadline is tomorrow and the item is not too large.", "24 hour courier service: a courier you can book at any time of day or night, including evenings and weekends.", "Dedicated courier: one vehicle and one driver for your job only, with no other drops on the way."], after: ["If you are not sure, ask yourself when it must arrive and whether it can share a van. If it must arrive today and cannot wait, choose a direct, dedicated driver."] },
      { h: "How to book an urgent delivery on CargoOne", p: ["CargoOne gives you two routes for urgent work. ASAP Transport is for jobs that need to move as soon as possible: you post the job and a nearby driver can take it. For jobs with a set time later today or tomorrow, post a Fixed Price Job or a Bid Job and choose your driver."], list: ["Post your job with the collection and delivery addresses.", "Add the size, weight and the time it must arrive.", "Choose ASAP Transport, a Fixed Price Job or a Bid Job.", "Track the driver live once the job is under way."], after: ["You can Book 24/7, including evenings and weekends."] },
      { h: "What affects the price of an urgent courier", p: ["Urgent deliveries usually cost more than standard parcel services because the vehicle goes direct and the driver drops other work to do it. The main things that change the price are distance, vehicle size, how soon it must be collected, the time of day, waiting time and whether the driver needs help loading.", "To keep the price down, give exact sizes and weights, have the item ready at collection, and give a time window rather than an exact minute where you can."] },
      { h: "Tips for business senders", p: ["If you send urgent deliveries often, keep a note of the usual sizes and addresses so you can post jobs quickly. Make sure someone is ready to sign at the delivery address, and include a contact number for both ends."] },
    ],
    faqs: [
      { q: "What is the difference between a same-day and a next day courier?", a: "A same-day courier collects and delivers on the same day, usually direct. A next day courier collects today and delivers the following day." },
      { q: "Can I book a 24 hour courier service at night or at the weekend?", a: "Yes. On CargoOne you can Book 24/7, and ASAP Transport is built for jobs that need to move as soon as possible." },
      { q: "What is a dedicated courier?", a: "A dedicated courier carries only your job in the vehicle, from collection straight to delivery, with no other stops." },
    ],
    links: [BT.asap, L("Same-day courier", "/services/same-day-courier"), L("Document courier", "/services/document-courier"), L("Business and retail deliveries", "/services/business-and-retail-deliveries"), L("Fragile and high value delivery", "/services/fragile-and-high-value-delivery"), L("Post a job", "/get-quote"), BT.bid, BT.fixed],
  },
  {
    slug: "machinery-and-agricultural-machinery-transport", image: "shipping_containers",
    title: "Machinery Haulage and Agricultural Machinery Transport",
    h1: "Machinery haulage and agricultural machinery transport in the UK",
    description: "How machinery haulage and agricultural machinery transport works in the UK: low loaders, HIABs, what to tell the haulier and how to get offers.",
    intro: "Machinery haulage means moving heavy plant, workshop machines and farm equipment by road, usually on a low loader or a lorry with a crane. Getting the details right before the job is the best way to avoid delays on the day.",
    sections: [
      { h: "What is machinery haulage?", p: ["Machinery haulage covers anything too heavy or awkward for a van: diggers and mini excavators, dumpers, forklifts, generators, workshop and factory machines, and catering or industrial equipment.", "Most jobs use one of three vehicles: a low loader for tracked or wheeled plant that can be driven on, a lorry with a HIAB crane for machines that must be lifted, or a flatbed for smaller items loaded by forklift."] },
      { h: "Agricultural machinery transport and farm equipment hauling", p: ["Farm machinery transport covers tractors, trailers, balers, mowers, sprayers, ATVs and implements. Many farm machines can be driven short distances, but transport is safer and often quicker for longer journeys, between farms or after a sale."], list: ["Tractors and self-propelled machines usually go on a low loader.", "Implements and attachments may fit on a flatbed or plant trailer.", "Very wide or long machines may need special planning (see below)."] },
      { h: "What to tell the haulier before you book", p: ["Give the haulier the exact make and model, weight, length, width and height. Say whether the machine runs and can be driven on, or needs lifting or winching."], list: ["Collection and delivery addresses, with access details such as gates, tracks or soft ground.", "Who loads and unloads, and what equipment is on site.", "Any attachments, buckets or loose parts travelling with it.", "Photos of the machine and the loading area."] },
      { h: "Wide, long and heavy loads", p: ["Some machines are wider, longer or heavier than a standard load. These may need to be notified to the police and road authorities before the move, and some need an escort. An experienced haulier will tell you what applies and plan the route.", "Allow extra time for these jobs and give the exact sizes from the manufacturer's data, not a guess."] },
      { h: "What affects the price of machinery haulage", p: ["The price depends on the vehicle needed, the weight and size of the machine, distance, loading method, site access and any permits or escorts. A low loader or crane lorry costs more to run than a van, so accurate details help you get fair offers.", "On CargoOne you can post a Bid Job and let low loader and HIAB drivers send prices, or set your own price with a Fixed Price Job."] },
    ],
    faqs: [
      { q: "What vehicle is used for machinery haulage?", a: "Usually a low loader for driven-on plant, a lorry with a HIAB crane for machines that need lifting, or a flatbed for smaller items." },
      { q: "Can I get a tractor or farm machinery transported?", a: "Yes. Post the make, model, weight and sizes, and low loader drivers can bid on the job." },
      { q: "Do wide machines need special permission to move?", a: "Some do. Very wide, long or heavy loads may need notifying to the police and road authorities, and the haulier plans this with you." },
    ],
    links: [L("Machinery haulage", "/services/machinery-haulage"), L("Agricultural machinery transport", "/services/agricultural-machinery-transport"), L("Freight and haulage", "/services/freight-and-haulage"), L("Shipping container transport", "/services/shipping-container-transport"), L("Post a job", "/get-quote"), BT.bid, BT.fixed],
  },
  {
    slug: "commercial-delivery-and-commercial-courier-services", image: "/images/guide-pallet-hero.webp",
    title: "Commercial Delivery and Commercial Courier Services",
    h1: "Commercial delivery: how to choose a commercial courier service",
    description: "A simple guide to commercial delivery for UK businesses: courier, van, pallet and business to business options, and how to book drivers on CargoOne 24/7.",
    intro: "Commercial delivery is any delivery made for a business: to customers, to other businesses, or between your own sites. The right service depends on what you send, how often and how quickly it has to arrive.",
    sections: [
      { h: "What is commercial delivery?", p: ["Commercial delivery covers business to business (B2B) and business to customer deliveries. It includes stock to shops, parts to workshops, orders to customers' homes, goods between branches and returns.", "Unlike a one-off personal move, business deliveries are often regular, need proof of delivery and have to fit opening hours."] },
      { h: "Types of commercial courier services", p: [], list: ["Same-day courier: a van goes direct for urgent stock or parts.", "Man and van: two-person help for heavy or bulky goods that need carrying in.", "Pallet delivery: for boxed stock, building materials and bulk orders.", "Large item delivery: furniture, appliances and equipment delivered to your customers.", "Haulage: full loads on larger vehicles."] },
      { h: "Business to business delivery: what to check", p: ["For B2B deliveries, check the receiving site's opening hours, loading bay access, whether a forklift is available and who will sign. Many trade sites will refuse a delivery that arrives outside their goods-in times."], list: ["Give exact addresses with postcodes and site contact numbers.", "Add booking references or purchase order numbers.", "Ask for proof of delivery with a name and time."] },
      { h: "How to book commercial deliveries on CargoOne", p: ["Post a job with the collection, delivery, item details and timing. You can let drivers bid on the job (Bid Jobs), set your own price (Fixed Price Jobs), or use ASAP Transport when it has to move now. You can Book 24/7.", "Drivers are document-checked, and you can follow the job with live tracking and proof of delivery."] },
      { h: "What affects the price of a commercial courier", p: ["The price depends on distance, vehicle size, weight, how quickly it must arrive, the number of drops, waiting time and help with loading. Regular, well-planned jobs are usually easier to price than last-minute ones.", "Grouping deliveries on the same route and giving accurate sizes helps you get fair offers."] },
    ],
    faqs: [
      { q: "What is a commercial courier?", a: "A courier that carries goods for businesses, such as stock, parts, orders and documents, rather than personal items." },
      { q: "Can I book business to business delivery on CargoOne?", a: "Yes. Post the job with both addresses and site details, then choose a driver through Bid Jobs or Fixed Price Jobs." },
    ],
    links: [L("Business and retail deliveries", "/services/business-and-retail-deliveries"), L("Pallet delivery", "/services/pallet-delivery"), L("Same-day courier", "/services/same-day-courier"), L("Building materials delivery", "/services/building-materials-delivery"), L("For business", "/business"), L("Post a job", "/get-quote"), BT.bid, BT.fixed],
  },
  {
    slug: "classic-car-transport-guide", image: "/images/car-transporter-hero.webp",
    title: "Classic Car Transport: How to Move a Classic Safely",
    h1: "Classic car transport: how to move a classic car safely in the UK",
    description: "Planning classic car transport? Open vs enclosed transporters, how to prepare a classic, what affects the price and how to get driver offers on CargoOne.",
    intro: "Classic car transport moves your car on a transporter instead of driving it, which saves miles, wear and risk. It is the usual choice for shows, restorations, sales and cars that are not road-ready.",
    sections: [
      { h: "Why use classic car transport?", p: ["Driving a classic long distances adds miles and risks breakdowns, stone chips and bad weather. On a transporter, the car arrives in the same condition it left.", "Transport also suits cars without a current MOT, project cars and non-runners, and cars bought far from home."] },
      { h: "Open or enclosed classic car transporter?", p: [], list: ["Open transporter: the car travels on an open trailer or truck. Good for shorter trips and cars in everyday condition.", "Enclosed transporter: the car travels inside a covered trailer, away from weather, road dirt and view. Often chosen for valuable, rare or freshly restored cars.", "Single-car transport: one car only, loaded and unloaded at your door, with no other drops."], after: ["Low cars may need a transporter with a low loading angle or ramps. Mention this when you post the job."] },
      { h: "How to prepare a classic car for transport", p: [], list: ["Wash the car and take dated photos of every side.", "Note existing marks and the mileage.", "Remove loose items and fold mirrors if you can.", "Leave a small amount of fuel and make sure the battery is charged, or tell the driver it is a non-runner.", "Tell the driver about any quirks, such as a tricky handbrake or a low front spoiler."] },
      { h: "What affects classic car transport cost", p: ["The price depends on distance, open or enclosed transport, whether the car runs, its size and ground clearance, access at both ends and how flexible your dates are. Enclosed and single-car transport usually cost more than open, shared transport.", "On CargoOne you can post a Bid Job and compare offers from car transporter drivers, or set your own price with a Fixed Price Job."] },
      { h: "Finding classic car transport near me", p: ["Classic car owners search for transport everywhere from Stirling to Cornwall. CargoOne drivers cover England, Scotland, Wales and Northern Ireland, so you can post a job from your door, a garage, a show or an auction collection point.", "Ask each driver about their vehicle, experience with classics and the cover they have, and check your own policy covers the car while it is being moved."] },
    ],
    faqs: [
      { q: "How much does classic car transport cost?", a: "It depends on distance, open or enclosed transport, whether the car runs and access at both ends. Post your job on CargoOne to get offers from drivers." },
      { q: "Is enclosed transport better for a classic car?", a: "For valuable, rare or freshly restored cars, many owners choose enclosed transport because it keeps the car out of the weather and road dirt." },
      { q: "Can you transport a classic car that does not run?", a: "Yes. Say it is a non-runner when you post the job so drivers bring a winch or suitable vehicle." },
    ],
    links: [L("Classic car transport", "/services/classic-car-transport"), L("Car transport", "/services/car-transport"), L("Non-runner car transport", "/services/non-runner-car-transport"), L("Auction car transport", "/services/auction-car-transport"), L("Post a job", "/get-quote"), BT.bid, BT.fixed],
  },
);
Object.assign(GUIDE_MORE, {
  "courier-and-delivery-jobs-for-self-employed-drivers": { sections: [], faqs: [] },
  "time-critical-and-urgent-courier-delivery": { sections: [], faqs: [] },
  "machinery-and-agricultural-machinery-transport": { sections: [], faqs: [] },
  "commercial-delivery-and-commercial-courier-services": { sections: [], faqs: [] },
  "classic-car-transport-guide": { sections: [], faqs: [] },
});
Object.assign(GUIDE_FINAL, {
  "courier-and-delivery-jobs-for-self-employed-drivers": [{ h: "Tips for winning more delivery jobs", p: ["Reply quickly, keep your profile and documents up to date, and write a short, clear note with every bid. After each job, use live tracking and proof of delivery in the Driver app so customers can see the job was done. Good reviews help you win the next one."] }, { q: "Is there a cost to sign up as a driver?", a: "No. Signing up as a driver is free." }],
  "time-critical-and-urgent-courier-delivery": [{ h: "Urgent deliveries in towns and cities", p: ["Searches for urgent couriers in places like Telford, Birmingham, Coventry, Warrington, Doncaster and Manchester all have the same need: a direct driver, fast. CargoOne drivers cover towns and cities across England, Scotland, Wales and Northern Ireland, so you can post the job wherever the collection is."] }, { q: "How do I get an urgent delivery price?", a: "Post your job with the sizes, weight and deadline. You can set a fixed price or ask drivers to bid." }],
  "machinery-and-agricultural-machinery-transport": [{ h: "Preparing a machine for transport", p: ["Clean off mud so the machine can be secured and inspected, lower or remove loose arms and attachments, and make sure keys and any manuals travel with it. Check your own insurance covers the machine in transit, and ask the driver what cover they have before the job."] }, { q: "How do I get prices for machinery transport?", a: "Post a job on CargoOne with full details and photos, then compare bids or set a fixed price." }],
  "commercial-delivery-and-commercial-courier-services": [{ h: "Commercial couriers in your town", p: ["Businesses search for commercial courier services in towns such as Wakefield, Reading, Hull, York and Leeds. CargoOne drivers work across England, Scotland, Wales and Northern Ireland, so you can post a job wherever your business is."] }, { q: "Can I get proof of delivery?", a: "Yes. Drivers use the CargoOne Driver app for live tracking and proof of delivery." }],
  "classic-car-transport-guide": [{ h: "On the day of collection", p: ["Be there when the driver arrives, walk round the car together and agree its condition before loading. At delivery, check the car again before signing. Keep your photos until you are happy with the job."] }, { q: "How do I find classic car transport near me?", a: "Post your job on CargoOne with the collection and delivery postcodes, and local car transporter drivers can bid." }],
});

// Guides batch 23 Dec 2026: five new guides from search data (28 days to 22 Dec).
GUIDES_BASE.push(
  {
    slug: "parcel-delivery-to-any-uk-town", image: "parcels",
    title: "Parcel Delivery to Any UK Town: How to Send a Parcel",
    h1: "Parcel delivery to any UK town: how to send a parcel",
    description: "Sending a parcel to Stirling, Nottingham, Preston, Lisburn or any UK town? How to book parcel delivery to a town, pack it and get driver offers.",
    intro: "People search for parcel delivery to towns all over the UK, from Stirling and Dundee to Gloucester, Nottingham, Preston, Lisburn and Newry. The steps are the same wherever the parcel is going. This guide explains how to send a parcel to another town with CargoOne, how to pack it and what affects the price.",
    sections: [
      { h: "How to send a parcel to another UK town", p: ["Post a job on CargoOne with the collection address, the delivery address in the town it's going to, and the size and weight of the parcel. A driver collects it from your door and takes it straight to the address you give.", "Because the same driver carries the parcel from start to finish, there are no depot stops along the way. You can follow the driver on the map and get photo proof at delivery."], list: ["Enter the collection and delivery postcodes", "Add the size and weight of each parcel", "Choose a date, or book ASAP Transport if it needs to go today", "Compare driver offers or set your own price"] },
      { h: "Which towns can you send a parcel to?", p: ["CargoOne drivers work across England, Scotland, Wales and Northern Ireland. That covers searches like parcel delivery to Stirling, Inverness, Aberdeen, Lancaster, Lichfield, Norwich, Bradford, Durham and Stoke-on-Trent.", "Parcels to and from Northern Ireland towns such as Lisburn, Newry and Derry are possible using the ferry routes from Belfast. Mention it in the job so drivers can plan the crossing. CargoOne does not deliver to the Republic of Ireland."] },
      { h: "How to wrap a parcel for delivery", p: ["Good packing protects the item and helps the driver load it safely."], list: ["Use a strong box that is a little larger than the item", "Fill gaps with paper or bubble wrap so nothing moves when you shake it", "Tape every seam, top and bottom", "Write the delivery address and a phone number on the box", "Mark fragile parcels clearly and say so in the job"] },
      { h: "What affects the price of parcel delivery to another town", p: ["The price depends on the distance between the two towns, the size and weight of the parcel, how many parcels there are, access at each end and how soon it needs to arrive. A parcel that can wait for a flexible date is easier for a driver to fit around other jobs.", "There's no fixed price list. Post a Bid Job and drivers send their own offers, or set your own price with a Fixed Price Job and let a driver accept it."] },
      { h: "Same day or scheduled parcel delivery", p: ["If the parcel must arrive today, book ASAP Transport and the job goes to nearby drivers who are online. If it can wait, pick a date and drivers heading that way can offer to take it. Either way, you can Book 24/7."] },
    ],
    faqs: [
      { q: "How do I send a parcel to another town in the UK?", a: "Post a job on CargoOne with both addresses and the parcel's size and weight. A driver collects it and takes it direct to the town it's going to." },
      { q: "Can I send a parcel to Northern Ireland?", a: "Yes. Jobs to towns such as Lisburn, Newry and Derry are possible using the ferry routes from Belfast. Say so in the job so drivers can plan the crossing." },
      { q: "Can a parcel be delivered the same day?", a: "Often, yes. Book ASAP Transport and your job goes to nearby drivers who are online now." },
      { q: "How much does parcel delivery to another town cost?", a: "It depends on distance, size, weight, access and timing. Post your job free to get offers from drivers, or set your own price with a Fixed Price Job." },
    ],
    links: [SV("parcel-delivery"), SV("same-day-courier"), SV("large-item-courier"), SV("document-courier"), L("Couriers by town", "/couriers"), L("Post a job", "/get-quote"), BT.bid, BT.fixed, BT.asap],
  },
  {
    slug: "covered-and-enclosed-car-transport", image: "/images/car-transporter-hero.webp",
    title: "Covered Car Transport: Enclosed Car Transport UK",
    h1: "Covered car transport: how enclosed car transport works",
    description: "Covered car transport explained: when to choose an enclosed car transporter, single vehicle transport, how to prepare and what affects the cost.",
    intro: "Covered car transport, also called enclosed car transport, moves your car inside a closed trailer or box body instead of on an open deck. It keeps the car out of the rain, road dirt and stone chips. This guide explains when it's worth choosing, how single car transporters work and how to get driver offers on CargoOne.",
    sections: [
      { h: "What is covered car transport?", p: ["With covered car transport, the car is loaded into an enclosed trailer or a box-bodied truck and strapped down inside. Nothing touches the paintwork during the journey, and the car is out of sight.", "Open transport is still the most common way to move a car. Enclosed transport is a choice for when protection matters more than anything else."] },
      { h: "When to choose an enclosed car transporter", p: ["Owners usually choose enclosed transport for:"], list: ["Prestige, sports and performance cars", "Classic and newly restored cars", "Cars going to a show, sale or photo shoot", "New cars that must arrive spotless", "Low cars that need a gentle loading angle"]
      },
      { h: "Single vehicle transport and single car transporters", p: ["A single car transporter carries one car only, so it goes straight from collection to delivery with no other drops. Many enclosed transporters are single-car trailers.", "If you want single vehicle transport, say so in the job. Drivers with suitable trailers can then offer to take it."] },
      { h: "What affects enclosed car transport cost", p: ["The price depends on the distance, the size and value of the car, whether it runs, its ground clearance, access at both ends and how flexible your dates are. Enclosed and single-car transport usually cost more than open, shared transport because it needs a specialist vehicle.", "On CargoOne you can post a Bid Job and compare offers from car transporter drivers, or set your own price with a Fixed Price Job."] },
      { h: "How to prepare your car for covered transport", p: [], list: ["Wash the car and take dated photos of every side", "Note the mileage and any existing marks", "Remove loose items and personal belongings", "Tell the driver the ground clearance and any low spoilers or splitters", "Make sure the battery is charged, or say it's a non-runner"], after: ["Ask each driver about their trailer and the cover they have, and check your own policy covers the car while it's being moved."] },
      { h: "Enclosed vehicle transportation in London and the South East", p: ["Searches for enclosed vehicle transportation come from London, Surrey and Sussex as well as across the UK. CargoOne drivers cover England, Scotland, Wales and Northern Ireland, so you can post a job from a home, garage, dealer or show."] },
    ],
    faqs: [
      { q: "Is covered car transport the same as enclosed car transport?", a: "Yes. Both mean the car travels inside a closed trailer or box body rather than on an open deck." },
      { q: "How much does enclosed car transport cost?", a: "It depends on distance, the car, access and timing. Post your job on CargoOne to get offers from drivers with enclosed transporters." },
      { q: "Can I book a single car transporter?", a: "Yes. Ask for single vehicle transport in your job and drivers with single-car trailers can offer to take it."
      },
      { q: "Can an enclosed transporter move a non-runner?", a: "Often, yes. Say it doesn't run so drivers bring a winch." },
    ],
    links: [SV("enclosed-car-transport"), SV("classic-car-transport"), SV("car-transport"), SV("dealer-and-trade-car-delivery"), SV("non-runner-car-transport"), L("Post a job", "/get-quote"), BT.bid, BT.fixed],
  },
  {
    slug: "motorcycle-transport-guide", image: "/images/van-road-hero.webp",
    title: "Motorcycle Transport UK: How to Move a Motorbike",
    h1: "Motorcycle transport: how to move a motorbike in the UK",
    description: "Motorcycle transport and motorbike collection and delivery explained: vehicle options, how to prepare your bike and what affects the price.",
    intro: "Motorcycle transport moves your bike in a van, on a trailer or on a recovery truck instead of riding it. People book it for bikes bought far from home, non-runners, garage visits, track days and moves. This guide explains how motorcycle collection and delivery works on CargoOne.",
    sections: [
      { h: "How motorcycle collection and delivery works", p: ["Post a job with the collection and delivery addresses and the make, model and condition of the bike. A driver with a suitable vehicle collects it, straps it down and takes it straight to the drop-off.", "You can follow the driver on the map and get photo proof at delivery."] },
      { h: "Van, trailer or recovery truck?", p: [], list: ["Van: a van with a ramp and tie-down points suits most road bikes and scooters", "Motorcycle trailer: good for one or more bikes, often with wheel chocks", "Recovery truck: suits non-runners, accident damage and heavier bikes"], after: ["Say how heavy the bike is and whether it rolls, so drivers can bring the right vehicle."] },
      { h: "How to prepare a motorbike for transport", p: [], list: ["Take dated photos of every side", "Remove loose luggage, sat navs and anything that could fall off", "Leave the steering lock off and hand over the keys", "Tell the driver if the bike doesn't run, has flat tyres or no brakes", "Leave a little fuel in the tank, not a full tank"] },
      { h: "What affects motorcycle transport prices", p: ["The price depends on the distance, the size and weight of the bike, whether it runs, the vehicle needed, access at each end and how flexible your date is. Collecting from a dealer or auction can take longer if paperwork is needed at the gate.", "Post a Bid Job and compare offers from drivers, or set your own price with a Fixed Price Job."]
      },
      { h: "Motorcycle transport near me", p: ["Searches for motorcycle transport come from all over the UK, including Bristol and Telford. CargoOne drivers cover England, Scotland, Wales and Northern Ireland, so you can post a job from your home, a seller, a dealer or a garage. If your bike has broken down, book ASAP Recovery."] },
    ],
    faqs: [
      { q: "How much does it cost to get a motorcycle delivered?", a: "It depends on distance, the bike, whether it runs and access at both ends. Post your job free and drivers send offers." },
      { q: "Can you transport a motorbike that doesn't run?", a: "Yes. Say it's a non-runner so drivers bring a ramp, winch or recovery truck." },
      { q: "Can I send a scooter or moped?", a: "Yes. Add the make, model and condition, and drivers with a van or trailer can offer to take it." },
    ],
    links: [SV("motorbike-transport"), SV("vehicle-recovery"), SV("quad-bike-and-jet-ski-transport"), SV("auction-car-transport"), L("Post a job", "/get-quote"), BT.bid, BT.fixed, BT.recovery],
  },
  {
    slug: "next-day-courier-and-delivery-cut-off-times", image: "parcels",
    title: "Cut Off Time for Next Day Delivery: Next Day Courier",
    h1: "Cut off time for next day delivery: how a next day courier works",
    description: "What the cut off time for next day delivery means, and how to book a next day courier for parcels, sofas, beds and appliances on CargoOne.",
    intro: "The cut off time for next day delivery is the latest time you can order or book for it to arrive the next day. Big parcel networks set one cut off for everyone. With CargoOne, you book a driver for a date, so the timing depends on your job and the drivers near you.",
    sections: [
      { h: "What is the cut off time for next day delivery?", p: ["With shops and parcel networks, the cut off is the time by which an order must be placed or a parcel dropped off. After that, it misses the evening trunking run and goes a day later.", "Every shop and network sets its own cut off, so check it on the order page."] },
      { h: "How a next day courier works on CargoOne", p: ["On CargoOne there's no depot or trunking run. You post a job with tomorrow's date, and drivers in the area offer to take it. The sooner you post, the more time drivers have to plan the job around their day.", "If it can't wait until tomorrow, book ASAP Transport and the job goes to nearby drivers who are online now."], list: ["Post the job with the collection date you need", "Add sizes, weight and access at both ends", "Compare driver offers or set a fixed price", "Follow the driver live and get photo proof at delivery"] },
      { h: "Next day delivery for sofas, beds and appliances", p: ["People often look for next day delivery on large items like sofas, beds, wardrobes and washing machines. If a shop can't deliver soon enough, you can collect from the shop with a CargoOne driver instead.", "Add the shop's address, opening hours and order reference, and say whether you need help carrying the item into your home."] },
      { h: "Next day courier in Birmingham and other cities", p: ["Searches for a next day courier come from Birmingham, Coventry and Peterborough as well as across the UK. CargoOne drivers cover England, Scotland, Wales and Northern Ireland, so you can post a job wherever the collection is."] },
    ],
    faqs: [
      { q: "What is the cut off time for next day delivery?", a: "For shops and parcel networks, it's the latest time to order or drop off for delivery the next day. Each one sets its own. On CargoOne, you book a driver for the date you need."
      },
      { q: "Can I book a courier for tomorrow?", a: "Yes. Post a job with tomorrow's date and drivers in the area can offer to take it. Book 24/7." },
      { q: "Can I get a washing machine or sofa delivered next day?", a: "Often, yes. Post the job with the shop or seller's address and tomorrow's date, and add sizes and access details." },
    ],
    links: [SV("same-day-courier"), SV("parcel-delivery"), SV("sofa-delivery"), SV("appliance-delivery"), SV("business-and-retail-deliveries"), L("Post a job", "/get-quote"), BT.bid, BT.fixed, BT.asap],
  },
  {
    slug: "bed-and-mattress-transport", image: "furniture",
    title: "Bed Transport: How to Move a Bed or Mattress",
    h1: "Bed transport: how to move or send a bed or mattress",
    description: "Bed transport and mattress delivery made simple: how to prepare a bed frame and mattress, which van you need and what affects the price.",
    intro: "Bed transport covers everything from a single mattress to a king-size bed frame with a headboard. Whether you've bought a bed second hand, are moving home or are sending one to family, this guide explains how to prepare it and book a bed courier on CargoOne.",
    sections: [
      { h: "How to move a bed with a courier", p: ["Post a job with the collection and delivery addresses, the bed size and what's included, such as the frame, headboard, base and mattress. A driver with a suitable van collects it and takes it straight to the drop-off.", "Say whether the frame is already taken apart and whether you need help carrying it up or down stairs."] },
      { h: "How do I ship a mattress?", p: ["Mattresses bend and mark easily, so protect them before they travel."], list: ["Put the mattress in a sealed mattress bag", "Keep it flat or on its side, never folded", "Measure the length, width and depth", "Say if it's a memory foam or pocket sprung mattress, as these are heavier"] },
      { h: "Preparing a bed frame for transport", p: ["Most bed frames need taking apart to fit through doors and into a van. Do this before the driver arrives, or say in the job that you need help.", "Put screws and bolts in a bag and tape it to the headboard. Wrap slats together and protect corners with blankets or cardboard."] },
      { h: "Which van do you need?", p: ["A single mattress fits in a small van. A double or king-size frame with a mattress usually needs a medium or large van. Divan bases and ottoman beds are heavy, so two people may be needed. Accurate sizes help match the right vehicle first time."] },
      { h: "What affects the price of bed transport", p: ["The price depends on the size and weight of the bed, the distance, stairs and parking at each end, whether two people are needed and how soon it must arrive. Flexible dates give drivers more chance to fit your job in.", "Post a Bid Job and compare offers from drivers, or set your own price with a Fixed Price Job."] },
    ],
    faqs: [
      { q: "What is the easiest way to send a mattress?", a: "Bag it, measure it and post it as a Bid Job. Drivers can fit it around other jobs and send offers. If other furniture is going too, add everything to one job." },
      { q: "Can a driver collect a bed from a shop or seller?", a: "Yes. Add the address, a contact name and any order or collection reference." },
      { q: "Will the driver take my bed apart?", a: "Dismantling isn't included as standard. Take it apart before the driver arrives, or say in the job that you need help." },
    ],
    links: [SV("bed-and-mattress-delivery"), SV("furniture-delivery"), SV("wardrobe-and-flat-pack-delivery"), SV("marketplace-collection"), SV("man-and-van"), L("Post a job", "/get-quote"), BT.bid, BT.fixed],
  },
);
Object.assign(GUIDE_MORE, {
    "parcel-delivery-to-any-uk-town": { sections: [], faqs: [] },
    "covered-and-enclosed-car-transport": { sections: [], faqs: [] },
    "motorcycle-transport-guide": { sections: [], faqs: [] },
    "next-day-courier-and-delivery-cut-off-times": { sections: [], faqs: [] },
    "bed-and-mattress-transport": { sections: [], faqs: [] },
});
Object.assign(GUIDE_FINAL, {
    "parcel-delivery-to-any-uk-town": [{ h: "Sending a large or awkward parcel", p: ["If the parcel is too big or heavy for a standard box, describe it fully and add photos. Drivers with larger vans can then offer to take it, and you can see our large item courier page for bulky items."] }, { q: "Can I send more than one parcel in the same job?", a: "Yes. List every parcel with its size and weight in one job." }],
    "covered-and-enclosed-car-transport": [{ h: "On the day of collection", p: ["Be there when the driver arrives, walk round the car together and agree its condition before loading. At delivery, check the car again before you sign. Keep your photos until you're happy with the job."] }, { q: "Do I need to be there when the car is collected?", a: "It's best if you or someone you trust is there to hand over the keys and check the car with the driver." }],
    "motorcycle-transport-guide": [{ h: "On the day of collection", p: ["Check the bike with the driver before it's loaded, and make sure it's strapped down at both ends. At delivery, look it over before you sign."] }, { q: "Can more than one motorbike go in the same job?", a: "Yes. List each bike in the job so drivers can bring a vehicle with enough space." }],
    "next-day-courier-and-delivery-cut-off-times": [{ h: "Tips for a smooth next day delivery", p: ["Post the job as early as you can, give exact sizes and weights, and make sure someone is at each address. Add contact numbers and any gate codes or loading bay details."] }, { q: "What if my item needs to go today?", a: "Book ASAP Transport and the job goes to nearby drivers who are online now." }],
    "bed-and-mattress-transport": [{ h: "Moving a bed as part of a bigger move", p: ["If the bed is going with other furniture or boxes, add everything to one job. See our house removals and man and van pages for larger moves."] }, { q: "Can I send a bed frame and mattress together?", a: "Yes. List both in the job with their sizes, and drivers can offer to take them in one trip." }],
});

// Guides batch 30 Dec 2026: four 2027 guides (additive only).
GUIDES_BASE.push(
  {
    slug: "moving-house-in-2027", image: "house_moves",
    title: "Moving House in 2027: A Month-by-Month Planning Guide | CargoOne",
    h1: "Moving house in 2027: a month-by-month planning guide",
    description: "Planning a house move in 2027? When to book, the busiest and quietest times to move, and what to do 8 weeks, 4 weeks and 1 week before moving day.",
    intro: "If you're moving house in 2027, the date you pick affects how easy the move is to book. Some weeks are much busier than others, and a little planning means more drivers have room for your job. This guide covers the best and busiest times to move in 2027 and what to do in the weeks before. For a full list of jobs on the day itself, see our house move checklist.",
    sections: [
      { h: "The busiest times to move in 2027", p: ["Demand for removals isn't the same all year. These times are usually the busiest, so book as early as you can if your move falls in one of them:"], list: ["Fridays, because many house sales and tenancies complete on a Friday", "The last few days of each month, when many tenancies start and end", "Summer, especially the school holidays", "Bank holiday weekends", "September, when students move into and out of shared homes"] },
      { h: "The quietest times to move", p: ["If your dates are flexible, a quieter day gives you more choice of drivers and times. Midweek moves, from Monday to Thursday, are usually easier to book. The middle of the month is often quieter than the end. Outside the school holidays, January to March and October to November are generally calmer, although the first weeks of January can be busy as people move after the holidays.", "Check the GOV.UK bank holidays page for the 2027 dates in England and Wales, Scotland and Northern Ireland before you choose your day."] },
      { h: "8 weeks before you move", p: ["Start early, especially if you're moving at a busy time:"], list: ["Pick your moving date, or a range of dates if you're waiting for completion", "Sort through each room and decide what to sell, give away or take to the tip", "Measure large furniture and check it will fit through doors at the new home", "Gather boxes, tape and packing materials", "Start a list of everyone who needs your new address"] },
      { h: "4 weeks before you move", p: ["Now is a good time to book your move. Post your job free on CargoOne with both addresses, your date and a list of what's going. With a Bid Job, document-checked drivers send you their prices and you choose. With a Fixed Price Job, you set the price and a suitable driver accepts it. If your completion date might change, say so in the job."], list: ["Book time off work for moving day", "Arrange parking at both addresses, including a permit if your council needs one", "Start packing rooms and items you don't use every day", "Tell your energy, water, broadband and council tax providers your moving date"] },
      { h: "1 week before you move", p: ["In the final week, focus on confirming the details and finishing the packing:"], list: ["Confirm the details of your job and update anything that's changed", "Finish packing, and label every box with its room", "Take beds and large furniture apart, or say in your job if you need help", "Defrost the freezer and drain the washing machine", "Pack a bag with essentials for the first night: chargers, toiletries, medicines, documents and a change of clothes"] },
      { h: "On moving day", p: ["Be ready when the driver arrives, show them anything fragile or heavy, and check each room is empty before you leave. Take meter readings at both homes. If something comes up on the day, message your driver in the app."] },
      { h: "Moving at short notice", p: ["Sometimes a move happens fast, such as a quick completion or a tenancy that ends early. For a small move that needs to happen today, ASAP Transport sends your job to nearby drivers who are online, and the first suitable driver to accept is assigned. For bigger moves, post a Bid Job as soon as you know your date so drivers can quote."] },
    ],
    faqs: [
      { q: "What is the best day of the week to move house in 2027?", a: "Midweek, from Monday to Thursday, is usually easier to book than a Friday or a weekend. Fridays are busy because many sales and tenancies complete then." },
      { q: "How far ahead should I book my removal?", a: "Around four weeks ahead suits most moves. Book earlier for summer, the end of the month or bank holiday weekends. If your completion date isn't fixed yet, post your job and say the date may change." },
      { q: "Is January a good time to move house?", a: "January to March is often calmer than summer, which can make it easier to book. The first weeks of January can still be busy as people move after the holidays." },
      { q: "Can I book a removal if my completion date isn't confirmed?", a: "Yes. Post your job with your expected date and say it may change. Update the job, or message your driver, as soon as the date is confirmed." },
    ],
    links: [SV("house-removals"), SV("man-and-van"), L("House move checklist", "/guides/house-move-checklist"), L("Student and small flat moves", "/guides/student-and-small-flat-moves-guide"), L("Post a job", "/get-quote"), BT.bid, BT.fixed, BT.asap],
  },
  {
    slug: "how-to-transport-a-car-uk-2027-guide", image: "/images/car-transporter-hero.webp",
    title: "How to Transport a Car in the UK: 2027 Guide | CargoOne",
    h1: "How to transport a car in the UK: 2027 guide",
    description: "Your options for moving a car in the UK in 2027: open or enclosed transport, recovery trucks for non-runners, auction collections and how to prepare the car.",
    intro: "Whether you've bought a car from the other end of the country, won one at auction, or need a non-runner moved to a garage, there's more than one way to get it there. This 2027 guide explains the main options for transporting a car in the UK, how to choose between them and how to get the car ready.",
    sections: [
      { h: "Your main options", p: ["Most car moves in the UK use one of these:"], list: ["An open car transporter: the most common choice for everyday cars, carrying one or more cars on an open trailer or truck", "Enclosed transport: the car travels inside a covered trailer, which many owners choose for classic, prestige or freshly restored cars", "A recovery truck: a flatbed or tilt-bed truck with a winch, used for non-runners and cars that can't be driven", "Driving it yourself: possible if the car is road legal, taxed, insured and has a valid MOT"] },
      { h: "Which option suits your car?", p: ["Think about the car's condition and value, and the distance. A road-legal everyday car going a long way usually suits an open transporter. A valuable or classic car may be worth moving enclosed. A car that doesn't start, has no keys or has wheels that won't turn needs a recovery truck with a winch. Say all of this in your job so drivers with the right vehicle can quote."] },
      { h: "Collecting a car from an auction", p: ["Cars bought at online auctions, including salvage auctions, often need collecting within a few days before storage charges start. Add the auction site address, the lot or stock number, the collection deadline and whether the car runs. Our guide to collecting a car from Copart or a car auction explains each step."] },
      { h: "How to prepare the car", p: ["A few minutes of preparation makes collection quicker and protects you if there's a problem:"], list: ["Remove personal belongings and loose items", "Take dated photos of all sides, including any existing damage", "Leave some fuel or charge if the car runs", "Make sure the driver will have the keys, any locking wheel nut key and alarm fobs", "Check the tyres are inflated so the car can be loaded"] },
      { h: "Paperwork and cover", p: ["Keep the V5C logbook yourself; you don't need to hand it to the driver. Ask the driver what cover they have for your car while it's on their vehicle, and check your own car insurance too. At delivery, walk round the car with the driver before you sign anything."] },
      { h: "How to book car transport on CargoOne", p: ["Post your job free with the collection and delivery addresses, the make and model, whether it runs and any deadlines. With a Bid Job, document-checked drivers send you their prices, so you can compare. With a Fixed Price Job, you set the price and a suitable driver accepts it. If the car has broken down and needs moving today, ASAP Recovery alerts recovery drivers nearby."] },
    ],
    faqs: [
      { q: "How can I keep the cost of car transport down?", a: "It depends on the distance, the car's condition and how flexible your dates are. Flexible dates on a Bid Job let drivers fit your car around other jobs and send offers, so you can compare prices." },
      { q: "Do I need to be there when my car is collected?", a: "Someone should be there to hand over the keys and walk round the car with the driver. If that can't be you, add the contact's name and phone number to your job." },
      { q: "Can you transport a car that doesn't run?", a: "Yes. Say it's a non-runner when you post the job, and whether it has keys and the wheels turn, so a driver with a winch or recovery truck can quote." },
      { q: "Can I track my car while it's being moved?", a: "Yes. On CargoOne you can follow your driver live on the map and get photo proof when the car is delivered." },
    ],
    links: [SV("car-transport"), SV("non-runner-car-transport"), SV("auction-car-transport"), L("Collecting a car from Copart or an auction", "/guides/how-to-collect-a-car-from-copart-or-a-car-auction"), L("Recovery truck or car transporter?", "/guides/recovery-truck-vs-car-transporter"), BT.bid, BT.fixed, BT.recovery],
  },
  {
    slug: "self-employed-courier-driver-2027-insurance-licence-vehicle", image: "parcels",
    title: "Becoming a Self-Employed Courier Driver in 2027: Insurance, Licence & Vehicle | CargoOne",
    h1: "Becoming a self-employed courier driver in 2027: insurance, licence and vehicle",
    description: "Thinking of becoming a self-employed courier driver in 2027? The insurance, licence, vehicle and tax basics to sort out before you take your first paid job.",
    intro: "Working as a self-employed courier driver lets you choose your jobs and your hours. Before you take your first paid job, there are a few things to get right: the right insurance, the right licence for your vehicle, and registering as self-employed. This 2027 guide covers the basics. It's general information, so always check the details with your insurer and on GOV.UK.",
    sections: [
      { h: "Insurance: hire and reward cover", p: ["If you carry goods for other people and get paid for it, you need insurance that covers hire and reward, often sold as courier insurance. Standard policies for social, domestic and pleasure use, commuting or general business use don't cover it, and motor trade policies usually exclude it too. Without the right cover, your insurer may refuse a claim, and driving without valid insurance can lead to penalty points, a fine and a driving ban."], list: ["Courier (hire and reward) insurance for the vehicle you'll use", "Goods in transit insurance, which protects the items you carry", "Public liability insurance, which helps if you damage property or someone is hurt while you're working"] },
      { h: "Your driving licence", p: ["A full UK car licence (category B) lets you drive vehicles up to 3,500 kg maximum authorised mass, which covers most cars and vans. If you passed your car test before 1 January 1997, you may also be able to drive vehicles up to 7,500 kg (category C1). Car licence holders can also tow a trailer up to 3,500 kg maximum authorised mass. Check the categories on your licence and the GOV.UK rules for your vehicle before you start."] },
      { h: "Choosing a vehicle", p: ["The vehicle you use decides which jobs you can do. A car suits documents and small parcels. A small van covers parcels, single items and smaller moves. A large van or Luton van opens up furniture, man and van and removals work. Car transporters and recovery trucks are used for moving vehicles. Many drivers start with the vehicle they have and upgrade later."] },
      { h: "Operator licences and heavier vehicles", p: ["You don't need an operator's licence to use a van up to 3,500 kg for UK work. Goods vehicles over 3,500 kg, and some vehicle and trailer combinations, usually do need one when they're used for hire and reward. If you're planning to use a heavier vehicle or tow for paid work, check the operator licensing rules on GOV.UK first."] },
      { h: "Registering as self-employed", p: ["When you start working for yourself, you need to register with HMRC for Self Assessment, keep records of what you earn and spend, and file a tax return each year. Making Tax Digital for Income Tax is being phased in from April 2026, starting with people who earn more, and it widens to more self-employed people from April 2027. Check GOV.UK to see if and when it applies to you."] },
      { h: "Starting out with CargoOne", p: ["CargoOne is a UK marketplace where customers post courier, man and van, removals, vehicle transport and recovery jobs. It's free to join for drivers. You upload your documents, including your licence, hire and reward insurance and V5C, and we check them before approving your account. Once approved, you choose the jobs that suit you and set your own price on Bid Jobs. You can also accept Fixed Price Jobs, and go online for ASAP Transport and ASAP Recovery."] },
    ],
    faqs: [
      { q: "Do I need special insurance to be a courier driver?", a: "Yes. You need insurance that covers hire and reward, also called courier insurance, for the vehicle you use. Goods in transit and public liability cover are also recommended." },
      { q: "Can I be a courier driver with a car?", a: "Yes. A car is fine for documents and small parcels, as long as it's insured for hire and reward. A van lets you take on larger jobs." },
      { q: "Do I need an operator's licence for a van?", a: "Not for a van up to 3,500 kg used for UK work. Heavier goods vehicles, and some vehicle and trailer combinations, usually need one for paid work. Check GOV.UK for your setup." },
      { q: "Is it free to join CargoOne as a driver?", a: "Yes. It's free to join for drivers. You upload your documents and we check them before approving your account." },
    ],
    links: [L("Become a driver", "/drivers"), L("Courier and delivery jobs for self-employed drivers", "/guides/courier-and-delivery-jobs-for-self-employed-drivers"), SV("same-day-courier"), SV("man-and-van"), BT.bid, BT.fixed, BT.asap, BT.recovery],
  },
  {
    slug: "same-day-courier-2027-how-to-send-something-today", image: "parcels",
    title: "Same-Day Courier in 2027: How to Send Something Today | CargoOne",
    h1: "Same-day courier in 2027: how to send something today",
    description: "Need something delivered today? How to book a same-day courier in the UK in 2027, what drivers need to know and how to get your item moving fast.",
    intro: "When something has to arrive today, a direct same-day courier collects it and takes it straight to the drop-off, with no depot in between. This 2027 guide explains how to book a same-day delivery in the UK, what information gets your job moving fastest and how to choose the right way to book.",
    sections: [
      { h: "How same-day delivery works", p: ["A same-day courier collects your item and drives it directly to the destination. Because there's no sorting centre, it's usually the quickest option for urgent documents, parts, parcels and single items. You can book same-day delivery for almost anything that fits in a car or van, and for larger loads too."] },
      { h: "The fastest way to book: ASAP Transport", p: ["If it needs to go now, ASAP Transport sends your job to nearby drivers who are online. Enter the pickup, drop-off and what you're moving, choose a vehicle and see the price straight away. The first suitable driver to accept is assigned, and you can follow them live on the map. You can book 24/7."] },
      { h: "When a Bid Job works better", p: ["If the delivery needs to happen later today rather than right now, a Bid Job lets document-checked drivers send you their prices so you can compare. Post it as early as you can and include your deadline, so drivers know exactly when it needs to arrive."] },
      { h: "What drivers need to know", p: ["A clear job helps the right driver accept quickly:"], list: ["Exact pickup and drop-off addresses, with postcodes", "What the item is, with its size and weight", "The latest time it needs to arrive", "A contact name and phone number at each end", "Access details, such as parking, stairs or a loading bay"] },
      { h: "Getting the item ready", p: ["Have the item packed, labelled and waiting by the door before the driver arrives, so collection takes minutes rather than an hour. Fragile items should be well protected. If the item is valuable, add photos to the job and keep your own record."] },
      { h: "After delivery", p: ["When the driver drops off the item, they upload photo proof and you get a notification. If the item is going to someone else, let them know it's coming and when."] },
    ],
    faqs: [
      { q: "How quickly can a same-day courier collect?", a: "With ASAP Transport, your job goes to nearby drivers who are online, and you'll see when one accepts. How soon they arrive depends on where they are and the time of day." },
      { q: "Can I book a same-day courier at night or at the weekend?", a: "Yes. You can book 24/7 on CargoOne, including evenings, weekends and bank holidays." },
      { q: "What can I send with a same-day courier?", a: "Documents, parcels, parts, single items and larger loads, as long as you describe them accurately so a driver with a suitable vehicle accepts. Dangerous or illegal goods can't be sent." },
      { q: "Can I track a same-day delivery?", a: "Yes. You can follow your driver live on the map from the moment they accept, and you get photo proof when it's delivered." },
    ],
    links: [SV("same-day-courier"), SV("parcel-delivery"), L("Time-critical and urgent courier delivery", "/guides/time-critical-and-urgent-courier-delivery"), L("Preparing items for a courier", "/guides/preparing-items-for-a-courier"), BT.asap, BT.bid, BT.fixed],
  },
);
Object.assign(GUIDE_MORE, {
  "moving-house-in-2027": { sections: [], faqs: [] },
  "how-to-transport-a-car-uk-2027-guide": { sections: [], faqs: [] },
  "self-employed-courier-driver-2027-insurance-licence-vehicle": { sections: [], faqs: [] },
  "same-day-courier-2027-how-to-send-something-today": { sections: [], faqs: [] },
});
Object.assign(GUIDE_FINAL, {
  "moving-house-in-2027": [{ h: "Moving with pets and children", p: ["Moving day is busy, so plan who will look after children and pets. Keep pets in one quiet, closed room or with a friend while furniture is carried out, and pack a bag with their food, bowls and bedding for the first night."] }, { q: "Can I move just a few items instead of a whole house?", a: "Yes. Add only what's going to your job. Small moves often suit a man and van, and you can book a Bid Job, a Fixed Price Job or ASAP Transport." }],
  "how-to-transport-a-car-uk-2027-guide": [{ h: "Moving more than one car", p: ["If you need two or more cars moved, say so in your job. Some transporters can carry more than one car, which can suit dealers or families moving home with two vehicles. Give the details of each car."] }, { q: "How far ahead should I book car transport?", a: "Booking a few days ahead gives drivers time to plan the route and quote. If your dates are flexible, say so, as it can give you more offers." }],
  "self-employed-courier-driver-2027-insurance-licence-vehicle": [{ h: "Keeping your documents up to date", p: ["Insurance policies and MOTs run out. Keep your documents in date and upload the new ones in the Driver app as soon as you renew, so your account stays active and customers can see you're ready to work."] }, { q: "What documents do I need to join CargoOne as a driver?", a: "Your driving licence, hire and reward insurance certificate, V5C, vehicle photos, a profile photo and proof of address. We check them before approving your account." }],
  "same-day-courier-2027-how-to-send-something-today": [{ h: "Same-day delivery for businesses", p: ["Businesses use same-day couriers for urgent parts, documents, samples and stock. Posting each job with clear deadlines and contacts helps drivers plan and deliver on time."] }, { q: "Is same-day delivery more expensive than next day?", a: "It can be, because a driver goes straight to your drop-off. Enter your job details to see a price, or post a Bid Job to compare offers from drivers." }],
});
// Guides batch 2 (31 Dec 2026): five more 2027 guides (additive only). Every section has a p array.
GUIDES_BASE.push(
  {
    slug: "boat-transport-by-road-uk-2027-guide", image: "boats",
    title: "How to Transport a Boat by Road in the UK: 2027 Guide | CargoOne",
    h1: "How to transport a boat by road in the UK: 2027 guide",
    description: "Moving a dinghy, RIB, jet ski or boat on a trailer in 2027? How boat transport by road works, what to measure, how to prepare the boat and how to book.",
    intro: "Whether you're taking a boat to a marina for the season, moving it to a boatyard for repairs or collecting one you've just bought, boat transport by road takes some planning. This 2027 guide explains how it works, what drivers need to know and how to get your boat ready.",
    sections: [
      { h: "How boats are moved by road", p: ["Most small and medium boats in the UK travel on a road trailer, towed by a suitable vehicle. These are the common setups:"], list: ["A boat already on its own road-legal trailer, towed by a driver with the right tow vehicle", "A boat without a trailer, carried on a flatbed, transporter or low loader", "Jet skis, kayaks and canoes, often on a smaller trailer or in a van", "Larger boats and narrowboats, which usually need a specialist vehicle and a crane at each end"] },
      { h: "What to measure before you book", p: ["The right driver and vehicle depend on the size and weight of the boat. Add these to your job:"], list: ["Overall length, including the outboard engine or any bowsprit", "Beam (the widest point of the boat)", "Height on the trailer, including any fixed fittings", "Approximate weight of the boat and trailer together", "Whether the trailer is road legal, with working lights, tyres and brakes"] },
      { h: "Wide and heavy boats", p: ["Some boats are wider or heavier than standard road limits allow, and are then classed as wide or abnormal loads. These moves can need extra route planning, police notification and sometimes an escort vehicle. If your boat is large, say so clearly in your job, and check the abnormal loads guidance on GOV.UK. Drivers with experience of large loads can tell you what your move needs."] },
      { h: "Preparing the boat", p: ["Good preparation protects the boat on the road and makes loading quicker:"], list: ["Remove or tie down loose gear, cushions and equipment", "Lower or remove masts, aerials and anything that adds height", "Fit and secure the cover so it can't flap at speed", "Drain water and fuel where you can, and turn off the batteries", "Check the trailer's wheel bearings, tyres, lights and coupling"] },
      { h: "Marinas, boatyards and slipways", p: ["Many moves start or end at a marina or boatyard. Check their opening times, whether you need to book a crane or slipway slot, and any gate codes or release paperwork the driver will need. Add these details to your job so the driver arrives at the right time with the right information."] },
      { h: "How to book boat transport on CargoOne", p: ["Post your job free with the pickup and drop-off locations, the boat's measurements and weight, whether it's on a trailer and any marina or crane details. With a Bid Job, document-checked drivers send you their prices so you can compare. With a Fixed Price Job, you set the price and a suitable driver accepts it. You can book 24/7."] },
    ],
    faqs: [
      { q: "Does my boat need its own trailer to be moved?", a: "Not always. If it's on a road-legal trailer, a driver with a suitable tow vehicle can move it. If not, say so and describe the boat, so a driver with a flatbed or transporter can quote." },
      { q: "Can you move a narrowboat by road?", a: "Narrowboats can be moved by road, but they usually need a specialist vehicle and a crane at each end. Add the length, weight and both crane locations to your job." },
      { q: "Can a boat be collected from a marina?", a: "Yes. Add the marina's name and address, its opening times and any booking or gate information the driver needs." },
      { q: "Can I track my boat while it's being moved?", a: "Yes. You can follow your driver live on the map, and you get photo proof when the boat is delivered." },
    ],
    links: [SV("boat-transport"), SV("quad-bike-and-jet-ski-transport"), SV("horsebox-and-trailer-transport"), L("Shipping container transport guide", "/guides/shipping-container-transport-guide"), BT.bid, BT.fixed],
  },
  {
    slug: "horsebox-and-trailer-transport-2027-guide", image: "/images/horsebox-hero-v2.webp",
    title: "Horsebox and Trailer Transport: 2027 Guide | CargoOne",
    h1: "Horsebox and trailer transport: a 2027 guide",
    description: "Need a horsebox, horse trailer or general trailer moved in 2027? How towing and carrying a trailer works, what to check and how to book a driver.",
    intro: "If you've bought a horse trailer, need a horsebox taken to a workshop or want a general trailer moved between home and a yard, you don't have to tow it yourself. This 2027 guide explains how horsebox and trailer transport works, what to check before the move and how to book. It covers moving the horsebox or trailer itself, not animals.",
    sections: [
      { h: "What can be moved", p: ["Drivers can move most horseboxes and trailers, either by towing them or carrying them on another vehicle:"], list: ["Horse trailers and floats", "Small horseboxes, running or non-running", "Car, plant and box trailers", "Livestock trailers, empty", "Trailers bought privately or from a dealer"] },
      { h: "Towing or carrying?", p: ["A trailer with a sound coupling, working lights, good tyres and brakes can usually be towed. A trailer that isn't roadworthy, or a horsebox that won't start or drive, is normally carried on a flatbed or recovery truck. Say which applies in your job, and add photos if you can, so drivers with the right vehicle can quote."] },
      { h: "Checks before the move", p: ["A few quick checks help the move go smoothly:"], list: ["The hitch type and that the coupling and breakaway cable work", "Tyre condition and pressures, including the spare", "Lights and the electrical connection", "That the brakes aren't seized if the trailer has been standing", "That the ramp and doors close and lock securely"] },
      { h: "Yards, fields and farms", p: ["Many horseboxes and trailers are kept at yards or in fields. Tell the driver about the ground conditions, gate widths, tight turns and where they can park and hitch up. In wet weather, a vehicle that can manage soft ground may be needed, so the more detail you give, the better."] },
      { h: "What about animals?", p: ["This service is for moving the horsebox or trailer itself. Transporting horses and other animals has its own welfare rules and authorisation requirements. If you need animals moved, contact us first rather than posting it as a trailer job."] },
      { h: "How to book on CargoOne", p: ["Post your job free with the pickup and drop-off, the type of horsebox or trailer, its size and weight, the hitch type and whether it runs or rolls. With a Bid Job, document-checked drivers send you offers. With a Fixed Price Job, you set the price and a suitable driver accepts it."] },
    ],
    faqs: [
      { q: "Can you move a horsebox that won't start?", a: "Yes. Say it's a non-runner and add its size and weight, so a recovery driver with a suitable vehicle can quote." },
      { q: "Do you move horses?", a: "This service is for the horsebox or trailer only. If you need animals moved, contact us first." },
      { q: "What details do drivers need?", a: "The type of trailer or horsebox, its size and weight, the hitch type, whether it runs or rolls and any access notes for the yard or field." },
      { q: "Can I track the move?", a: "Yes. Once the driver sets off you can follow them on the map, and you get photo proof at delivery." },
    ],
    links: [SV("horsebox-and-trailer-transport"), SV("caravan-transport"), SV("vehicle-recovery"), L("Recovery truck or car transporter?", "/guides/recovery-truck-vs-car-transporter"), BT.bid, BT.fixed, BT.recovery],
  },
  {
    slug: "refrigerated-transport-uk-2027-guide", image: "/images/driver-refrigerated-hero.webp",
    title: "Refrigerated Transport in the UK: 2027 Guide to Chilled & Frozen Delivery | CargoOne",
    h1: "Refrigerated transport in the UK: a 2027 guide to chilled and frozen delivery",
    description: "Need goods kept chilled or frozen on the way in 2027? How refrigerated transport works, what drivers need to know and how to book a refrigerated van.",
    intro: "Food, drink, flowers and other temperature-sensitive goods need to stay at the right temperature from pickup to delivery. This 2027 guide explains how refrigerated transport works in the UK, how to describe your goods so the right driver accepts, and how to book a refrigerated van.",
    sections: [
      { h: "Chilled or frozen?", p: ["The first thing a driver needs to know is the temperature your goods must stay at. Chilled goods, such as fresh food, dairy and some flowers, are usually kept just above freezing. Frozen goods need to stay frozen solid for the whole journey. Give the exact range you need, as some goods have tighter limits than others."] },
      { h: "What drivers need to know", p: ["A clear job helps a driver with the right refrigerated vehicle accept quickly:"], list: ["What the goods are and how they're packed", "The temperature range they must stay within", "How many boxes, crates or pallets there are", "How long the goods can safely be out of the cold during loading", "Collection and delivery times, including any delivery window"] },
      { h: "Getting the goods ready", p: ["Have the goods packed, labelled and ready at the right temperature before the driver arrives, so loading is quick and the doors are open for as short a time as possible. Many senders ask the driver to pre-cool the van before collection, so say so in your job if you need it."] },
      { h: "Food businesses and regulated goods", p: ["If you run a food business, you're responsible for keeping food safe, including while it's being transported. Check the Food Standards Agency guidance for your goods, and confirm with the driver how the temperature is kept and recorded. We don't handle hazardous goods. For medicines or anything else that's regulated, check the driver can meet the requirements before you book."] },
      { h: "Same-day and regular deliveries", p: ["For urgent chilled or frozen deliveries, ASAP Transport sends your job to nearby drivers who are online, and the first suitable driver to accept is assigned. For planned deliveries, a Bid Job lets document-checked drivers send you their prices, and a Fixed Price Job lets you set the price."] },
    ],
    faqs: [
      { q: "How do I make sure the van keeps the right temperature?", a: "State the temperature range in your job and confirm it with the driver before you book, including how the temperature is monitored." },
      { q: "Can I book refrigerated transport today?", a: "Yes. Use ASAP Transport and your job goes to drivers available near the pickup." },
      { q: "Can you move medicines or hazardous goods?", a: "We don't handle hazardous goods. For medicines or other regulated goods, check the driver can meet the requirements before you book." },
      { q: "Can I book regular chilled deliveries for my business?", a: "Yes. Post each delivery as a job with its own times and details. A business account can help you manage regular bookings." },
    ],
    links: [SV("refrigerated-transport"), SV("business-and-retail-deliveries"), SV("pallet-delivery"), L("Time-critical and urgent courier delivery", "/guides/time-critical-and-urgent-courier-delivery"), BT.asap, BT.bid, BT.fixed],
  },
  {
    slug: "motorhome-and-campervan-transport-2027-guide", image: "/images/driver-caravan-towing-hero.webp",
    title: "Motorhome and Campervan Transport: 2027 Guide | CargoOne",
    h1: "Motorhome and campervan transport: a 2027 guide",
    description: "Bought a motorhome far away, or need a campervan moved for repairs or storage in 2027? How motorhome transport works, what to prepare and how to book.",
    intro: "Motorhomes and campervans are bigger and heavier than cars, so moving one takes the right vehicle. Whether you've bought one from a dealer at the other end of the country, need one taken to a workshop, or have one that won't start, this 2027 guide explains your options and how to book.",
    sections: [
      { h: "Your options", p: ["How a motorhome or campervan is moved depends on its size, weight and condition:"], list: ["Smaller campervans and van conversions can often go on a standard car transporter", "Larger coachbuilt and A-class motorhomes usually need a heavier transporter, low loader or heavy recovery vehicle", "Non-runners need a recovery vehicle with a winch suited to the weight"] },
      { h: "Size and weight matter", p: ["Many motorhomes weigh more than 3,500 kg, and some are taller than standard transporters allow. Check the length, height and weight on the vehicle's plate or V5C and add them to your job, along with whether it runs, steers and brakes. This helps drivers with a suitable vehicle quote."] },
      { h: "Preparing a motorhome for transport", p: ["Before collection, get the inside and outside ready for the road:"], list: ["Turn off the gas and secure the bottles", "Drain fresh and waste water tanks", "Close and latch all cupboards, drawers, windows and roof lights", "Secure or remove loose items, including bikes and roof boxes", "Retract steps and make sure the awning is fully wound in and locked", "Take dated photos of the outside and any existing damage"] },
      { h: "Collecting from a dealer or storage site", p: ["Add the site address, its opening times and any release or booking reference the driver will need. Some storage sites only allow collection at set times, so check before you book and include it in your job."] },
      { h: "How to book on CargoOne", p: ["Post your job free with the make and model, its length, height and weight, its condition and both addresses. With a Bid Job, document-checked car transporter and heavy recovery drivers send you their prices. With a Fixed Price Job, you set the price and a suitable driver accepts it. If it has broken down and needs moving now, ASAP Recovery alerts recovery drivers nearby."] },
    ],
    faqs: [
      { q: "What details should I give for a motorhome move?", a: "The make and model, its length, height and weight, and whether it runs, steers and brakes. Photos help too." },
      { q: "Can you move a motorhome that doesn't run?", a: "Yes. Say so in the job, or book ASAP Recovery, and drivers can bring a winch or recovery truck suited to its weight." },
      { q: "Can a motorhome be collected from a dealer?", a: "Yes. Add the dealer's address, opening times and any release reference they need." },
      { q: "Can I track my motorhome while it's moved?", a: "Yes. You can follow the driver live on the map and get photo proof at delivery." },
    ],
    links: [SV("motorhome-and-campervan-transport"), SV("caravan-transport"), SV("car-transport"), L("How to transport a car in the UK: 2027 guide", "/guides/how-to-transport-a-car-uk-2027-guide"), BT.bid, BT.fixed, BT.recovery],
  },
  {
    slug: "long-distance-delivery-uk-2027-guide", image: "long_distance_uk",
    title: "Long-Distance Delivery in the UK: 2027 Guide | CargoOne",
    h1: "Long-distance delivery in the UK: a 2027 guide",
    description: "Sending furniture, a large item, pallets or a car the length of the UK in 2027? How long-distance delivery works, how to plan it and how to book.",
    intro: "Moving something from one end of the UK to the other, from Cornwall to Scotland or London to Northern Ireland, is a bigger job than a local run. This 2027 guide explains how long-distance delivery works, how to plan it and how to get the best fit for your item and your timing.",
    sections: [
      { h: "What can be sent long distance", p: ["Almost anything that can be moved locally can be moved across the country:"], list: ["Furniture and single large items", "Parcels and boxes too big for standard services", "Pallets and business goods", "Cars, vans and motorbikes", "Full or part house moves"] },
      { h: "Dedicated van or flexible dates?", p: ["A dedicated driver collects your item and drives it straight to the drop-off, which suits urgent or valuable items. If your dates are flexible, drivers can fit your item around other jobs on the same route, including return journeys that would otherwise be empty. On CargoOne, say how flexible you are in your job, as it can bring more offers."] },
      { h: "Planning the timing", p: ["Long journeys take time, and drivers need breaks. Give a realistic window for collection and delivery, and avoid tight deadlines unless you really need them. Bank holiday weekends and the end of the month can be busier, so book early for those dates."] },
      { h: "Scotland, Northern Ireland and the islands", p: ["Deliveries to Northern Ireland, the Scottish islands and other islands usually involve a ferry crossing, which affects timing and planning. Add the full addresses and any ferry preferences to your job, and allow extra time for the crossing."] },
      { h: "Packing for a long journey", p: ["Items travel further and for longer, so pack them well:"], list: ["Wrap furniture and protect corners and legs", "Box loose items and label each box", "Take dated photos of valuable items before collection", "Make sure someone is at the delivery address to receive it"] },
      { h: "How to book on CargoOne", p: ["Post your job free with both addresses, what's going, the size and weight, and your dates. With a Bid Job, document-checked drivers send you their prices, so you can compare. With a Fixed Price Job, you set the price and a suitable driver accepts it. You can book 24/7."] },
    ],
    faqs: [
      { q: "How long does a long-distance delivery take?", a: "It depends on the distance, the route and your dates. A dedicated driver goes straight there, while flexible dates may mean a longer window but more offers." },
      { q: "Can I send something to Northern Ireland?", a: "Yes. Add both full addresses to your job. The route includes a ferry crossing, so allow extra time." },
      { q: "Is it cheaper to have flexible dates?", a: "Often, yes. Flexible dates let drivers fit your item around other jobs on the same route, which can bring more offers to compare." },
      { q: "Can I track a long-distance delivery?", a: "Yes. You can follow your driver live on the map and get photo proof at delivery." },
    ],
    links: [SV("long-distance-removals"), SV("large-item-courier"), SV("pallet-delivery"), SV("car-transport"), L("Car transport from England to Northern Ireland", "/guides/car-transport-england-to-northern-ireland"), BT.bid, BT.fixed],
  },
);
Object.assign(GUIDE_MORE, {
  "boat-transport-by-road-uk-2027-guide": { sections: [], faqs: [] },
  "horsebox-and-trailer-transport-2027-guide": { sections: [], faqs: [] },
  "refrigerated-transport-uk-2027-guide": { sections: [], faqs: [] },
  "motorhome-and-campervan-transport-2027-guide": { sections: [], faqs: [] },
  "long-distance-delivery-uk-2027-guide": { sections: [], faqs: [] },
});
Object.assign(GUIDE_FINAL, {
  "boat-transport-by-road-uk-2027-guide": [{ h: "Buying a boat privately", p: ["If you've bought a boat from a private seller, agree a collection time with them, check the trailer is included and road legal, and keep proof of purchase with you. Add the seller's contact details to your job so the driver can arrange access."] }, { q: "Can you move a jet ski or kayaks?", a: "Yes. Jet skis on a trailer and kayaks or canoes can be moved. Add how many there are and whether they're on a trailer." }],
  "horsebox-and-trailer-transport-2027-guide": [{ h: "Trailers that haven't moved for a while", p: ["Trailers left standing for months can have seized brakes, flat or perished tyres and corroded electrics. If yours hasn't moved for a while, say so in your job, so drivers can bring the right vehicle or suggest carrying it instead of towing."] }, { q: "Can you collect a trailer from a field?", a: "Yes. Add the ground conditions, gate width and where the driver can park, so they can bring a suitable vehicle." }],
  "refrigerated-transport-uk-2027-guide": [{ h: "Flowers and plants", p: ["Cut flowers and plants often need cool, steady temperatures and careful handling. Say how they're packed, whether they need to stay upright and any delivery window, especially for events and weddings."] }, { q: "Can a refrigerated van carry pallets?", a: "Many can. Add the number and size of pallets, and whether the drop-off has a loading bay or needs a tail lift." }],
  "motorhome-and-campervan-transport-2027-guide": [{ h: "After delivery", p: ["When the motorhome arrives, walk round it with the driver and compare it with your photos before you sign. Check the inside too, then turn the gas back on and refill the water once it's parked up."] }, { q: "Can you move a campervan conversion?", a: "Yes. Campervans and van conversions are moved regularly. Add the make, model and weight to your job." }],
  "long-distance-delivery-uk-2027-guide": [{ h: "Sending items for someone else", p: ["If the item is going to a friend, relative or customer, add their name and phone number to the job, and let them know when to expect the driver. Photo proof of delivery is uploaded when the item is dropped off."] }, { q: "Can I send a single item across the country?", a: "Yes. A single item can go long distance. Add its size and weight, and flexible dates can help drivers fit it around other jobs." }],
});
export const GUIDES = GUIDES_BASE.map((g) => {
  const [extraSection, ...extraFaqs] = GUIDE_FINAL[g.slug];
  return { ...g, sections: [...g.sections, ...GUIDE_MORE[g.slug].sections, extraSection, ...(GUIDE_SUMMARY[g.slug] || [])], faqs: [...g.faqs, ...GUIDE_MORE[g.slug].faqs, ...extraFaqs, ...(GUIDE_LAST_FAQS[g.slug] || [])] };
});

export const GUIDE_BY_SLUG = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));

// Search-data batch: extra sections and FAQs for service pages (appended only).
const SERVICE_SEARCH = {
  "large-item-courier": {
    sections: [{ h: "Courier services for large items: what we move", p: ["Large item couriers on CargoOne move all kinds of big and bulky items. Each type has its own page:"], links: [SV("sofa-delivery"), SV("bed-and-mattress-delivery"), SV("furniture-delivery"), SV("appliance-delivery"), SV("gym-equipment-delivery"), SV("piano-transport"), SV("bike-and-bicycle-delivery"), SV("single-item-delivery")] }],
    faqs: [
      { q: "Can a courier collect a large item from a shop or seller?", a: "Yes. Add the shop or seller's address, a contact name and any order or collection reference to your job." },
      { q: "Do I need to package a large item?", a: "Not always. Drivers protect items with blankets and straps. Wrap anything fragile if you can, and say in the job if the item isn't boxed." },
    ],
  },
  "shipping-container-transport": {
    sections: [{ h: "Shipping container delivery: what affects the cost", p: ["Every container move is different. The things that change the price are:"], list: ["The container size: 10ft, 20ft or 40ft", "The distance from collection to delivery", "Whether it needs a crane or can be unloaded from a tilt-bed", "The ground and access at the drop spot, including space to manoeuvre and anything overhead"] }],
    faqs: [
      { q: "How do you move a shipping container?", a: "On a lorry with a crane, such as a Hiab, or on a tilt-bed or flatbed truck. Add the size, weight and how it will be unloaded so drivers with the right vehicle can quote." },
      { q: "How much does shipping container delivery cost in the UK?", a: "It depends on the container size, the distance, whether a crane is needed and the access at the drop spot. Enter your job details to see a price for your exact job." },
      { q: "Can a container be moved to a different spot on my land?", a: "Often, yes, if there's firm ground and room for the vehicle. Add photos of both spots so drivers can check." },
    ],
  },
  "static-caravan-transport": {
    faqs: [{ q: "Can you tow a static caravan?", a: "Static caravans aren't built to be towed on the road like a touring caravan. They're usually moved on a low loader or lifted with a crane. Describe the caravan and access so drivers with suitable vehicles can quote." }],
  },
  "appliance-delivery": {
    faqs: [
      { q: "Can you deliver a washing machine?", a: "Yes. Drain it, fit the transit bolts if you have them and add the size and access details to your job." },
      { q: "Do you transport white goods?", a: "Yes. Washing machines, tumble dryers, fridges, freezers, cookers and dishwashers can all be booked. List each one in your job." },
      { q: "Can you deliver a fridge freezer?", a: "Yes. Defrost it, keep it upright where you can and add its height and access details to your job." },
      { q: "Can the driver take my old appliance away?", a: "Say what you need in the job. Drivers who can help will say so in their quote." },
    ],
  },
  "piano-transport": {
    faqs: [
      { q: "How is a piano transported?", a: "It's wrapped in blankets, moved on a piano trolley or dolly, loaded into a van, often with a tail lift, and strapped upright for the journey." },
      { q: "Can you move a piano long distance?", a: "Yes. Add both addresses and full access details, and drivers with suitable vans can quote for the whole journey." },
    ],
  },
};
Object.entries(SERVICE_SEARCH).forEach(([slug, add]) => {
  const s = ALL_SERVICE_BY_SLUG[slug];
  s.faqs = [...s.faqs, ...add.faqs];
  if (add.sections) s.sections = [...(s.sections || []), ...add.sections];
});

// Related guides shown on /services/:slug pages.
export const SERVICE_GUIDES = {
  "parcel-delivery": ["parcel-delivery-to-any-uk-town"],
  "enclosed-car-transport": ["covered-and-enclosed-car-transport"],
  "motorbike-transport": ["motorcycle-transport-guide"],
  "bed-and-mattress-delivery": ["bed-and-mattress-transport"],
  "vehicle-recovery": ["what-to-do-if-your-car-breaks-down", "breaking-down-on-a-motorway", "how-much-does-car-recovery-cost"],
  "car-transport": ["how-much-does-car-transport-cost", "car-transporter-hire-or-book-a-driver", "car-transport-england-to-northern-ireland", "classic-car-transport-guide"],
  "non-runner-car-transport": ["how-to-transport-a-non-running-car", "how-much-does-car-recovery-cost"],
  "auction-car-transport": ["how-to-collect-a-car-from-copart-or-a-car-auction", "buying-a-car-far-away-how-to-get-it-delivered"],
  "large-item-courier": ["large-item-courier-guide", "how-to-send-a-large-or-heavy-item", "how-to-move-a-sofa-or-one-large-item"],
  "sofa-delivery": ["how-much-does-furniture-delivery-cost", "how-to-move-a-sofa-or-one-large-item"],
  "furniture-delivery": ["how-much-does-furniture-delivery-cost", "furniture-store-and-flat-pack-delivery"],
  "house-removals": ["house-move-checklist", "how-much-do-house-removals-cost", "student-and-small-flat-moves-guide"],
  "man-and-van": ["how-to-choose-a-courier-or-man-and-van", "same-day-courier-and-man-and-van-how-it-works"],
  "appliance-delivery": ["washing-machine-and-appliance-delivery"],
  "bike-and-bicycle-delivery": ["how-to-send-a-bike-in-the-uk"],
  "shipping-container-transport": ["shipping-container-transport-guide"],
  "static-caravan-transport": ["moving-a-static-or-touring-caravan"],
  "caravan-transport": ["moving-a-static-or-touring-caravan"],
  "piano-transport": ["piano-transport-guide"],
  "pallet-delivery": ["pallet-delivery-for-small-businesses", "commercial-delivery-and-commercial-courier-services"],
  "marketplace-collection": ["how-to-collect-a-marketplace-or-ebay-purchase"],
  "van-transport": ["how-to-transport-a-van"],
  "same-day-courier": ["courier-and-delivery-jobs-for-self-employed-drivers", "time-critical-and-urgent-courier-delivery"],
  "freight-and-haulage": ["courier-and-delivery-jobs-for-self-employed-drivers", "machinery-and-agricultural-machinery-transport"],
  "document-courier": ["time-critical-and-urgent-courier-delivery"],
  "business-and-retail-deliveries": ["time-critical-and-urgent-courier-delivery", "commercial-delivery-and-commercial-courier-services"],
  "machinery-haulage": ["machinery-and-agricultural-machinery-transport"],
  "agricultural-machinery-transport": ["machinery-and-agricultural-machinery-transport"],
  "building-materials-delivery": ["commercial-delivery-and-commercial-courier-services"],
  "classic-car-transport": ["classic-car-transport-guide"],
};
// Link the 2027 guides from their service pages (additive).
[
  ["house-removals", "moving-house-in-2027"],
  ["man-and-van", "moving-house-in-2027"],
  ["car-transport", "how-to-transport-a-car-uk-2027-guide"],
  ["auction-car-transport", "how-to-transport-a-car-uk-2027-guide"],
  ["same-day-courier", "self-employed-courier-driver-2027-insurance-licence-vehicle"],
  ["same-day-courier", "same-day-courier-2027-how-to-send-something-today"],
  ["parcel-delivery", "same-day-courier-2027-how-to-send-something-today"],
].forEach(([service, guide]) => {
  SERVICE_GUIDES[service] = [...(SERVICE_GUIDES[service] || []), guide];
});
// Related guides for service pages that had none, and for guides not yet linked from any service page (additive, 30 Dec 2026).
[
  ["student-moves", "student-and-small-flat-moves-guide"],
  ["student-moves", "house-move-checklist"],
  ["wardrobe-and-flat-pack-delivery", "furniture-store-and-flat-pack-delivery"],
  ["wardrobe-and-flat-pack-delivery", "how-much-does-furniture-delivery-cost"],
  ["single-item-delivery", "how-to-move-a-sofa-or-one-large-item"],
  ["single-item-delivery", "how-to-send-a-large-or-heavy-item"],
  ["single-item-delivery", "how-to-post-a-job-on-cargoone"],
  ["gym-equipment-delivery", "how-to-send-a-large-or-heavy-item"],
  ["hot-tub-delivery", "how-to-send-a-large-or-heavy-item"],
  ["garden-and-outdoor-items", "how-to-send-a-large-or-heavy-item"],
  ["long-distance-removals", "house-move-checklist"],
  ["long-distance-removals", "how-much-do-house-removals-cost"],
  ["office-removals", "commercial-delivery-and-commercial-courier-services"],
  ["dealer-and-trade-car-delivery", "how-much-does-car-transport-cost"],
  ["dealer-and-trade-car-delivery", "how-to-collect-a-car-from-copart-or-a-car-auction"],
  ["fragile-and-high-value-delivery", "preparing-items-for-a-courier"],
  ["antique-and-artwork-delivery", "preparing-items-for-a-courier"],
  ["quad-bike-and-jet-ski-transport", "motorcycle-transport-guide"],
  ["hiab-and-crane-delivery", "shipping-container-transport-guide"],
  ["hiab-and-crane-delivery", "machinery-and-agricultural-machinery-transport"],
  ["event-equipment-transport", "commercial-delivery-and-commercial-courier-services"],
  ["event-equipment-transport", "time-critical-and-urgent-courier-delivery"],
  ["man-and-van", "bid-jobs-vs-fixed-price-jobs"],
  ["furniture-delivery", "bid-jobs-vs-fixed-price-jobs"],
  ["house-removals", "bid-jobs-vs-fixed-price-jobs"],
  ["parcel-delivery", "preparing-items-for-a-courier"],
  ["parcel-delivery", "how-to-post-a-job-on-cargoone"],
  ["parcel-delivery", "next-day-courier-and-delivery-cut-off-times"],
  ["document-courier", "next-day-courier-and-delivery-cut-off-times"],
  ["business-and-retail-deliveries", "next-day-courier-and-delivery-cut-off-times"],
  ["vehicle-recovery", "recovery-truck-vs-car-transporter"],
  ["non-runner-car-transport", "recovery-truck-vs-car-transporter"],
  ["car-transport", "recovery-truck-vs-car-transporter"],
].forEach(([service, guide]) => {
  const list = SERVICE_GUIDES[service] || [];
  if (!list.includes(guide)) SERVICE_GUIDES[service] = [...list, guide];
});
// Link the 2027 guides batch 2 from their service pages (additive, 31 Dec 2026).
[
  ["boat-transport", "boat-transport-by-road-uk-2027-guide"],
  ["quad-bike-and-jet-ski-transport", "boat-transport-by-road-uk-2027-guide"],
  ["horsebox-and-trailer-transport", "horsebox-and-trailer-transport-2027-guide"],
  ["refrigerated-transport", "refrigerated-transport-uk-2027-guide"],
  ["motorhome-and-campervan-transport", "motorhome-and-campervan-transport-2027-guide"],
  ["long-distance-removals", "long-distance-delivery-uk-2027-guide"],
  ["large-item-courier", "long-distance-delivery-uk-2027-guide"],
  ["pallet-delivery", "long-distance-delivery-uk-2027-guide"],
].forEach(([service, guide]) => {
  const list = SERVICE_GUIDES[service] || [];
  if (!list.includes(guide)) SERVICE_GUIDES[service] = [...list, guide];
});

export const serviceGuideLinks = (slug) => (SERVICE_GUIDES[slug] || []).map((g) => GUIDE_BY_SLUG[g]).filter(Boolean).map((g) => [g.h1, `/guides/${g.slug}`]);

export function relatedGuides(g, n = 4) {
  const svc = new Set(g.links.map(([, to]) => to).filter((to) => to.startsWith("/services/")));
  const others = GUIDES.filter((o) => o.slug !== g.slug);
  const shared = others.filter((o) => o.links.some(([, to]) => svc.has(to)));
  return [...shared, ...others.filter((o) => !shared.includes(o))].slice(0, n);
}

export const GUIDES_INDEX_SEO = {
  path: "/guides",
  title: "Moving and Delivery Guides | CargoOne",
  h1: "Moving and delivery guides",
  intro: "Practical guides to help you plan moves, deliveries and vehicle recovery, from what affects the cost to how to prepare on the day.",
  description: "Practical guides on moving home, furniture delivery, car transport, breakdowns and preparing items for a courier, plus how CargoOne booking types work.",
};

export const GUIDES_INDEX_FAQS = [
  { q: "Do these guides include prices?", a: "No. Every job is different, so the guides explain what affects the cost. Enter your job details to see a price for your exact job." },
  { q: "Which booking types can I use?", a: "ASAP Transport, ASAP Recovery, Bid Jobs and Fixed Price Jobs. The Bid Jobs vs Fixed Price Jobs guide explains which to choose." },
  { q: "I've broken down. What should I do first?", a: "Get to a safe place and switch on your hazard lights. If anyone is in danger, call 999. Then you can book ASAP Recovery 24/7." },
];

export function guideSeo(g) {
  return { path: `/guides/${g.slug}`, title: g.title, h1: g.h1, intro: g.intro, description: g.description };
}

export function guideJsonLd(g, image) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      description: g.description,
      image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
      author: { "@type": "Organization", name: "CargoOne", url: SITE_URL },
      publisher: { "@type": "Organization", name: "CargoOne", url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/guides/${g.slug}`,
    },
    faqJsonLd(g.faqs),
    breadcrumbJsonLd([["Home", "/"], ["Guides", "/guides"], [g.h1, `/guides/${g.slug}`]]),
  ];
}

export function guidesIndexJsonLd() {
  return [faqJsonLd(GUIDES_INDEX_FAQS), breadcrumbJsonLd([["Home", "/"], ["Guides", "/guides"]])];
}

// ---------- SEO Phase 4 helpers ----------
// Nearby towns that already have their own hub are linked to it (no cannibalisation).
const HUB_SLUG_BY_NAME = Object.fromEntries([...LOCAL_CITIES, ...LOCAL_PLACES].map((p) => [p.name, p.slug]));

export function placeNearbyTowns(c) {
  return c.nearbyTowns.towns.map((name) => ({ name, slug: HUB_SLUG_BY_NAME[name] }));
}

// ---------- SEO: ASAP live dispatch hub (/asap, /asap/live-tracking, /asap/recovery, /asap/recovery/{city}) ----------
// Facts only from the existing ASAP pages and the app. No prices, times, counts, ratings or brand comparisons.
const ASAP_PAY = "Pay CargoOne's booking fee by card. The driver's price is paid to the driver on delivery.";
const ASAP_CANCEL = "While your job is still waiting for a driver, you can cancel it in the app and your booking fee is refunded in full. Once the vehicle or items have been collected, the job can't be cancelled in the app, so contact support.";
const ASAP_MOTORWAY = "If the vehicle is on a live motorway, it should first be moved by the official services. Once it is somewhere safe, such as a recovery yard, you can book ASAP Recovery from there.";
const ASAP_SAFETY = ["Get yourself and any passengers to a safe place, away from moving traffic", "Switch on your hazard lights", "If anyone is in danger, call 999", "On a live motorway, the official services move the vehicle first; book recovery once it is in a safe place"];
const ASAP_APP_LINKS = [["Download on the App Store", "https://apps.apple.com/app/cargoone-courier-delivery/id6822449616"]];
const ASAP_IMG = { van: "/images/van-road-hero.webp", recovery: "/images/recovery-truck-hero.webp", boxes: "/images/how-it-works-hero-boxes.webp" };
const ASAP_CRUMB = ["ASAP", "/asap"];
const ASAP_RECOVERY_CRUMB = ["ASAP Recovery", "/asap/recovery"];

const ASAP_HUB = {
  path: "/asap", kind: "Service", eyebrow: "ASAP · LIVE DISPATCH", image: ASAP_IMG.van,
  title: "On-Demand Courier & Recovery, Booked Live 24/7 | CargoOne",
  h1: "On-demand courier and recovery, booked live 24/7",
  description: "How CargoOne's ASAP live dispatch works: book a courier or vehicle recovery 24/7, see a price and track a nearby driver live on the map.",
  intro: "ASAP is CargoOne's on-demand, app-based way to book. Instead of posting a job and waiting for offers, you get a price, pay the booking fee and your job is sent straight to available drivers near the pickup. You can book 24/7, 365 days a year, with drivers available around the clock.",
  crumbs: [["Home", "/"], ["ASAP"]],
  sections: [
    { h: "What ASAP means on CargoOne", p: ["ASAP stands for \"as soon as possible\". It is live dispatch: the job is offered to drivers who are online and available at that moment, rather than booked for a later date. There are two ASAP booking types.", "ASAP Transport is for moving things now, from a single parcel or a marketplace collection to a van load. ASAP Recovery is for vehicles that need moving now, such as breakdowns, non-runners and accident-damaged vehicles. Both work in the same live way, and neither comes with a guaranteed arrival or response time, because it depends on which drivers are available near you when you book."] },
    { h: "How live dispatch works, step by step", p: ["Every ASAP booking follows the same flow, whether you're moving a sofa or recovering a car."], list: [
      "Enter the details: pickup, drop-off and what's being moved. For recovery, add where the vehicle is, where it's going, whether it runs, whether you have the keys and whether the wheels turn.",
      "Choose a vehicle and see a price straight away.",
      `Pay the booking fee: ${ASAP_PAY}`,
      "Nearby drivers are alerted: available drivers near the pickup with a suitable vehicle are alerted first, and the search widens if needed.",
      "A driver is assigned: the first suitable driver to accept is assigned to your job.",
      "Track it live: follow the driver on the map from acceptance, through collection, to drop-off.",
      "Get photo proof: the driver uploads photo proof when the job is done and you get a notification.",
    ] },
    { h: "What you see in the app", p: ["The app keeps you informed at each stage, so you're not left wondering whether anyone is coming."], list: [
      "A price as soon as you've entered the job and chosen a vehicle",
      "A clear waiting state while nearby drivers are being alerted",
      "The moment a driver accepts, and who is coming",
      "A live map showing the driver from acceptance, through collection, to drop-off",
      "Photo proof when the job is done, with a notification to let you know",
    ] },
    { h: "ASAP Transport vs ASAP Recovery", p: ["ASAP Transport covers goods and items: same-day deliveries, urgent collections, last-minute marketplace pickups and business jobs that can't wait until tomorrow. You choose a vehicle that suits the load.", "ASAP Recovery covers vehicles. You tell us about the vehicle and its condition, choose a suitable recovery vehicle and the job goes to recovery drivers near you. Recovery drivers use vehicles such as tow trucks, flatbeds and low-loaders, depending on the vehicle being moved."] },
    { h: "Safety first", p: ["If you've broken down, your safety comes before booking anything."], list: ASAP_SAFETY },
    { h: "Cancelling while you wait", p: [ASAP_CANCEL] },
  ],
  table: {
    h: "ASAP vs Bid Jobs vs Fixed Price Jobs",
    head: ["", "ASAP Transport / ASAP Recovery", "Bid Jobs", "Fixed Price Jobs"],
    rows: [
      ["When", "Now, 24/7", "A date you choose", "A date you choose"],
      ["Price", "Price shown when you book", "Drivers send you their offers", "You set the price, with a suggested price as a guide"],
      ["How a driver is found", "Nearby available drivers are alerted; the first suitable driver to accept is assigned", "You compare offers and accept the one you want", "The first suitable driver to accept takes the job"],
      ["Best for", "Urgent jobs, breakdowns and non-runners", "Planned moves where you want to compare offers", "Routine jobs where you know the going rate"],
      ["Payment", ASAP_PAY, ASAP_PAY, ASAP_PAY],
    ],
  },
  faqs: [
    { q: "Can I get a man and van right now?", a: "Yes. Book ASAP Transport, enter your pickup, drop-off and what you're moving, and choose a van that suits the load. You see a price, and once you've paid the booking fee the job goes straight to available drivers nearby. Arrival times aren't guaranteed, as they depend on which drivers are available at that moment." },
    { q: "Is there an app to book a courier on demand in the UK?", a: "Yes. The CargoOne app lets you book ASAP Transport and ASAP Recovery 24/7 across the UK. You get a price, your job is sent to nearby drivers, and you can track the driver live on the map." },
    { q: "How do I track my courier live?", a: "Once a driver accepts your ASAP job, you can follow them on the map in the app, from acceptance, through collection, to drop-off. When the job is done, the driver uploads photo proof and you get a notification." },
    { q: "Can I book vehicle recovery at night?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year, including nights, weekends and bank holidays. The job is offered to recovery drivers who are online when you book." },
    { q: "How is a driver chosen for an ASAP job?", a: "Available drivers near the pickup with a suitable vehicle are alerted first. If needed, the search widens to drivers further away. The first suitable driver to accept is assigned to your job." },
    { q: "How do I pay for an ASAP booking?", a: ASAP_PAY },
    { q: "Can I cancel an ASAP booking?", a: ASAP_CANCEL },
    { q: "Is there a guaranteed arrival time?", a: "No. ASAP jobs go to drivers who are available near you when you book, so there's no guaranteed arrival or response time. You can follow the driver live on the map once they accept." },
    { q: "When should I use a Bid Job or Fixed Price Job instead?", a: "If the job can wait for a set date, a Bid Job lets you compare offers from drivers, and a Fixed Price Job lets you set the price up front. ASAP is for when you need it done now." },
    { q: "My car has broken down on the motorway. Can I book recovery?", a: ASAP_MOTORWAY },
  ],
  links: [
    ["How ASAP Transport works", "/how-it-works/asap-transport"], ["How ASAP Recovery works", "/how-it-works/asap-recovery"],
    ["How live tracking works", "/asap/live-tracking"], ["24/7 ASAP vehicle recovery", "/asap/recovery"],
    ["Same Day Courier", "/services/same-day-courier"], ["Vehicle Recovery", "/services/vehicle-recovery"],
    ["Non-Runner Car Transport", "/services/non-runner-car-transport"], ["What to do if your car breaks down", "/guides/what-to-do-if-your-car-breaks-down"],
    ["Bid Jobs", "/how-it-works/bid-jobs"], ["Fixed Price Jobs", "/how-it-works/fixed-price-jobs"],
  ],
  appLinks: true,
};

const ASAP_TRACKING = {
  path: "/asap/live-tracking", kind: "Article", eyebrow: "ASAP · LIVE TRACKING", image: ASAP_IMG.boxes,
  title: "Live Courier & Recovery Tracking Explained | CargoOne",
  h1: "How live courier and recovery tracking works",
  description: "What you see when you track an ASAP Transport or ASAP Recovery job live: driver accepted, on the way, collected, delivered and photo proof.",
  intro: "When you book ASAP Transport or ASAP Recovery, you don't have to wonder where your driver is. From the moment a driver accepts your job, you can follow them on the map in the CargoOne app, through collection and on to drop-off, with photo proof when the job is done.",
  crumbs: [["Home", "/"], ASAP_CRUMB, ["Live tracking"]],
  sections: [
    { h: "Before a driver accepts", p: ["After you've paid the booking fee, your job is sent to available drivers near the pickup with a suitable vehicle. The search widens if needed. While you're waiting for a driver, the app shows that drivers are being alerted.", "If your plans change while you're still waiting for a driver, you can cancel in the app and your booking fee is refunded in full."] },
    { h: "Driver accepted", p: ["The first suitable driver to accept is assigned to your job, and you can see who's coming. From this point the driver appears on the live map."] },
    { h: "On the way to the pickup", p: ["You can watch the driver head towards the pickup on the map. If you're waiting with a broken-down vehicle, make sure you're somewhere safe while you wait. For recovery jobs, the details you added about the vehicle, the keys and access help the driver when they arrive."] },
    { h: "Collected and on to the drop-off", p: ["Once your items or vehicle have been collected, the map follows the driver to the drop-off. After collection, the job can't be cancelled in the app, so contact support if something changes."] },
    { h: "Delivered, with photo proof", p: ["When the job is done, the driver uploads photo proof and you get a notification. The photos give you a record of how and where your items or vehicle were left."] },
    { h: "The stages at a glance", p: ["Every ASAP job moves through the same stages, so you always know where things stand."], list: ["Waiting for a driver: nearby drivers are being alerted", "Accepted: a driver has taken the job and appears on the map", "On the way: the driver is heading to the pickup", "Collected: your items or vehicle are on board", "Delivered: photo proof is uploaded and you're notified"] },
  ],
  faqs: [
    { q: "When does live tracking start?", a: "Live tracking starts when a driver accepts your ASAP job. You can then follow them on the map from acceptance, through collection, to drop-off." },
    { q: "Can I track a recovery truck live?", a: "Yes. ASAP Recovery jobs are tracked in the same way as ASAP Transport, so you can follow the recovery driver on the map from acceptance to drop-off." },
    { q: "Will I know when my delivery is complete?", a: "Yes. When the job is done, the driver uploads photo proof and you get a notification." },
    { q: "Do I need the app to track my driver?", a: "Live tracking is shown on the map in the CargoOne app once a driver accepts your job." },
    { q: "What if no driver has accepted yet?", a: "While your job is still waiting for a driver, you can cancel it in the app and your booking fee is refunded in full." },
  ],
  links: [
    ["ASAP live dispatch explained", "/asap"], ["24/7 ASAP vehicle recovery", "/asap/recovery"],
    ["How ASAP Transport works", "/how-it-works/asap-transport"], ["How ASAP Recovery works", "/how-it-works/asap-recovery"],
    ["Same Day Courier", "/services/same-day-courier"], ["Vehicle Recovery", "/services/vehicle-recovery"],
  ],
  appLinks: true,
};

const ASAP_RECOVERY = {
  path: "/asap/recovery", kind: "Service", serviceType: "Vehicle recovery", eyebrow: "ASAP RECOVERY · 24/7", image: ASAP_IMG.recovery,
  title: "24/7 ASAP Vehicle Recovery: How It Works | CargoOne",
  h1: "24/7 ASAP vehicle recovery: how it works",
  description: "An in-depth look at ASAP Recovery: what to do first after a breakdown, what details to give, the recovery vehicles used and how live tracking works.",
  intro: "A breakdown rarely happens at a convenient time. ASAP Recovery lets you book vehicle recovery live, 24/7, 365 days a year, from the CargoOne app or website. This page goes through the whole process in detail: staying safe, what to tell the driver, which recovery vehicles are used and what happens once your job is sent out.",
  crumbs: [["Home", "/"], ASAP_CRUMB, ["ASAP Recovery"]],
  sections: [
    { h: "When to use ASAP Recovery", p: ["ASAP Recovery is for any vehicle that needs moving now and can't, or shouldn't, be driven. That includes:"], list: ["Breakdowns at home, at work, in a car park or by the roadside", "Non-runners that need taking to a garage, a home or a yard", "Accident-damaged vehicles that can't be driven safely", "Cars, vans, motorbikes and heavier vehicles"] },
    { h: "Stay safe before you book", p: ["Booking a recovery comes second to keeping everyone safe. Before you open the app:"], list: ASAP_SAFETY },
    { h: "The motorway rule", p: [ASAP_MOTORWAY, "This applies to any live motorway, at any time of day. Booking from a safe place keeps you, the recovery driver and other road users out of danger."] },
    { h: "What to tell the driver", p: ["The more accurate your details, the easier it is for a suitable driver to accept and to recover the vehicle first time. When you book, you add:"], list: ["The exact location of the vehicle, such as the street, car park level or a nearby landmark", "Where the vehicle is going", "Whether the vehicle runs", "Whether you have the keys", "Whether the wheels turn, or if any are locked or damaged", "How to access the vehicle, especially if you can't stay with it"] },
    { h: "Recovery vehicles drivers use", p: ["You choose a suitable recovery vehicle when you book. In general terms, recovery drivers use:"], list: ["Tow trucks, which lift one end of the vehicle and tow it on its other wheels", "Flatbeds, including tilt-and-slide beds, which carry the whole vehicle on a bed that tilts down to load it", "Low-loaders, with a low deck for low, long or heavy vehicles"] },
    { h: "What happens after you book", p: [`You see a price once you've chosen a recovery vehicle. ${ASAP_PAY}`, "Recovery drivers near the vehicle with a suitable vehicle are alerted first, and the search widens if needed. The first suitable driver to accept is assigned, and there is no guaranteed arrival or response time."] },
    { h: "Live tracking and photo proof", p: ["Once a driver accepts, you can follow the recovery on the map from acceptance, through collection, to drop-off. When the vehicle is dropped off, the driver uploads photo proof and you get a notification."] },
    { h: "Cancelling", p: [ASAP_CANCEL] },
  ],
  faqs: [
    { q: "Can I get my car recovered right now?", a: "You can book ASAP Recovery 24/7. Your job is sent straight to recovery drivers who are online near the vehicle, and the first suitable driver to accept is assigned. There's no guaranteed arrival time." },
    { q: "My car won't start. Is that a recovery job?", a: "Yes. Non-runners are one of the most common ASAP Recovery jobs. Say that the vehicle doesn't run, whether you have the keys and whether the wheels turn, so a suitable recovery vehicle is used." },
    { q: "Can you recover an accident-damaged car?", a: "Yes, as long as it is somewhere safe. If the vehicle is on a live motorway, the official services move it first, and you can then book recovery from a safe place." },
    { q: "Do I need to stay with the vehicle?", a: "Stay with it if it's safe to do so. If you have to leave, give the precise location, explain how the driver can get to the vehicle and say where the keys will be." },
    { q: "Can I book a recovery at night or at the weekend?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year, and the job is offered to recovery drivers online near the vehicle when you book." },
    { q: "How do I pay for ASAP Recovery?", a: ASAP_PAY },
  ],
  links: [
    ["How ASAP Recovery works", "/how-it-works/asap-recovery"], ["ASAP live dispatch explained", "/asap"], ["How live tracking works", "/asap/live-tracking"],
    ["Vehicle Recovery", "/services/vehicle-recovery"], ["Non-Runner Car Transport", "/services/non-runner-car-transport"],
    ["What to do if your car breaks down", "/guides/what-to-do-if-your-car-breaks-down"], ["How to transport a non-running car", "/guides/how-to-transport-a-non-running-car"],
    ["Broken down without breakdown cover?", "/asap/recovery/no-breakdown-cover"], ["Recovery to a garage of your choice", "/asap/recovery/long-distance"],
  ],
  appLinks: true,
};

// City-specific copy: unique intro, road notes and FAQs per city. Areas come from the existing city data.
const ASAP_RECOVERY_CITY_DATA = [
  {
    slug: "london",
    intro: "Breaking down in London can mean anything from a car that won't start on a residential street in Clapham to a van stuck on the North Circular at rush hour. With ASAP Recovery you can book live from your phone, day or night, and follow the recovery driver across the city on the map.",
    roads: [
      ["M25", "The orbital motorway around London. If you stop on the M25, the official services move the vehicle first; book recovery once it is somewhere safe."],
      ["A406 North Circular", "A busy dual carriageway through north London. If you break down here, get to a safe place away from traffic before booking."],
      ["A13", "The main road east towards Barking and Dagenham. Give the exact junction or nearby landmark so the driver can find you."],
      ["A40 Westway", "The elevated route into west London. If the vehicle can't be moved to a safe spot, put your safety first and call 999 if anyone is in danger."],
    ],
    faqs: [
      { q: "Can I book ASAP Recovery from a London car park?", a: "Yes. Add the car park name, the level and where the vehicle is parked, plus any height limits at the entrance, so the driver can plan the right recovery vehicle." },
      { q: "I've broken down on the M25. What should I do?", a: "The M25 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there and track the driver live." },
      { q: "Can I track the recovery truck through London traffic?", a: "Yes. Once a driver accepts, you can follow them on the map from acceptance, through collection, to drop-off anywhere in London." },
    ],
  },
  {
    slug: "birmingham",
    intro: "Birmingham sits at the centre of the motorway network, so breakdowns here range from cars that won't start in Moseley or Harborne to vehicles that have been moved off the M6 near Spaghetti Junction. ASAP Recovery lets you book live, 24/7, and see the recovery driver on the map as they come to you.",
    roads: [
      ["M6 at Spaghetti Junction", "One of the busiest motorway junctions in the country. If you stop on the M6, the official services move the vehicle first; then book recovery from a safe place."],
      ["M5", "The motorway running south-west from Birmingham. The same motorway rule applies: wait for the official services if you're on the live carriageway."],
      ["M42", "Running east and south of the city past the airport and the NEC. Book once the vehicle has been moved somewhere safe."],
      ["A38(M) Aston Expressway", "A short motorway into the city centre. Motorway rules apply here too, so the official services move a stopped vehicle first."],
    ],
    faqs: [
      { q: "Can I book recovery after breaking down near Spaghetti Junction?", a: "If the vehicle is on the live motorway, the official services move it first. Once it is somewhere safe, book ASAP Recovery and follow the driver live on the map." },
      { q: "My car won't start at home in Birmingham. Can you help?", a: "Yes. Book ASAP Recovery, say the car doesn't run, whether you have the keys and whether the wheels turn, and add where it's going, such as your garage." },
      { q: "Can I book recovery in Birmingham on a Sunday night?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year, and the job is offered to recovery drivers online near the vehicle when you book." },
    ],
  },
  {
    slug: "manchester",
    intro: "Manchester is ringed by the M60, with the M62, M56 and M602 feeding traffic in from every direction. Whether your car has given up in Didsbury, Chorlton or the Trafford Park area, ASAP Recovery lets you book live and track your recovery driver across Greater Manchester.",
    roads: [
      ["M60", "The ring motorway around Manchester. If you stop on it, the official services move the vehicle first; then you can book recovery from a safe place."],
      ["M62", "The trans-Pennine motorway to the north of the city. The motorway rule applies on the live carriageway."],
      ["M56", "Running south to the airport and towards Cheshire. Book recovery once the vehicle has been moved somewhere safe."],
      ["M602", "The short motorway link into Salford. Motorway rules apply, so wait for the official services if you've stopped on it."],
    ],
    faqs: [
      { q: "I've broken down on the M60. Can I book ASAP Recovery?", a: "Not while the vehicle is on the live motorway. The official services move it first, and once it is somewhere safe you can book ASAP Recovery from there." },
      { q: "Can I get a non-runner collected from a Manchester street?", a: "Yes. Add the exact street, whether the car runs, has keys and has wheels that turn, and how to access it if you can't stay with it." },
      { q: "Will I see when the recovery driver is close?", a: "Yes. Once a driver accepts, you can follow them on the map as they head to the vehicle in Manchester." },
    ],
  },
  {
    slug: "leeds",
    intro: "Leeds is where the M1, M62 and M621 meet, and the A64 runs out towards York. Breakdowns here can happen anywhere from Headingley's terraced streets to the industrial estates at Cross Green and Stourton. ASAP Recovery lets you book live and follow the recovery on the map.",
    roads: [
      ["M1", "Running south from Leeds. If you stop on the M1, the official services move the vehicle first; book recovery from a safe place."],
      ["M62", "The east-west motorway south of the city. The same motorway rule applies on the live carriageway."],
      ["M621", "The motorway link into the city centre. Wait for the official services if you've stopped on it."],
      ["A64", "The main road east from Leeds. If you break down on it, get to a safe place away from traffic first."],
    ],
    faqs: [
      { q: "Can I book recovery from an industrial estate in Leeds?", a: "Yes. Add the estate, the unit or a landmark, and how the driver can reach the vehicle, especially outside working hours." },
      { q: "My car broke down on the M621. What happens next?", a: "The M621 is a motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery and track the driver live." },
      { q: "Can I book ASAP Recovery in Leeds late at night?", a: "Yes. ASAP Recovery runs 24/7, 365 days a year, and late-night jobs in Leeds are offered to recovery drivers who are online when you book." },
    ],
  },
  {
    slug: "glasgow",
    intro: "Glasgow's motorways, the M8, M74, M77 and M80, carry traffic right through and around the city. If your car won't go in the West End, Shawlands or Dennistoun, or has been moved off a motorway to a safe place, ASAP Recovery lets you book live and track the driver on the map.",
    roads: [
      ["M8", "The motorway through the heart of Glasgow. If you stop on it, the official services move the vehicle first; then book recovery from a safe place."],
      ["M74", "Running south-east from the city. The motorway rule applies on the live carriageway."],
      ["M77", "Heading south-west towards Ayrshire. Book recovery once the vehicle is somewhere safe."],
      ["M80", "Running north-east towards Stirling. Wait for the official services if you've stopped on it."],
    ],
    faqs: [
      { q: "I've broken down on the M8 in Glasgow. Can I book recovery?", a: "The M8 is a live motorway, so the official services move the vehicle first. Once it is in a safe place, you can book ASAP Recovery from there." },
      { q: "Can you collect a car from a tenement street in Glasgow?", a: "Yes. Add the exact address, where the car is parked and any access details, plus whether it runs, has keys and has wheels that turn." },
      { q: "Can I track my recovery driver in Glasgow?", a: "Yes. Once a driver accepts, you can follow them on the map from acceptance, through collection, to drop-off." },
    ],
  },
  {
    slug: "liverpool",
    intro: "Liverpool is served by the M62, M57 and M58, with the Mersey tunnels linking the city to the Wirral. Whether your car won't start in Allerton or Wavertree or has broken down near the docks at Seaforth, ASAP Recovery lets you book live and follow the recovery on the map.",
    roads: [
      ["M62", "The main motorway east out of Liverpool. If you stop on it, the official services move the vehicle first; book recovery from a safe place."],
      ["M57", "Running along the east side of the city. The motorway rule applies on the live carriageway."],
      ["M58", "Heading north-east towards Wigan. Book recovery once the vehicle is somewhere safe."],
      ["The Mersey tunnels", "The road links under the river to the Wirral. If you have a problem here, follow the instructions you're given and book recovery once the vehicle is somewhere safe."],
    ],
    faqs: [
      { q: "Can I book recovery to take my car from Liverpool to a garage on the Wirral?", a: "Yes. Add the pickup and the garage as the drop-off, and you'll see a price for the recovery vehicle you choose." },
      { q: "I broke down on the M62 near Liverpool. What do I do?", a: "The M62 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Can I book ASAP Recovery in Liverpool on a bank holiday?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year." },
    ],
  },
  {
    slug: "newcastle",
    intro: "Around Newcastle, the A1 Western Bypass, A19, A69 and the Tyne Tunnel carry most of the traffic. If your car has broken down in Jesmond, Gosforth or Heaton, or at the Team Valley, ASAP Recovery lets you book live, 24/7, and track the recovery driver on the map.",
    roads: [
      ["A1 Western Bypass", "The main route around the west of the city. If you break down on it, get to a safe place away from traffic before booking."],
      ["A19", "Running north to south on the east side of Tyneside. Give the nearest junction or landmark so the driver can find the vehicle."],
      ["A69", "Heading west towards Carlisle. Stay safe, switch on your hazard lights and call 999 if anyone is in danger."],
      ["The Tyne Tunnel", "The A19 crossing under the river. If you have a problem here, follow the instructions you're given and book recovery once the vehicle is somewhere safe."],
    ],
    faqs: [
      { q: "Can I book recovery from the Team Valley in Gateshead?", a: "Yes. Add the exact location, such as the unit or a nearby landmark, and how the driver can reach the vehicle." },
      { q: "My car won't start in Newcastle. Can a recovery driver take it to my garage?", a: "Yes. Say the car doesn't run, whether you have the keys and whether the wheels turn, and add your garage as the drop-off." },
      { q: "Can I follow the recovery truck live in Newcastle?", a: "Yes. Once a driver accepts, you can follow them on the map from acceptance, through collection, to drop-off." },
    ],
  },
  {
    slug: "sheffield",
    intro: "Sheffield's hills and the M1 at Tinsley Viaduct both have their share of breakdowns, from cars that won't start on steep streets in Crookes or Walkley to vehicles that have stopped on the Parkway. ASAP Recovery lets you book live and follow the recovery driver on the map.",
    roads: [
      ["M1 at Tinsley Viaduct", "The motorway past the east of the city. If you stop on the M1, the official services move the vehicle first; then book recovery from a safe place."],
      ["Sheffield Parkway", "The main route between the M1 and the city centre. If you break down here, get to a safe place away from traffic first."],
      ["A61", "Running north and south through the city. Give the nearest junction or landmark when you book."],
      ["A57 Snake Pass", "The route west over the Peak District. Add the exact spot, as there may be few landmarks nearby."],
    ],
    faqs: [
      { q: "Can you recover a car from a steep street in Sheffield?", a: "Yes. Tell us the exact address, whether the car runs and whether the wheels turn, so a suitable recovery vehicle is used." },
      { q: "I broke down on the Snake Pass. Can I book ASAP Recovery?", a: "Yes, once you're safe. Switch on your hazard lights, call 999 if anyone is in danger, and add the exact location, as there may be few landmarks nearby." },
      { q: "Can I book recovery in Sheffield at night?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year." },
    ],
  },
  {
    slug: "bristol",
    intro: "Bristol sits beside the M4 and M5, with the M32 bringing traffic into the centre and the A4 Portway running out to Avonmouth. Whether your car won't start in Clifton or Bedminster, or has been moved off the M5 to a safe place, ASAP Recovery lets you book live and track the recovery driver.",
    roads: [
      ["M5 at the Avonmouth Bridge", "A busy motorway crossing west of the city. If you stop on it, the official services move the vehicle first; then book recovery from a safe place."],
      ["M4/M5 Almondsbury interchange", "Where the two motorways meet north of Bristol. The motorway rule applies on the live carriageway."],
      ["M32", "The motorway into the city centre. Wait for the official services if you've stopped on it."],
      ["A4 Portway", "Running alongside the river to Avonmouth. If you break down here, get to a safe place away from traffic before booking."],
    ],
    faqs: [
      { q: "I've broken down on the M32 in Bristol. Can I book recovery?", a: "The M32 is a motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery and track the driver live." },
      { q: "Can I get a car recovered from Clifton's narrow streets?", a: "Yes. Add the exact address, where the car is parked and any access details, so the driver can plan how to reach it." },
      { q: "Can I book ASAP Recovery in Bristol at the weekend?", a: "Yes. Weekends are no different: ASAP Recovery can be booked 24/7, every day of the year." },
    ],
  },
  {
    slug: "nottingham",
    intro: "Nottingham is served by the M1 between junctions 24 and 27, with the A52, A610 and the A6514 Ring Road carrying traffic around the city. If your car has broken down in West Bridgford, Beeston or Sherwood, ASAP Recovery lets you book live, 24/7, and track the recovery driver.",
    roads: [
      ["M1 junctions 24 to 27", "The motorway west of the city. If you stop on the M1, the official services move the vehicle first; then book recovery from a safe place."],
      ["A52", "Running east and west through Nottingham. If you break down here, get to a safe place away from traffic first."],
      ["A610", "Heading north-west towards the M1. Give the nearest junction or landmark when you book."],
      ["The A6514 Ring Road", "The ring road around the city. Stay safe, switch on your hazard lights and call 999 if anyone is in danger."],
    ],
    faqs: [
      { q: "Can I book recovery from the Nottingham Ring Road?", a: "Yes, once you're safe. Get away from moving traffic, switch on your hazard lights, then add the nearest junction or landmark when you book." },
      { q: "My car broke down on the M1 near Nottingham. What now?", a: "The M1 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Will I get photo proof when my car is dropped off?", a: "Yes. When the vehicle is dropped off, the driver uploads photo proof and you get a notification." },
    ],
  },
  {
    slug: "stoke-on-trent",
    intro: "Stoke-on-Trent is linked by the A500 to junctions 15 and 16 of the M6, with the A50 and A53 heading out east and north. Whether your car won't start in Trentham or Hartshill or has broken down near the Etruria Valley, ASAP Recovery lets you book live and follow the recovery on the map.",
    roads: [
      ["A500", "The main road through the Potteries. If you break down on it, get to a safe place away from traffic before booking."],
      ["M6 junctions 15 and 16", "The motorway either side of the city. If you stop on the M6, the official services move the vehicle first; then book recovery from a safe place."],
      ["A50", "Heading east towards Derby. Give the nearest junction or landmark so the driver can find the vehicle."],
      ["A53", "Running north-east towards Leek. Add the exact spot, especially on the quieter stretches."],
    ],
    faqs: [
      { q: "Can I book recovery after breaking down on the A500?", a: "Yes, once you're safe. Get away from moving traffic, switch on your hazard lights and call 999 if anyone is in danger, then book ASAP Recovery." },
      { q: "Can a recovery driver take my car from Stoke to a garage in Newcastle-under-Lyme?", a: "Yes. Add the garage as the drop-off and you'll see a price for the recovery vehicle you choose." },
      { q: "Can I book ASAP Recovery in Stoke-on-Trent at night?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year." },
    ],
  },
  {
    slug: "preston",
    intro: "Preston sits on the M6, with the M55 heading to Blackpool, the M61 to Manchester and the A59 running east and west. If your car won't start in Fulwood or Penwortham, or has broken down near Preston Docks, ASAP Recovery lets you book live and track the recovery driver on the map.",
    roads: [
      ["M6", "The main north-south motorway past Preston. If you stop on it, the official services move the vehicle first; then book recovery from a safe place."],
      ["M55", "The motorway west towards Blackpool. The motorway rule applies on the live carriageway."],
      ["M61", "Heading south towards Bolton and Manchester. Book recovery once the vehicle is somewhere safe."],
      ["A59", "Running through the city towards Liverpool and Skipton. If you break down here, get to a safe place away from traffic first."],
    ],
    faqs: [
      { q: "I've broken down on the M55 near Preston. Can I book recovery?", a: "The M55 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Can you collect a non-runner from Preston Docks?", a: "Yes. Add the exact location and access details, plus whether the vehicle runs, has keys and has wheels that turn." },
      { q: "Can I follow my recovery driver live in Preston?", a: "Yes. Once a driver accepts, you can follow them on the map from acceptance, through collection, to drop-off." },
    ],
  },
  {
    slug: "leicester",
    intro: "Main roads around Leicester include the M1 junctions 21 and 21a, the M69, the A6 and the A46. If your car won't start in Clarendon Park or Oadby, or has broken down near Beaumont Leys, ASAP Recovery lets you book live, 24/7, and track the recovery driver.",
    roads: [
      ["M1 junctions 21 and 21a", "If you stop on the M1, the official services move the vehicle first; then book recovery from a safe place."],
      ["M69", "If you stop on the M69, the official services move the vehicle first; then book recovery from a safe place."],
      ["A6", "If you break down here, get to a safe place away from traffic first."],
      ["A46", "Give the nearest junction or landmark when you book."],
    ],
    faqs: [
      { q: "I've broken down on the M69 near Leicester. Can I book recovery?", a: "The M69 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Can you collect a non-runner from Beaumont Leys?", a: "Yes. Add the exact location and access details, plus whether the vehicle runs, has keys and has wheels that turn." },
      { q: "Can I book ASAP Recovery in Leicester at night?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year." },
    ],
  },
  {
    slug: "coventry",
    intro: "Main roads around Coventry include the A45, the A46, the M6 and the M69. If your car won't start in Earlsdon or Tile Hill, or has broken down near Ansty Park, ASAP Recovery lets you book live, 24/7, and track the recovery driver.",
    roads: [
      ["M6", "If you stop on the M6, the official services move the vehicle first; then book recovery from a safe place."],
      ["M69", "If you stop on the M69, the official services move the vehicle first; then book recovery from a safe place."],
      ["A45", "If you break down here, get to a safe place away from traffic first."],
      ["A46", "Give the nearest junction or landmark when you book."],
    ],
    faqs: [
      { q: "I've broken down on the M6 near Coventry. Can I book recovery?", a: "The M6 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Can you collect a non-runner from Ansty Park?", a: "Yes. Add the exact location and access details, plus whether the vehicle runs, has keys and has wheels that turn." },
      { q: "Can I follow my recovery driver live in Coventry?", a: "Yes. Once a driver accepts, you can follow them on the map from acceptance, through collection, to drop-off." },
    ],
  },
  {
    slug: "derby",
    intro: "Main roads around Derby include the A38, the A52, the A50 and the M1 junctions 24 and 25. If your car won't start in Allestree or Littleover, or has broken down near Sinfin, ASAP Recovery lets you book live, 24/7, and track the recovery driver.",
    roads: [
      ["M1 junctions 24 and 25", "If you stop on the M1, the official services move the vehicle first; then book recovery from a safe place."],
      ["A38", "If you break down here, get to a safe place away from traffic first."],
      ["A52", "Give the nearest junction or landmark when you book."],
      ["A50", "If you break down here, get to a safe place away from traffic first."],
    ],
    faqs: [
      { q: "I've broken down on the M1 near Derby. Can I book recovery?", a: "The M1 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Can you collect a non-runner from Sinfin?", a: "Yes. Add the exact location and access details, plus whether the vehicle runs, has keys and has wheels that turn." },
      { q: "Can I book recovery in Derby on a Sunday night?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year, and the job is offered to recovery drivers online near the vehicle when you book." },
    ],
  },
  {
    slug: "cardiff",
    intro: "Main roads around Cardiff include the M4, the A48(M), the A470 and the A4232. If your car won't start in Canton or Roath, or has broken down near Wentloog, ASAP Recovery lets you book live, 24/7, and track the recovery driver.",
    roads: [
      ["M4", "If you stop on the M4, the official services move the vehicle first; then book recovery from a safe place."],
      ["A48(M)", "If you stop on the A48(M), the official services move the vehicle first; then book recovery from a safe place."],
      ["A470", "If you break down here, get to a safe place away from traffic first."],
      ["A4232", "Give the nearest junction or landmark when you book."],
    ],
    faqs: [
      { q: "I've broken down on the M4 near Cardiff. Can I book recovery?", a: "The M4 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Can you collect a non-runner from Wentloog?", a: "Yes. Add the exact location and access details, plus whether the vehicle runs, has keys and has wheels that turn." },
      { q: "Can I book ASAP Recovery in Cardiff at night?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year." },
    ],
  },
  {
    slug: "edinburgh",
    intro: "Main roads around Edinburgh include the A720 City Bypass, the M8, the M9 and the A1. If your car won't start in Leith or Morningside, or has broken down near Sighthill, ASAP Recovery lets you book live, 24/7, and track the recovery driver.",
    roads: [
      ["M8", "If you stop on the M8, the official services move the vehicle first; then book recovery from a safe place."],
      ["M9", "If you stop on the M9, the official services move the vehicle first; then book recovery from a safe place."],
      ["A720 City Bypass", "If you break down here, get to a safe place away from traffic first."],
      ["A1", "Give the nearest junction or landmark when you book."],
    ],
    faqs: [
      { q: "I've broken down on the M8 near Edinburgh. Can I book recovery?", a: "The M8 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Can you collect a non-runner from Sighthill?", a: "Yes. Add the exact location and access details, plus whether the vehicle runs, has keys and has wheels that turn." },
      { q: "Can I follow my recovery driver live in Edinburgh?", a: "Yes. Once a driver accepts, you can follow them on the map from acceptance, through collection, to drop-off." },
    ],
  },
  {
    slug: "southampton",
    intro: "Main roads around Southampton include the M27, the M3, the M271 and the A33. If your car won't start in Shirley or Bitterne, or has broken down near the Western Docks, ASAP Recovery lets you book live, 24/7, and track the recovery driver.",
    roads: [
      ["M27", "If you stop on the M27, the official services move the vehicle first; then book recovery from a safe place."],
      ["M3", "If you stop on the M3, the official services move the vehicle first; then book recovery from a safe place."],
      ["M271", "If you stop on the M271, the official services move the vehicle first; then book recovery from a safe place."],
      ["A33", "If you break down here, get to a safe place away from traffic first."],
    ],
    faqs: [
      { q: "I've broken down on the M27 near Southampton. Can I book recovery?", a: "The M27 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Can you collect a non-runner from Nursling?", a: "Yes. Add the exact location and access details, plus whether the vehicle runs, has keys and has wheels that turn." },
      { q: "Can I book recovery in Southampton on a Sunday night?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year, and the job is offered to recovery drivers online near the vehicle when you book." },
    ],
  },
  {
    slug: "hull",
    intro: "Main roads around Hull include the A63, the M62, the A1033 and the A15 Humber Bridge. If your car won't start in Cottingham or Hessle, or has broken down near the Port of Hull, ASAP Recovery lets you book live, 24/7, and track the recovery driver.",
    roads: [
      ["M62", "If you stop on the M62, the official services move the vehicle first; then book recovery from a safe place."],
      ["A63", "If you break down here, get to a safe place away from traffic first."],
      ["A1033", "Give the nearest junction or landmark when you book."],
      ["A15 Humber Bridge", "If you break down here, get to a safe place away from traffic first."],
    ],
    faqs: [
      { q: "I've broken down on the M62 near Hull. Can I book recovery?", a: "The M62 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Can you collect a non-runner from Saltend?", a: "Yes. Add the exact location and access details, plus whether the vehicle runs, has keys and has wheels that turn." },
      { q: "My car won't start at home in Hull. Can you help?", a: "Yes. Book ASAP Recovery, say the car doesn't run, whether you have the keys and whether the wheels turn, and add where it's going, such as your garage." },
    ],
  },
  {
    slug: "milton-keynes",
    intro: "Main roads around Milton Keynes include the M1 junctions 13 and 14, the A5, the A421 and the grid roads. If your car won't start in Bletchley or Wolverton, or has broken down near Magna Park, ASAP Recovery lets you book live, 24/7, and track the recovery driver.",
    roads: [
      ["M1 junctions 13 and 14", "If you stop on the M1, the official services move the vehicle first; then book recovery from a safe place."],
      ["A5", "If you break down here, get to a safe place away from traffic first."],
      ["A421", "Give the nearest junction or landmark when you book."],
      ["the grid roads", "Give the nearest junction or landmark when you book."],
    ],
    faqs: [
      { q: "I've broken down on the M1 near Milton Keynes. Can I book recovery?", a: "The M1 is a live motorway, so the official services move the vehicle first. Once it is somewhere safe, you can book ASAP Recovery from there." },
      { q: "Can you collect a non-runner from Kiln Farm?", a: "Yes. Add the exact location and access details, plus whether the vehicle runs, has keys and has wheels that turn." },
      { q: "Can I book ASAP Recovery in Milton Keynes at night?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year." },
    ],
  },
];

// Town and courier pages that exist for a city or place (used to skip links to missing pages).
function asapTownLinks(c, items) {
  const has = new Set(placeServices(c).map((s) => s.slug));
  return items.filter(([, svc]) => !svc || has.has(svc)).map(([label, svc]) => [label, svc ? `/services/${svc}/${c.slug}` : `/couriers/${c.slug}`]);
}

function asapCityExtraFaqs(city) {
  return [
    { q: `Can I get recovered in ${city} without breakdown cover?`, a: "Yes. No membership or breakdown cover is needed. Book ASAP Recovery for the one job, see a price before you confirm and track the driver live." },
    { q: `Can the vehicle go to my own garage, or outside ${city}?`, a: `Yes. You choose where the vehicle goes, whether that's a garage in ${city}, your home or somewhere else in the UK. Add the full address so drivers see the distance before they accept.` },
  ];
}

function asapCityPage(d) {
  const c = LOCAL_CITY_BY_SLUG[d.slug] || LOCAL_PLACE_BY_SLUG[d.slug];
  return {
    path: `/asap/recovery/${d.slug}`, kind: "Service", serviceType: "Vehicle recovery", city: c.name, eyebrow: `ASAP RECOVERY · ${c.name.toUpperCase()}`, image: ASAP_IMG.recovery,
    title: `ASAP Recovery ${c.name}: Book & Track Live | CargoOne`,
    h1: `ASAP Recovery in ${c.name}, booked and tracked live`,
    description: `Broken down in ${c.name}? Book ASAP Recovery live 24/7, see a price and track your recovery driver on the map until drop-off.`,
    intro: d.intro,
    crumbs: [["Home", "/"], ASAP_CRUMB, ASAP_RECOVERY_CRUMB, [c.name]],
    sections: [
      { h: `Main roads around ${c.name}`, p: [`These are some of the main roads around ${c.name}. The safety steps are the same wherever you are: get to a safe place, switch on your hazard lights and call 999 if anyone is in danger.`], list: d.roads.map(([r, t]) => `${r}: ${t}`) },
      { h: `Booking ASAP Recovery in ${c.name} now`, p: [`Add where the vehicle is in ${c.name}, where it's going, whether it runs, whether you have the keys and whether the wheels turn, then choose a recovery vehicle to see a price. ${ASAP_PAY}`, "Recovery drivers near the vehicle are alerted first, and the search widens if needed. The first suitable driver to accept is assigned. There's no guaranteed arrival time, as it depends on which drivers are online at that moment."] },
      { h: "Tracking your recovery live", p: ["Once a driver accepts, you can follow the recovery on the map from acceptance, through collection, to drop-off. When the vehicle is dropped off, the driver uploads photo proof and you get a notification. While you're still waiting for a driver, you can cancel in the app and your booking fee is refunded in full."] },
      { h: `Areas we cover in ${c.name}`, p: [`ASAP Recovery can be booked from anywhere in ${c.name}, including residential streets and industrial areas such as:`], list: [...c.residential, ...c.industrial] },
    ],
    faqs: [...d.faqs, ...asapCityExtraFaqs(c.name)],
    links: [
      ...asapTownLinks(c, [[`Vehicle Recovery in ${c.name}`, "vehicle-recovery"], [`Couriers in ${c.name}`, null]]),
      ["24/7 ASAP vehicle recovery", "/asap/recovery"], ["How ASAP Recovery works", "/how-it-works/asap-recovery"], ["How live tracking works", "/asap/live-tracking"],
      ["Broken down without breakdown cover?", "/asap/recovery/no-breakdown-cover"], ["Recovery to a garage of your choice", "/asap/recovery/long-distance"],
    ],
    otherCities: true,
    appLinks: true,
  };
}

export const ASAP_RECOVERY_CITIES = ASAP_RECOVERY_CITY_DATA.map(asapCityPage);

// ASAP Transport city pages (23 Dec 2026), built only from each city's own data and the existing ASAP facts.
const ASAP_TRANSPORT_SLUGS = ["london", "birmingham", "manchester", "leeds", "glasgow", "liverpool", "newcastle", "sheffield", "bristol", "nottingham", "stoke-on-trent", "preston", "telford"];
const ASAP_HUB_FAQ = (q) => ASAP_HUB.faqs.find((f) => f.q === q).a;

function asapTransportPage(slug) {
  const c = LOCAL_CITY_BY_SLUG[slug] || LOCAL_PLACE_BY_SLUG[slug];
  return {
    path: `/asap/transport/${slug}`, kind: "Service", serviceType: "Courier", city: c.name, eyebrow: `ASAP TRANSPORT · ${c.name.toUpperCase()}`, image: ASAP_IMG.van,
    title: fit(60, `Urgent Courier ${c.name} – ASAP Transport, Book Live | CargoOne`, `Urgent Courier ${c.name} – ASAP Transport | CargoOne`, `Urgent Courier ${c.name} | CargoOne`),
    h1: `Urgent courier in ${c.name} with ASAP Transport`,
    description: fit(155, `Need it moved now in ${c.name}? Book ASAP Transport 24/7, see a price and track a nearby driver live on the map until drop-off.`, `Need it moved now in ${c.name}? Book ASAP Transport 24/7 and track a nearby driver live on the map.`),
    intro: `ASAP Transport lets you book an urgent courier in ${c.name} live, 24/7. Enter the pickup and drop-off, choose a vehicle that suits the load and see a price. Available drivers near the pickup are alerted, and you can follow the driver on the map from acceptance to drop-off.`,
    crumbs: [["Home", "/"], ASAP_CRUMB, ["ASAP Transport", "/how-it-works/asap-transport"], [c.name]],
    sections: [
      { h: `Booking ASAP Transport in ${c.name} now`, p: [`Add the pickup and drop-off in ${c.name} and what's being moved, from a single item or marketplace collection to a van load, then choose a vehicle to see a price. ${ASAP_PAY}`, "Drivers near the pickup with a suitable vehicle are alerted first, and the search widens if needed. The first suitable driver to accept is assigned. There's no guaranteed arrival time, as it depends on which drivers are online at that moment."] },
      { h: "Tracking your job live", p: ["Once a driver accepts, you can follow the job on the map from acceptance, through collection, to drop-off. When the job is done, the driver uploads photo proof and you get a notification.", ASAP_CANCEL] },
      { h: `Main roads around ${c.name}`, p: [`Drivers use main routes around ${c.name} such as:`], list: c.roads },
      { h: `Areas we cover in ${c.name}`, p: [`ASAP Transport can be booked from anywhere in ${c.name}, including homes, shops and business areas such as:`], list: [...new Set([...c.residential, ...c.business, ...c.industrial])] },
      { h: "If it can wait", p: ["If the job can wait for a set date, post a Bid Job free and compare quotes from document-checked drivers, or set your own price with a Fixed Price Job."] },
    ],
    faqs: [
      { q: `Can I book an urgent courier in ${c.name} right now?`, a: "Yes. Book ASAP Transport 24/7, enter the pickup, drop-off and what you're moving, and choose a vehicle. You see a price, and once you've paid the booking fee the job goes straight to available drivers nearby." },
      { q: "Is there a guaranteed arrival time?", a: ASAP_HUB_FAQ("Is there a guaranteed arrival time?") },
      { q: "How do I pay?", a: ASAP_PAY },
      { q: "Can I cancel an ASAP Transport booking?", a: ASAP_CANCEL },
      { q: "What if my job can wait until another day?", a: ASAP_HUB_FAQ("When should I use a Bid Job or Fixed Price Job instead?") },
    ],
    links: [
      ...asapTownLinks(c, [[`Same Day Courier in ${c.name}`, "same-day-courier"], [`Couriers in ${c.name}`, null]]),
      ["ASAP live dispatch explained", "/asap"], ["How ASAP Transport works", "/how-it-works/asap-transport"], ["How live tracking works", "/asap/live-tracking"],
    ],
    otherTransport: true,
    appLinks: true,
  };
}

export const ASAP_TRANSPORT_CITIES = ASAP_TRANSPORT_SLUGS.map(asapTransportPage);
const ASAP_NO_COVER = {
  path: "/asap/recovery/no-breakdown-cover", kind: "Service", serviceType: "Vehicle recovery", eyebrow: "ASAP RECOVERY · NO COVER NEEDED", image: ASAP_IMG.recovery,
  title: "Broken Down Without Breakdown Cover? Book Recovery 24/7 | CargoOne",
  h1: "Broken down without breakdown cover?",
  description: "No breakdown cover? You can still book vehicle recovery 24/7 on CargoOne. No membership: see a price before you confirm and track your driver live.",
  intro: "Not everyone has breakdown cover, and it often runs out at the worst moment. On CargoOne you don't need a membership or a policy to get a vehicle recovered. Book ASAP Recovery when you need it, see a price before you confirm and follow the recovery driver live on the map.",
  crumbs: [["Home", "/"], ASAP_CRUMB, ASAP_RECOVERY_CRUMB, ["No breakdown cover"]],
  sections: [
    { h: "No membership needed", p: ["CargoOne isn't breakdown cover. It's a marketplace where you book a recovery driver for one job, when you need it. There's nothing to join and no yearly fee."], list: ["Book from the CargoOne app or website, 24/7, 365 days a year", "See a price once you've chosen a recovery vehicle", ASAP_PAY, "Follow the driver live from acceptance to drop-off"] },
    { h: "Stay safe before you book", p: ["Booking a recovery comes second to keeping everyone safe. Before you open the app:"], list: ASAP_SAFETY },
    { h: "The motorway rule", p: [ASAP_MOTORWAY] },
    { h: "Not only for breakdowns", p: ["ASAP Recovery is for any vehicle that can't, or shouldn't, be driven:"], list: ["Breakdowns at home, at work or in a car park", "Cars that won't start", "Accident-damaged vehicles, once they're somewhere safe", "Non-runners going to a garage, a home or a yard"] },
    { h: "What happens after you book", p: ["Recovery drivers near the vehicle with a suitable recovery vehicle are alerted first, and the search widens if needed. The first suitable driver to accept is assigned. There's no guaranteed arrival time, as it depends on which drivers are online at that moment."] },
    { h: "Not urgent?", p: ["If the vehicle is safe and can wait, post a Bid Job for vehicle recovery instead. Drivers send offers and you compare driver prices before you choose."] },
    { h: "Cancelling", p: [ASAP_CANCEL] },
  ],
  faqs: [
    { q: "Can I get recovered without breakdown cover?", a: "Yes. You don't need breakdown cover or a membership. Book ASAP Recovery for the one job, see a price before you confirm and track the driver live." },
    { q: "Do I have to join or pay a yearly fee?", a: "No. There's no membership and no yearly fee. Pay CargoOne's booking fee by card when you book. The driver's price is paid to the driver on delivery." },
    { q: "Is there a cheap way to get my car recovered?", a: "If it isn't urgent, post a Bid Job: set your own price and compare driver prices from document-checked drivers. If you need it now, book ASAP Recovery and you'll see the price before you confirm." },
    { q: "How quickly will a driver arrive?", a: "There's no guaranteed arrival time. Your job goes to recovery drivers online near the vehicle, and the first suitable driver to accept is assigned. You can follow them live once they accept." },
    { q: "Can I book at night or at the weekend?", a: "Yes. ASAP Recovery can be booked 24/7, 365 days a year." },
  ],
  links: [["24/7 ASAP vehicle recovery", "/asap/recovery"], ["Recovery to a garage of your choice", "/asap/recovery/long-distance"], ["How ASAP Recovery works", "/how-it-works/asap-recovery"], ["How live tracking works", "/asap/live-tracking"], ["Vehicle Recovery", "/services/vehicle-recovery"], ["What to do if your car breaks down", "/guides/what-to-do-if-your-car-breaks-down"]],
  appLinks: true,
};

const ASAP_LONG_DISTANCE = {
  path: "/asap/recovery/long-distance", kind: "Service", serviceType: "Vehicle recovery", eyebrow: "ASAP RECOVERY · ANY DISTANCE", image: ASAP_IMG.recovery,
  title: "Long-Distance Car Recovery to a Garage of Your Choice | CargoOne",
  h1: "Recovery to a garage of your choice, near or far",
  description: "Get your vehicle recovered to the garage, home or dealer you choose, across town or across the UK. Book 24/7, see a price before you confirm and track the driver live.",
  intro: "Sometimes the nearest garage isn't the right one. You might trust your own mechanic, need a main dealer, or want the car taken home at the other end of the country. On CargoOne you choose where the vehicle goes, and you see the price before you confirm.",
  crumbs: [["Home", "/"], ASAP_CRUMB, ASAP_RECOVERY_CRUMB, ["Long-distance recovery"]],
  sections: [
    { h: "You choose the destination", p: ["When you book, you add where the vehicle is and where it's going. That can be:"], list: ["Your own garage or mechanic", "A main dealer or specialist", "Your home address", "A body shop, a yard or a storage unit"] },
    { h: "Long-distance recovery", p: ["Recovery drivers on CargoOne take jobs of any length, from a few streets away to the other end of the UK. Add the full destination address so drivers see the distance before they accept."] },
    { h: "What to tell the driver", p: ["Accurate details help a suitable driver accept and recover the vehicle first time:"], list: ["The exact location of the vehicle", "The full destination address and who will receive the vehicle", "Whether the vehicle runs and whether you have the keys", "Whether the wheels turn, or if any are locked or damaged", "Opening hours at the destination, if it's a garage or dealer"] },
    { h: "Stay safe before you book", p: ["Booking a recovery comes second to keeping everyone safe. Before you open the app:"], list: ASAP_SAFETY },
    { h: "Live tracking and photo proof", p: ["Once a driver accepts, you can follow the recovery on the map from acceptance, through collection, to drop-off. When the vehicle is dropped off, the driver uploads photo proof and you get a notification."] },
    { h: "Cancelling", p: [ASAP_CANCEL] },
  ],
  table: { h: "Need it now, or can it wait?", head: ["", "ASAP Recovery", "Bid Job", "Fixed Price Job"], rows: [["Best when", "It needs moving now", "It can wait and you want to compare driver prices", "It can wait and you want to set your own price"], ["Price", "You see a price before you confirm", "Drivers send offers", "You set the price"], ["Booking", "24/7", "24/7", "24/7"]] },
  faqs: [
    { q: "Can you take my car to my own garage instead of the nearest one?", a: "Yes. You choose where the vehicle goes when you book, whether that's your own mechanic, a dealer or your home." },
    { q: "Can I get my car recovered to another part of the UK?", a: "Yes. Add the full destination address. Drivers see the distance before they accept, and you see the price before you confirm." },
    { q: "What if the garage is closed when the driver arrives?", a: "Check the garage's opening hours before you book, and say in the job details who will receive the vehicle and where the keys go. Out of hours, choose a destination that can take the vehicle, such as your home." },
    { q: "Do you recover vans and motorbikes too?", a: "Yes. ASAP Recovery covers cars, vans, motorbikes and heavier vehicles. Choose a suitable recovery vehicle when you book." },
    { q: "How do I pay?", a: ASAP_PAY },
  ],
  links: [["24/7 ASAP vehicle recovery", "/asap/recovery"], ["Broken down without breakdown cover?", "/asap/recovery/no-breakdown-cover"], ["Non-Runner Car Transport", "/services/non-runner-car-transport"], ["Car Transport", "/services/car-transport"], ["Vehicle Recovery", "/services/vehicle-recovery"], ["How to transport a non-running car", "/guides/how-to-transport-a-non-running-car"]],
  appLinks: true,
};

export const ASAP_PAGES = [ASAP_HUB, ASAP_TRACKING, ASAP_RECOVERY, ASAP_NO_COVER, ASAP_LONG_DISTANCE, ...ASAP_RECOVERY_CITIES, ...ASAP_TRANSPORT_CITIES];
export const ASAP_PAGE_BY_PATH = Object.fromEntries(ASAP_PAGES.map((p) => [p.path, p]));

export function asapOtherCities(p) {
  return ASAP_RECOVERY_CITIES.filter((o) => o.path !== p.path).map((o) => [`ASAP Recovery in ${o.city}`, o.path]);
}

const asapTransportLinks = (p) => ASAP_TRANSPORT_CITIES.filter((o) => o.path !== p.path).map((o) => [`ASAP Transport in ${o.city}`, o.path]);

// The city list shown under an ASAP page: [title, links] or null.
export function asapCityList(p) {
  if (p.otherCities) return ["ASAP Recovery in other cities", asapOtherCities(p)];
  if (p.otherTransport) return ["ASAP Transport in other cities", asapTransportLinks(p)];
  if (p.path === "/asap/recovery") return ["ASAP Recovery by city", asapOtherCities({ path: "" })];
  if (p.path === "/asap") return ["ASAP Transport by city", asapTransportLinks({ path: "" })];
  return null;
}

// Part D: small ASAP link for town service pages, or null.
export function asapTownLink(serviceSlug, citySlug) {
  const c = LOCAL_CITY_BY_SLUG[citySlug] || LOCAL_PLACE_BY_SLUG[citySlug];
  if (!c) return null;
  if (serviceSlug === "same-day-courier" && ASAP_PAGE_BY_PATH[`/asap/transport/${citySlug}`]) return [`Need it now? Book ASAP Transport in ${c.name}`, `/asap/transport/${citySlug}`];
  if ((serviceSlug === "vehicle-recovery" || serviceSlug === "non-runner-car-transport") && ASAP_PAGE_BY_PATH[`/asap/recovery/${citySlug}`]) return [`Broken down now? Book ASAP Recovery in ${c.name}`, `/asap/recovery/${citySlug}`];
  return null;
}

export function asapLists(p) {
  return [
    ...p.sections.map((s) => [s.h, [...s.p, ...(s.list || [])]]),
    ...(p.table ? [[p.table.h, p.table.rows.map((r) => `${r[0]}: ${r.slice(1).map((v, i) => `${p.table.head[i + 1]}: ${v}`).join(" · ")}`)]] : []),
    ["Related pages", p.links],
    ...(p.otherCities ? [["ASAP Recovery in other cities", asapOtherCities(p)]] : []),
    ...(p.path === "/asap/recovery" ? [["ASAP Recovery by city", ASAP_RECOVERY_CITIES.map((o) => [`ASAP Recovery in ${o.city}`, o.path])]] : []),
    ...(p.otherTransport || p.path === "/asap" ? [asapCityList(p)] : []),
    ...(p.appLinks ? [["Get the CargoOne app", ASAP_APP_LINKS]] : []),
  ];
}

export function asapJsonLd(p) {
  const url = `${SITE_URL}${p.path}`;
  const main = p.kind === "Article"
    ? { "@context": "https://schema.org", "@type": "Article", headline: p.h1, description: p.description, image: `${SITE_URL}${p.image}`, author: { "@type": "Organization", name: "CargoOne", url: SITE_URL }, publisher: { "@type": "Organization", name: "CargoOne", url: SITE_URL }, mainEntityOfPage: url }
    : { "@context": "https://schema.org", "@type": "Service", name: p.h1, serviceType: p.serviceType || "On-demand courier and vehicle recovery", description: p.description, url, provider: { "@type": "Organization", name: "CargoOne", url: SITE_URL }, areaServed: p.city ? { "@type": "City", name: p.city } : { "@type": "Country", name: "United Kingdom" } };
  const crumbs = p.crumbs.map(([name, path]) => [name, path || p.path]);
  return [main, faqJsonLd(p.faqs), breadcrumbJsonLd(crumbs)];
}

// ---------- Jobs feed: /find-jobs page + service → job category mapping ----------
// Service page slug → catalogue category key, used to filter the anonymised recent-jobs feed.
export const SERVICE_JOB_CATEGORY = {
  "furniture-delivery": "furniture_delivery",
  "house-removals": "house_removals",
  "car-transport": "cars_vehicles",
  "motorbike-transport": "motorcycles",
  "pallet-delivery": "pallets",
  "marketplace-collection": "auction_marketplace",
  "parcel-delivery": "parcels",
  "same-day-courier": "same_day_express",
  "boat-transport": "boats_marine",
  "machinery-haulage": "machinery_plant",
  "caravan-transport": "caravans",
  "static-caravan-transport": "static_caravans",
  "van-transport": "vans",
  "single-item-delivery": "single_items",
  "office-removals": "office_commercial",
  "freight-and-haulage": "freight",
  "business-and-retail-deliveries": "retail_business",
};

export const FIND_JOBS_PATH = "/find-jobs";
export const FIND_JOBS_SEO = {
  path: FIND_JOBS_PATH,
  title: "Courier, Van & Recovery Jobs UK - Find Work Free | CargoOne",
  h1: "Find courier, man and van & recovery jobs",
  description: "Find courier, man and van and recovery work across the UK. Customers post jobs, document-checked drivers quote. Bid Jobs and Fixed Price Jobs are free for drivers.",
  intro: "Customers post jobs, and document-checked drivers quote. Bid Jobs and Fixed Price Jobs are always free for drivers, and bidding happens in the CargoOne Driver app.",
};
export const FIND_JOBS_FAQS = [
  { q: "Is it free?", a: "Yes. Bid Jobs and Fixed Price Jobs are always free for drivers. It's free to sign up and send your price." },
  { q: "What documents do I need?", a: `You'll need: ${DRIVER_DOCUMENTS.join("; ")}.` },
  { q: "How do I get paid?", a: DRIVER_PAY_LINE },
  { q: "Which areas?", a: "Jobs are posted across the UK, so you can find work wherever you drive." },
];
export function findJobsJsonLd() {
  return [faqJsonLd(FIND_JOBS_FAQS), breadcrumbJsonLd([["Home", "/"], ["Drivers", "/drivers"], ["Find jobs", FIND_JOBS_PATH]])];
}

MARKETING_ROUTES.push({
  ...FIND_JOBS_SEO, img: "heroDrivers", faqs: FIND_JOBS_FAQS, jsonLd: findJobsJsonLd(), detail: true, cta: ["Sign up free to quote", DRIVER_SIGNUP_HREF],
  lists: [["How it works for drivers", DRIVER_WORK_FLOW.map((w) => `${w.title}: ${w.body}`)], ["Find jobs by city", DRIVER_CITIES.map((c) => [`Courier jobs in ${c.name}`, `/drivers/jobs/${c.slug}`])]],
});

// ---------- Transport directory (/transport-directory). A-Z entries live in src/data/directory.js ----------
export const DIRECTORY_PATH = "/transport-directory";
export const DIRECTORY_SEO = {
  path: DIRECTORY_PATH,
  title: "UK Transport Directory – Man and Van, Removals, Car Transport, Recovery & Couriers Near You | CargoOne",
  h1: "Find the Right Transport Service for Almost Anything",
  description: "Find the right transport service near you: man and van, house removals, car transport, 24/7 vehicle recovery, pallets, large items and same-day couriers. Post a job and get quotes from local drivers.",
  intro: "From a single bulky item to a house move, a car, a pallet or a breakdown, choose what you need to move and get quotes from local drivers. Book 24/7.",
};
const DSV = (slug) => [ALL_SERVICE_BY_SLUG[slug].name, `/services/${slug}`];
export const DIRECTORY_CATEGORIES = [
  { id: "man-and-van", title: "Man and van & removals", body: "From a few boxes to a full house or office move. Say what you're moving and how much help you need.", links: ["man-and-van", "house-removals", "office-removals", "student-moves", "long-distance-removals"].map(DSV) },
  { id: "furniture", title: "Furniture & large items", body: "Sofas, beds, wardrobes, appliances and other big or awkward items. Add sizes, weight and stairs so drivers can quote.", links: ["furniture-delivery", "sofa-delivery", "large-item-courier", "single-item-delivery", "wardrobe-and-flat-pack-delivery", "bed-and-mattress-delivery", "appliance-delivery", "piano-transport", "hot-tub-delivery", "gym-equipment-delivery", "garden-and-outdoor-items", "fragile-and-high-value-delivery"].map(DSV) },
  { id: "vehicles", title: "Cars, vans & motorbikes", body: "Move a car, van or motorbike, including non-runners and classic cars. Say whether it runs and whether the wheels turn.", links: ["car-transport", "non-runner-car-transport", "classic-car-transport", "van-transport", "motorbike-transport"].map(DSV) },
  { id: "recovery", title: "24/7 recovery & ASAP", body: "Broken down? Looking for car recovery near me or a tow truck near me? Book breakdown recovery 24/7 with ASAP Recovery: available drivers nearby are alerted and you can follow the driver live. Get somewhere safe first.", links: [["24/7 ASAP vehicle recovery", "/asap/recovery"], DSV("vehicle-recovery"), ["ASAP live dispatch explained", "/asap"], ["How live tracking works", "/asap/live-tracking"], ["How ASAP Recovery works", "/how-it-works/asap-recovery"], ...ASAP_RECOVERY_CITIES.map((p) => [`ASAP Recovery in ${p.city}`, p.path])] },
  { id: "towing", title: "Caravans, boats, horseboxes & trailers", body: "Touring and static caravans, boats, jet skis, horseboxes and trailers. Describe the size, weight and how it hitches.", links: ["caravan-transport", "static-caravan-transport", "boat-transport", "horsebox-and-trailer-transport"].map(DSV) },
  { id: "courier", title: "Courier, parcels & marketplace collections", body: "Same-day couriers, parcels, documents, bikes and collections from online sellers. For urgent jobs, use ASAP Transport.", links: ["same-day-courier", "parcel-delivery", "document-courier", "marketplace-collection", "business-and-retail-deliveries", "bike-and-bicycle-delivery"].map(DSV) },
  { id: "commercial", title: "Pallets, freight, machinery & commercial", body: "Pallets, full loads, machinery, containers, building materials and event kit. Add weights and loading facilities at both ends.", links: ["pallet-delivery", "freight-and-haulage", "machinery-haulage", "agricultural-machinery-transport", "shipping-container-transport", "building-materials-delivery", "event-equipment-transport"].map(DSV) },
];
export const DIRECTORY_AREAS = ["london", "birmingham", "manchester", "leeds", "liverpool", "glasgow", "bristol", "sheffield", "newcastle", "nottingham", "preston", "stoke-on-trent", "stafford"].map((slug) => {
  const c = LOCAL_CITY_BY_SLUG[slug] || LOCAL_PLACE_BY_SLUG[slug];
  return [`Man and van & couriers in ${c.name}`, `/couriers/${slug}`];
});
export const DIRECTORY_GUIDANCE = [
  "Not sure which service? Start with what you're moving. Pick the closest match above, or simply post your job and describe it.",
  "When you post, include the dimensions, the weight, access at both ends (stairs, lifts, parking) and whether you need help loading. The more detail you add, the easier it is for drivers to quote.",
];
export const DIRECTORY_FAQS = [
  { q: "Can I book a single large item?", a: "Yes. Post a job for one item, such as a sofa, wardrobe or appliance, with its size, weight and access, and local drivers can quote." },
  { q: "Can you move a car that doesn't run?", a: "Yes. Choose non-runner car transport and say whether you have the keys and whether the wheels turn, so drivers can bring a suitable vehicle." },
  { q: "What if I've broken down?", a: "Get yourself and any passengers somewhere safe first and call 999 if anyone is in danger. Then book ASAP Recovery 24/7 and follow the recovery driver live. On a live motorway, the official services move the vehicle first." },
  { q: "Do you cover my area?", a: "Post your job with your pickup and drop-off postcodes and see whether local drivers quote. Drivers choose the jobs they take, so availability depends on your area." },
  { q: "How are prices worked out?", a: "Drivers quote based on distance, size, access and urgency. Our cost guides explain what affects the price for furniture delivery, car transport and house removals." },
];
export const DIRECTORY_COST_GUIDES = [["How much does furniture delivery cost?", "/guides/how-much-does-furniture-delivery-cost"], ["How much does car transport cost?", "/guides/how-much-does-car-transport-cost"], ["How much do house removals cost?", "/guides/how-much-do-house-removals-cost"]];
export function directoryJsonLd() {
  return [faqJsonLd(DIRECTORY_FAQS), breadcrumbJsonLd([["Home", "/"], ["Transport Directory", DIRECTORY_PATH]])];
}

MARKETING_ROUTES.push({
  ...DIRECTORY_SEO, img: "heroSeoBoxes", faqs: DIRECTORY_FAQS, jsonLd: directoryJsonLd(), detail: true, cta: ["Post a job – get quotes from drivers", "/get-quote"],
  lists: [
    ...DIRECTORY_CATEGORIES.map((c) => [c.title, [c.body, ...c.links]]),
    ["Popular areas", DIRECTORY_AREAS],
    ["Not sure which service?", DIRECTORY_GUIDANCE],
    ["Cost guides", DIRECTORY_COST_GUIDES],
    ["Looking for work?", [["Find courier, van & recovery jobs", "/find-jobs"]]],
  ],
});

// Service-in-town local notes and FAQs (key = "<service slug>/<town slug>").
export const SERVICE_CITY_LOCAL = {
  "man-and-van/bournemouth": {
    heading: "Man and van in Bournemouth: what to know",
    points: [
      "Drivers cover Bournemouth and nearby areas including Boscombe, Southbourne, Winton, Westbourne, Poole and Christchurch.",
      "Seafront and town-centre roads get very busy in summer, and many cliff-top flats have limited parking, so add access notes to your job.",
      "Good for flat and student moves, single items and collections from shops such as Castlepoint, with longer runs using the A338 Wessex Way and the A31.",
    ],
    faqs: [
      { q: "Can I book a man with a van in Bournemouth?", a: "Yes. Post your job free with your pickup, drop-off and items, then get offers from document-checked drivers or set your own price. Book 24/7." },
      { q: "How can I find a cheap man with a van in Bournemouth?", a: "Post your job as a Bid Job and compare offers from local drivers, or set your own budget with a Fixed Price Job. Avoiding peak summer weekends, giving clear parking details and choosing a flexible date can all help." },
    ],
  },
  "house-removals/wakefield": {
    heading: "House removals in Wakefield: what to know",
    points: [
      "Wakefield is where the M1 and M62 meet, so moves to Leeds, Sheffield, Huddersfield and Doncaster are common.",
      "Suburbs like Sandal, Outwood and Horbury usually have driveways, while the city centre has a busy ring road and one-way streets.",
      "Moves also cover nearby towns such as Ossett, Pontefract, Castleford and Normanton.",
    ],
    faqs: [
      { q: "How can I find cheap removals in Wakefield?", a: "Post your move free as a Bid Job and compare offers from removal drivers, or set your own price with a Fixed Price Job. An accurate list of what's going, clear access notes and a flexible moving date help drivers give you a good price." },
      { q: "Do you cover moves from Wakefield to Leeds or Sheffield?", a: "Yes. Moves to Leeds and Sheffield usually use the M1. Enter both addresses and drivers who cover the route can send offers." },
    ],
  },
  "man-and-van/stirling": {
    heading: "Man and van in Stirling: what to know",
    points: [
      "Drivers cover the city and nearby places including Bridge of Allan, Causewayhead, St Ninians, Bannockburn and Dunblane.",
      "Streets in the Old Town near the castle are steep and narrow, so add parking and access notes to your job.",
      "Student moves around the University of Stirling campus are common at the start and end of term, so book ahead at those times.",
    ],
    faqs: [
      { q: "Can I book a man with a van in Stirling?", a: "Yes. Post your job free with your pickup, drop-off and items, and local document-checked drivers can respond. Book 24/7." },
      { q: "Do you cover moves from Stirling to Glasgow or Edinburgh?", a: "Yes. Jobs to Glasgow usually use the M80, and jobs to Edinburgh the M9. Book ASAP or schedule it as a Bid Job or Fixed Price Job." },
    ],
  },
  "vehicle-recovery/york": {
    heading: "Vehicle recovery in York and North Yorkshire: what to know",
    points: [
      "Breakdowns are common on the A64, the A1237 outer ring road, the A19 and the A59 around York.",
      "Drivers also cover the wider Yorkshire area, including runs to Leeds on the A64 and the A1(M).",
      "Choose ASAP Recovery for a breakdown now, or post a Bid Job to move a non-runner on a date that suits you.",
    ],
    faqs: [
      { q: "Do you cover vehicle recovery across Yorkshire?", a: "Yes. Post your recovery job from York or anywhere in Yorkshire with the vehicle's location, and recovery drivers who cover the area can respond. Book 24/7." },
      { q: "What should I do if I break down on the A64?", a: "Get yourself and passengers to a safe place away from traffic first. Then post an ASAP Recovery job with your exact location, the vehicle and what's wrong." },
    ],
  },
  "same-day-courier/telford": {
    heading: "Same-day courier in Telford: what to know",
    points: [
      "Urgent runs often start at Telford's business parks, including Stafford Park, Hortonwood and Halesfield.",
      "The M54 links Telford to Wolverhampton and the M6, so same-day jobs to Birmingham and the wider Midlands are common.",
      "Choose ASAP Transport when it has to go now, or post a Bid Job and get offers for a same-day collection later today.",
      "Same-day deliveries also cover Wellington, Shifnal, Madeley and Oakengates.",
    ],
    faqs: [
      { q: "Can I book a same-day courier in Telford?", a: "Yes. Post your job with the pickup and drop-off, choose ASAP Transport for an urgent run, and nearby document-checked drivers can respond. Book 24/7." },
      { q: "Do you collect from Stafford Park and Hortonwood?", a: "Yes. Add the unit name, gate or loading bay details in your job so the driver knows where to go." },
      { q: "Can I book a time-critical delivery in Telford?", a: "Yes. Choose ASAP Transport, and the job goes to available drivers near the pickup. You can follow the driver live once one accepts." },
      { q: "Can Telford businesses book same-day logistics?", a: "Yes. Post each job with the pickup, drop-off and deadline, or use a Fixed Price Job for routes you run often. Add unit names and loading bay details so the driver knows where to go." },
    ],
  },
  "furniture-delivery/liverpool": {
    heading: "Furniture delivery in Liverpool and Merseyside: what to know",
    points: [
      "Collections from shops and retail parks such as Liverpool ONE and the Edge Lane retail parks can be delivered across the city and Merseyside.",
      "Loading is limited on streets around Liverpool ONE, so add parking and access notes to your job.",
      "Deliveries to the Wirral use the Mersey tunnels, which are tolled.",
      "Furniture haulage covers all of Merseyside and the wider North West, including Knowsley, Huyton, Kirkby and St Helens.",
    ],
    faqs: [
      { q: "Can you deliver furniture across Merseyside?", a: "Yes. Post your job with both addresses, from Crosby and Bootle to Allerton and Woolton, and drivers nearby can send offers or accept your fixed price." },
      { q: "Can I book same-day furniture delivery in Liverpool?", a: "Yes. Choose ASAP Transport for urgent jobs, or post a Bid Job with today's date and get offers." },
      { q: "Do you offer furniture haulage across Merseyside?", a: "Yes. Post your job with what's going and both addresses. Drivers with vans and lorries can carry anything from one sofa to a full load of furniture across Merseyside." },
      { q: "Do you deliver furniture to Knowsley and the North West?", a: "Yes. Enter a Knowsley, Huyton or Kirkby address, or anywhere in the North West, and drivers who cover the route can send offers." },
      { q: "Can one driver collect and deliver furniture in the same job?", a: "Yes. Add the collection address, such as a shop or seller, and the delivery address in one job, and the driver does both." },
    ],
  },
  "same-day-courier/birmingham": {
    heading: "Same-day courier in Birmingham: what to know",
    points: [
      "Birmingham sits at the heart of the motorway network, with the M6 at Spaghetti Junction, the M5 and the M42, so same-day runs across the Midlands and beyond are common.",
      "Birmingham has a Clean Air Zone inside the A4540 Middleway. Drivers should check whether their vehicle is affected before city-centre jobs.",
      "Pallets and urgent parts to and from industrial areas such as Tyseley, Aston and Minworth can be posted as ASAP Transport.",
    ],
    faqs: [
      { q: "Can I book a same-day courier in Birmingham?", a: "Yes. Post your job, choose ASAP Transport if it's urgent, and nearby document-checked drivers can respond. Book 24/7." },
      { q: "Can you move a pallet same day in Birmingham?", a: "Yes. Add the pallet size, weight and whether there's a forklift at each end, so the right vehicle can be sent." },
    ],
  },
  "house-removals/dundee": {
    heading: "House removals in Dundee: what to know",
    points: [
      "Moves cover the city and nearby areas such as Broughty Ferry, Lochee, Monifieth and north Fife.",
      "Dundee has a Low Emission Zone in the city centre. Drivers should check whether their vehicle is affected.",
      "Broughty Ferry has narrow streets near the seafront, so add access notes about parking, stairs and floor levels to your job.",
    ],
    faqs: [
      { q: "Can I book single item removals in Dundee?", a: "Yes. Post one item, such as a sofa or wardrobe, as its own job and get offers, or set a fixed price." },
      { q: "Do you cover home removals from Dundee to other parts of Scotland?", a: "Yes. Enter both addresses, for example Dundee to Perth on the A90, and drivers can send offers." },
    ],
  },
  "man-and-van/cambridge": {
    heading: "Man and van in Cambridge: what to know",
    points: [
      "Central Cambridge has narrow streets, bus gates and many cycle routes, with limited vehicle access around the colleges, so add clear access notes.",
      "Jobs often run to villages and towns around the city, such as Histon, Ely, St Ives and Newmarket.",
      "Ideal for student moves, single items and collections from retail parks such as the Beehive Centre and Cambridge Retail Park.",
    ],
    faqs: [
      { q: "Can I book a man with a van in Cambridge?", a: "Yes. Post your job free, then get offers with Bid Jobs or set your own price with Fixed Price Jobs. Book 24/7." },
      { q: "Can a van get into central Cambridge?", a: "Often, but access is limited around the colleges and bus gates. Add the exact address and any access rules to your job so drivers can plan." },
      { q: "How can I find a cheap man with a van in Cambridge?", a: "Post your job free as a Bid Job and compare offers from local drivers, or set your own price with a Fixed Price Job. Clear access notes for central streets, an accurate list of items and a flexible date all help drivers give you a good price." },
    ],
  },
  "man-and-van/wakefield": {
    heading: "Man and van in Wakefield: what to know",
    points: [
      "Wakefield is where the M1 and M62 meet, so local moves and runs to Leeds, Sheffield and Huddersfield are common.",
      "Suburbs like Sandal and Outwood usually have driveways, while the city centre has a busy ring road and one-way streets.",
      "Jobs also cover nearby towns such as Ossett, Horbury, Pontefract and Castleford.",
    ],
    faqs: [
      { q: "Can I book a man with a van in Wakefield?", a: "Yes. Post your job free and get offers from document-checked drivers, or set a fixed price. Book 24/7." },
      { q: "Do you cover Ossett, Pontefract and Castleford?", a: "Yes. Enter the pickup and drop-off and drivers nearby can send offers." },
    ],
  },
  "house-removals/plymouth": {
    heading: "House removals in Plymouth: what to know",
    points: [
      "Plymouth is hilly and the Barbican has narrow cobbled streets, so add access notes about steep driveways, parking and stairs.",
      "Moves often run along the A38 Devon Expressway, and into Cornwall over the Tamar Bridge.",
      "Areas covered include Plympton, Plymstock, Mutley, Peverell and Mannamead.",
      "Flat moves are covered as well as house moves, and nearby areas include Ivybridge, Lee Mill and Saltash.",
    ],
    faqs: [
      { q: "Can I book house removals in Plymouth?", a: "Yes. Post your move free with what's going and both addresses, then compare offers or set a fixed price." },
      { q: "Do you cover moves from Plymouth into Cornwall?", a: "Yes. Enter a Cornwall address and you'll see your price. Moves into Cornwall usually cross the Tamar Bridge on the A38." },
      { q: "Do you do flat removals in Plymouth?", a: "Yes. Add the floor, whether there's a lift and the parking at each end, so drivers can send accurate offers for your flat move." },
      { q: "Do you cover removals around Plymouth, such as Ivybridge and Lee Mill?", a: "Yes. Moves along the A38, including Ivybridge and Lee Mill, can be booked. Enter both addresses and drivers who cover the route can respond." },
    ],
  },
  "same-day-courier/reading": {
    heading: "Same-day courier in Reading: what to know",
    points: [
      "Reading sits on the M4 between junctions 10 and 12, so same-day runs to London, Oxford and Southampton are common.",
      "Business parks such as Green Park and Thames Valley Park often need urgent collections and deliveries.",
      "The inner distribution road has bus lanes and the Thames bridges to Caversham can be slow at peak times, so plan collection times.",
    ],
    faqs: [
      { q: "Can I book a same-day courier in Reading?", a: "Yes. Choose ASAP Transport for urgent jobs, or post a Bid Job for later today. Book 24/7." },
      { q: "Do you cover Wokingham, Bracknell and Newbury?", a: "Yes. Drivers cover Reading and nearby places like Wokingham, Bracknell, Theale and Newbury." },
    ],
  },
  "house-removals/perth": {
    heading: "House removals in Perth: what to know",
    points: [
      "Perth is where the A9, M90 and A90 meet, so moves to Dundee, Stirling, Glasgow and the Highlands are common.",
      "The city centre has pedestrian streets around the High Street, and the Broxden and Inveralmond roundabouts can be busy at peak times.",
      "Moves also cover towns across Perth and Kinross, such as Scone, Crieff, Blairgowrie and Kinross.",
    ],
    faqs: [
      { q: "Can I book house removals in Perth?", a: "Yes. Post your move free, then compare offers with Bid Jobs or set a fixed price." },
      { q: "Do you cover Highland Perthshire?", a: "Yes. Enter addresses such as Pitlochry, Dunkeld or Crieff and drivers can send offers." },
    ],
  },
  "man-and-van/cardiff": {
    heading: "Man and van in Cardiff: what to know",
    points: [
      "Much of the city centre around Queen Street is pedestrianised with bus lanes, while suburbs like Whitchurch and Llandaff are usually easier for loading.",
      "Jobs often run to Penarth, Barry, Caerphilly and Pontypridd, and along the M4 to Bristol and Swansea.",
      "Good for flat moves, single items and collections from retail parks such as Cardiff Gate Retail Park.",
    ],
    faqs: [
      { q: "Can I book a man with a van in Cardiff?", a: "Yes. Post your job free and get offers from document-checked drivers, or set your own price. Book 24/7." },
      { q: "Do you cover Penarth, Barry and the Valleys?", a: "Yes. Drivers cover Cardiff and nearby places like Penarth, Barry, Caerphilly and Pontypridd." },
      { q: "How can I find a cheap man with a van in Cardiff?", a: "Post your job free as a Bid Job and local drivers send offers, so you can compare prices and choose the one that suits you. Or set your own budget with a Fixed Price Job. Listing your exact items, stairs and parking helps drivers price it properly, and a flexible date gives more drivers the chance to respond." },
    ],
  },
  "vehicle-recovery/manchester": {
    heading: "Vehicle recovery in Manchester: what to know",
    points: [
      "The M60 ring road links Manchester's suburbs and industrial areas, with the M62, M56 and M602 feeding into it.",
      "Choose ASAP Recovery if you've broken down, or post a Bid Job for a planned move of a car, van or non-runner.",
      "Tell the driver whether the vehicle rolls, steers and brakes, and where it is parked, so a suitable recovery truck is sent.",
    ],
    faqs: [
      { q: "Can I get van recovery in Manchester?", a: "Yes. Choose ASAP Recovery for urgent help or post a Bid Job, and add the van's size and condition." },
      { q: "How do I book car recovery in Manchester?", a: "Choose ASAP Recovery, add where the vehicle is and where it's going, and nearby document-checked recovery drivers are alerted. Book 24/7." },
    ],
  },
  "same-day-courier/warrington": {
    heading: "Same-day courier in Warrington: what to know",
    points: [
      "Warrington is where the M6, M62 and M56 meet, with big logistics sites at Omega and Birchwood.",
      "The swing bridges over the Manchester Ship Canal can cause delays, so allow extra time for collections.",
      "Same-day runs to Liverpool, Manchester, Chester and Wigan are common.",
    ],
    faqs: [
      { q: "Can I book a same-day courier in Warrington?", a: "Yes. Choose ASAP Transport for urgent jobs, or post a Bid Job for later today. Book 24/7." },
      { q: "Do you cover Widnes, Runcorn and Lymm?", a: "Yes. Enter the pickup and drop-off and drivers nearby can send offers." },
    ],
  },
  "furniture-delivery/maidstone": {
    heading: "Furniture delivery in Maidstone: what to know",
    points: [
      "Collections from shops and retail parks such as Fremlin Walk and Aylesford Retail Park can be delivered across Kent.",
      "The town centre has a one-way gyratory and pedestrian streets, so add parking and access notes to your job.",
      "Deliveries often run to Rochester, Chatham, Tonbridge and Sittingbourne, and along the M20 to London.",
    ],
    faqs: [
      { q: "Can I book same-day furniture delivery in Maidstone?", a: "Yes. Choose ASAP Transport for urgent jobs, or post a Bid Job with today's date and get offers." },
      { q: "Can you deliver a single sofa?", a: "Yes. Post the sofa as its own job with its size and the access at both ends, and get offers or set a fixed price." },
    ],
  },
};

export const PLACE_HUB_LOCAL = {
  "wakefield": {
    heading: "Couriers and transport in Wakefield: what to know",
    points: [
      "Wakefield is where the M1 and M62 meet, so freight and commercial runs to Leeds, Sheffield and Manchester are common.",
      "Book a courier, a man with a van or lorry transport for full and part loads.",
    ],
    faqs: [
      { q: "Can I book freight and commercial courier services in Wakefield?", a: "Yes. Post your load with the weight, size and loading at both ends. Drivers with vans and lorries can send offers, or accept your fixed price." },
      { q: "Can I book a man with a van in Wakefield?", a: "Yes. Post your job free with your pickup, drop-off and items, then compare offers from document-checked drivers. Book 24/7." },
    ],
  },
  "stoke-on-trent": {
    heading: "Couriers and vehicle delivery in Stoke-on-Trent: what to know",
    points: [
      "Stoke-on-Trent sits on the A500 next to the M6, so runs to Manchester, Birmingham and the wider Midlands are common.",
      "Book a courier, a parcel delivery or vehicle delivery with a car transporter.",
    ],
    faqs: [
      { q: "Do you offer a vehicle delivery service in Stoke-on-Trent?", a: "Yes. Post your car or van with the pickup and drop-off, and say whether it drives. Car transporter drivers can send offers, or you can set your own price." },
      { q: "Can I book a same-day courier in Stoke-on-Trent?", a: "Yes. Choose ASAP Transport for urgent jobs, and the job goes to available drivers near the pickup." },
    ],
  },
  "brighton": {
    heading: "Couriers and vehicle transport in Brighton: what to know",
    points: [
      "Drivers cover Brighton, Hove and Shoreham-by-Sea, with longer runs using the A23, the M23 and the A27.",
      "Book a same-day courier, send a parcel to or from Brighton, or move a car with a transporter.",
    ],
    faqs: [
      { q: "Can I book vehicle transport in Brighton?", a: "Yes. Post your car with both addresses and say whether it drives. Car transporter drivers can send offers, or you can set your own price." },
      { q: "Can I book a same-day courier in Brighton and Hove?", a: "Yes. Choose ASAP Transport for urgent jobs, or post a Bid Job for later today and compare offers." },
      { q: "How do I send a parcel to Brighton?", a: "Enter the pickup and the Brighton address, add the parcel's size and weight, and book ASAP or post a Bid Job." },
    ],
  },
  "reading": {
    heading: "Couriers and haulage in Reading: what to know",
    points: [
      "Reading sits on the M4, so same-day runs across Berkshire and to London are common.",
      "Book a same-day courier, a man with a van or haulage and lorry transport.",
    ],
    faqs: [
      { q: "Can I book a same-day courier in Reading and Berkshire?", a: "Yes. Choose ASAP Transport for urgent runs, and the job goes to available drivers near the pickup. Book 24/7." },
      { q: "Can I book haulage or lorry transport in Reading?", a: "Yes. Post your load with the weight, size and loading at both ends, and drivers with lorries can send offers or accept your fixed price." },
    ],
  },
};
