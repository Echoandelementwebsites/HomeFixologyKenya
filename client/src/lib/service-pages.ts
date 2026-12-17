import { INDEPENDENT_NOTE, SERVICES } from "@/lib/site";

export const SITE_URL = "https://www.homeandofficefixology.co.ke";

type Item = { title: string; text: string };

export type ServicePageContent = {
  title: string;
  description: string;
  h1: string;
  lead: string;
  intro: string[];
  problems: Item[];
  checksTitle: string;
  checks: string[];
  faqs: { q: string; a: string }[];
};

const BRANDS = "Samsung, LG, Ramtons, Hisense, Mika, Von, Bruhm, Beko and Bosch";

export const SERVICE_PAGES: Record<string, ServicePageContent> = {
  "washing-machine-repair-nairobi": {
    title: "Washing Machine Repair Nairobi | Home & Office Fixology",
    description:
      "Washing machine repair in Nairobi for front and top loaders that won't spin, drain or start. 90-day warranty on parts and labour. WhatsApp us your fault.",
    h1: "Washing Machine Repair in Nairobi",
    lead: "Front loaders and top loaders that will not spin, drain, fill or start.",
    intro: [
      "A washing machine usually tells you what is wrong: water left in the drum, a spin that never gets up to speed, a door that stays locked or a code on the display. Send us that detail, with the brand and model, and we can prepare before we see the machine.",
      `We work on all major brands, including ${BRANDS}. ${INDEPENDENT_NOTE}`,
    ],
    problems: [
      { title: "Not draining", text: "Water stays in the drum. Common causes are a blocked filter or hose, or a failed drain pump." },
      { title: "Not spinning", text: "Clothes come out soaking. The load balance, drive belt, motor or door lock may be at fault." },
      { title: "Not starting", text: "No lights or no response to the programme. We check the power supply, door switch and control board." },
      { title: "Leaking or shaking", text: "Water on the floor or a machine that walks. Seals, hoses, levelling and suspension are the first places to look." },
    ],
    checksTitle: "Check these before you call",
    checks: [
      "The socket has power and the plug is firmly in.",
      "The water tap is open and the inlet hose is not kinked.",
      "The door or lid is fully closed.",
      "The drum is not overloaded or bunched to one side.",
    ],
    faqs: [
      { q: "Do you repair both front load and top load washing machines?", a: "Yes. Tell us which you have, with the brand and model, when you message us." },
      { q: "What should I send when booking?", a: "The brand, model, what the machine does or does not do, any error code, and your area in Nairobi. A photo of the model label helps." },
      { q: "Is the repair covered by a warranty?", a: "Yes. Our work carries a 90-day warranty on parts and labour." },
    ],
  },
  "fridge-repair-nairobi": {
    title: "Fridge Repair Nairobi | Home & Office Fixology",
    description:
      "Fridge repair in Nairobi for fridges not cooling, over-freezing or tripping the power. 90-day warranty on parts and labour. WhatsApp a fridge technician.",
    h1: "Fridge Repair in Nairobi",
    lead: "Looking for a fundi wa fridge? We repair fridges that have stopped cooling, ice up or trip the power.",
    intro: [
      "A fridge fault is urgent because food spoils while you wait. Tell us whether the light comes on, whether you can hear the compressor and whether the freezer section is still cold. Those three answers narrow the problem quickly.",
      `We work on all major brands, including ${BRANDS}. ${INDEPENDENT_NOTE}`,
    ],
    problems: [
      { title: "Not cooling", text: "Warm inside although the light is on. The thermostat, fan, compressor or cooling circuit may be at fault." },
      { title: "Freezing food", text: "Items in the fridge section turn to ice, often a temperature control or sensor problem." },
      { title: "Ice build-up", text: "Thick frost in the freezer usually points to the defrost system or a door seal that leaks air." },
      { title: "Tripping the power", text: "The breaker goes when the fridge starts. Unplug it and have the electrical parts tested." },
    ],
    checksTitle: "Check these before you call",
    checks: [
      "The socket works and the voltage guard, if you use one, is not holding the power off.",
      "The temperature dial has not been turned down or off.",
      "The door closes fully and the seal is not torn.",
      "There is space around the back for air to move. Never chip ice off with a knife.",
    ],
    faqs: [
      { q: "My fridge is running but not cooling. What should I do?", a: "Keep the door shut, move food that can spoil, and message us with the brand, model and what you hear from the compressor." },
      { q: "Can I keep using a fridge that trips the power?", a: "No. Unplug it and leave it off until it has been checked." },
      { q: "Is the repair covered by a warranty?", a: "Yes. Our work carries a 90-day warranty on parts and labour." },
    ],
  },
  "generator-repair-nairobi": {
    title: "Generator Repair Nairobi | Home & Office Fixology",
    description:
      "Generator repair and servicing in Nairobi: engine, alternator and control panel faults for home and office backup power. WhatsApp us the details.",
    h1: "Generator Repair and Servicing in Nairobi",
    lead: "Engine, alternator and control panel repairs, and maintenance for backup power.",
    intro: [
      "A backup generator is only noticed when the mains fails, which is the worst time to find that it will not start. Regular servicing finds flat batteries, stale fuel and worn parts before an outage does.",
      "When you message us, send the make, the rating in kVA if you know it, whether it runs on diesel or petrol, and what happens when you try to start it.",
    ],
    problems: [
      { title: "Will not start", text: "The battery, starter, fuel supply or a safety cut-out can each stop an engine from turning over or firing." },
      { title: "Runs but no power", text: "The engine sounds normal and nothing is live. The alternator, voltage regulator or breaker needs testing." },
      { title: "Stops or surges", text: "Cutting out under load or an uneven engine note often traces to fuel, filters or overload." },
      { title: "Control panel warnings", text: "Fault lamps and codes for oil pressure, temperature or charging should be diagnosed before restarting." },
    ],
    checksTitle: "Check these safely before you call",
    checks: [
      "Never run a generator indoors or in an enclosed space. The fumes can kill.",
      "There is fuel in the tank and the fuel valve is open.",
      "The emergency stop button is released.",
      "Note any warning lamp or code on the panel, and do not bypass it.",
    ],
    faqs: [
      { q: "Do you service generators as well as repair them?", a: "Yes. We handle maintenance and servicing as well as engine, alternator and control panel faults." },
      { q: "Do you work on office generators?", a: "Yes. We serve homes and offices in Nairobi." },
      { q: "Is the work covered by a warranty?", a: "Yes. Our work carries a 90-day warranty on parts and labour." },
    ],
  },
  "solar-installation-nairobi": {
    title: "Solar Installation Nairobi | Home & Office Fixology",
    description:
      "Solar installation in Nairobi: panels, battery backup and inverters for homes and offices, with setup and maintenance. WhatsApp us your requirements.",
    h1: "Solar Installation in Nairobi",
    lead: "Solar panels, battery backup and inverter setup for homes and offices.",
    intro: [
      "A solar system should be sized to what you actually need to run. Start by listing the appliances you want powered, how many hours a day you use them and whether you need them during a blackout.",
      "Send us that list, your area and a photo of your roof and consumer unit. It gives the conversation about panels, batteries and inverter size a sound starting point. We also maintain inverter systems.",
    ],
    problems: [
      { title: "Panel installation", text: "Mounting and connecting panels for a home or office roof." },
      { title: "Battery backup", text: "Storage so that chosen circuits stay on when the mains goes off." },
      { title: "Inverter setup", text: "Setting up the inverter to work with your panels, batteries and mains supply." },
      { title: "Maintenance", text: "Checking inverters and batteries when backup time drops or the system shows a fault." },
    ],
    checksTitle: "Have this ready when you message us",
    checks: [
      "The appliances you want to run, and for how long.",
      "A recent electricity bill or token usage.",
      "Photos of the roof and of your consumer unit.",
      "For an existing system, the inverter model and any error code. Do not open the battery or inverter.",
    ],
    faqs: [
      { q: "What size solar system do I need?", a: "It depends on what you run and for how long. Send us your appliance list and usage so it can be worked out for your property." },
      { q: "Do you maintain systems that are already installed?", a: "We set up and maintain inverters. Tell us the model and the problem you are seeing." },
      { q: "Is the work covered by a warranty?", a: "Our work carries a 90-day warranty on parts and labour. Ask us about the manufacturer's warranty on panels, batteries and inverters." },
    ],
  },
  "ac-repair-nairobi": {
    title: "AC Repair & Installation Nairobi | Home & Office Fixology",
    description:
      "AC repair, installation and maintenance in Nairobi for homes and offices: not cooling, leaking or noisy units. WhatsApp us the fault and your area.",
    h1: "AC Repair and Installation in Nairobi",
    lead: "Air conditioner installation, repair and regular maintenance.",
    intro: [
      "Air conditioners lose performance gradually, so a unit can run for months while cooling less and less. Blocked filters and coils are a frequent reason, and regular maintenance deals with them.",
      "For a repair, tell us the brand, the type of unit and what has changed. For a new installation, send the room size and photos of where the indoor and outdoor units could go.",
    ],
    problems: [
      { title: "Not cooling", text: "Air moves but the room stays warm. Filters, coils, the compressor or the refrigerant circuit need checking." },
      { title: "Water leaking indoors", text: "Often a blocked or badly sloped drain line." },
      { title: "Noise or smell", text: "Rattling points to loose parts or the fan. A musty smell usually means the unit needs cleaning." },
      { title: "Controls not responding", text: "Temperature control problems can come from the remote, a sensor or the control board." },
    ],
    checksTitle: "Check these before you call",
    checks: [
      "The remote is set to cool, with a temperature below the room temperature.",
      "The remote batteries are good.",
      "The indoor filters are not clogged with dust.",
      "Nothing is blocking the outdoor unit.",
    ],
    faqs: [
      { q: "Do you install new air conditioners?", a: "Yes. We install, repair and maintain AC units for homes and offices." },
      { q: "How often should an AC be serviced?", a: "It depends on how much it runs and how dusty the space is. Offices that run units all day need it more often than an occasionally used bedroom." },
      { q: "Is the work covered by a warranty?", a: "Yes. Our work carries a 90-day warranty on parts and labour." },
    ],
  },
};

/** Head metadata and structured data for one service page, used at build time and in the browser. */
export function serviceMeta(slug: string) {
  const page = SERVICE_PAGES[slug];
  const service = SERVICES.find((s) => s.slug === slug)!;
  const url = `${SITE_URL}/${slug}/`;
  return {
    path: `/${slug}/`,
    title: page.title,
    description: page.description,
    url,
    image: `${SITE_URL}${service.image}`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: page.h1,
          serviceType: service.name,
          areaServed: "Nairobi",
          url,
          provider: {
            "@type": "LocalBusiness",
            name: "Home & Office Fixology",
            telephone: "+254 768 028 298",
            url: SITE_URL,
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: page.h1, item: url },
          ],
        },
      ],
    },
  };
}

export const AREAS_PAGE = {
  h1: "Areas We Cover in Nairobi",
  title: "Areas We Cover in Nairobi | Home & Office Fixology",
  description:
    "Appliance repair in Westlands, Karen, Kilimani, Lavington, Runda, Kileleshwa, Parklands, South B and C, Kasarani and more of Nairobi. See our coverage map.",
};

export function areasMeta() {
  const url = `${SITE_URL}/areas/`;
  return {
    path: "/areas/",
    title: AREAS_PAGE.title,
    description: AREAS_PAGE.description,
    url,
    image: `${SITE_URL}/images/solar.jpg`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: AREAS_PAGE.h1, item: url },
      ],
    },
  };
}
