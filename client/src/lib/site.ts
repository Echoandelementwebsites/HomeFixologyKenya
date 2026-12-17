export const PHONE = "+254 768 028 298";
export const PHONE_HREF = "tel:+254768028298";
export const EMAIL = "homeofficefixology@gmail.com";
export const ADDRESS = "Kingara Road, opposite Levels hotel";

export const HOURS = [
  { days: "Monday - Friday", time: "8:00 AM - 6:00 PM" },
  { days: "Saturday", time: "12:00 PM - 4:00 PM" },
  { days: "Sunday", time: "Closed" },
];

export const AREAS = [
  "Westlands", "Karen", "Kilimani", "Lavington", "Runda",
  "Kileleshwa", "Parklands", "South B/C", "Kasarani",
];

export const SERVICES = [
  {
    name: "Washing Machine Repair",
    slug: "washing-machine-repair-nairobi",
    summary: "Front and top load washers that won't spin, drain or start.",
    image: "/images/washing-machine.jpeg",
    alt: "Front-loading washing machine with its door open",
    faults: ["Drum and motor repairs", "Drainage and pump issues", "Control panel and electronics"],
  },
  {
    name: "Refrigerator Repair",
    slug: "fridge-repair-nairobi",
    summary: "Need a fundi wa fridge? We fix fridges that stop cooling, over-freeze or trip the power.",
    image: "/images/refrigerator.jpeg",
    alt: "Technician repairing the back of a refrigerator",
    faults: ["Temperature control issues", "Compressor and cooling system", "Electrical and defrost problems"],
  },
  {
    name: "Generator Repair",
    slug: "generator-repair-nairobi",
    summary: "Generator repair and servicing, so your backup power is ready.",
    image: "/images/generator.jpg",
    alt: "Diesel generator set in a workshop",
    faults: ["Engine and alternator repairs", "Control panel diagnostics", "Maintenance and servicing"],
  },
  {
    name: "Solar Installation",
    slug: "solar-installation-nairobi",
    summary: "Solar panels, batteries and inverters, installed and maintained.",
    image: "/images/solar.jpg",
    alt: "Technician installing solar panels on a roof",
    faults: ["Solar panel installation", "Battery backup systems", "Inverter setup and maintenance"],
  },
  {
    name: "Air Conditioning",
    slug: "ac-repair-nairobi",
    summary: "AC installation, repair and regular maintenance for homes and offices.",
    image: "/images/air-conditioning.jpg",
    alt: "Split air conditioner indoor and outdoor units",
    faults: ["AC installation and repair", "Temperature control issues", "Regular maintenance service"],
  },
];

export const INDEPENDENT_NOTE =
  "We are an independent repairer, not affiliated with or authorised by these manufacturers. If your appliance is still under warranty, contact the manufacturer's official service channel first.";

export const FAQS = [
  {
    q: "What do you repair and install?",
    a: "We repair washing machines, fridges, generators and air conditioners, and install and maintain solar systems, for homes and offices in Nairobi.",
  },
  {
    q: "Which appliance brands do you repair?",
    a: `All major brands, including Samsung, LG, Ramtons, Hisense, Mika, Von, Bruhm, Beko and Bosch. ${INDEPENDENT_NOTE}`,
  },
  {
    q: "Which areas do you cover?",
    a: `${AREAS.join(", ")} and many more areas across Nairobi.`,
  },
  { q: "Do you offer a warranty on repairs?", a: "Yes. Our work carries a 90-day warranty on parts and labour." },
  { q: "Do you offer same-day appliance repair?", a: "Same-day service is available. Call us to check today's slots." },
  {
    q: "How do I book a repair?",
    a: `Send us a WhatsApp message or call ${PHONE} with the appliance, your area and what is going wrong. We then agree a time that suits you.`,
  },
  { q: "How much does appliance repair cost in Nairobi?", a: "It depends on the appliance and the fault. Send us the details on WhatsApp to ask for a quote. Our pricing is transparent, with no hidden fees." },
];

/** WhatsApp chat with a pre-filled service request, optionally for one service. */
export function whatsappLink(service?: string) {
  const text = `Hello Home & Office Fixology, I would like to request ${service ?? "a repair"}.

Name:
Area in Nairobi:
Problem:
Preferred time:`;

  return `https://wa.me/${PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

/** Spread onto WhatsApp anchors so the site stays open behind the chat. */
export const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };
