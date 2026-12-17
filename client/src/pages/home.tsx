import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { BadgeCheck, CheckCircle2, Headset, Phone, Plus, Power, Refrigerator, Sun, WashingMachine, Wind } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  BookingBand, CallStrip, Footer, Header, Kicker, Process, SectionTitle,
  btnLine, btnBrand, container,
} from "@/components/site/shared";
import {
  ADDRESS, AREAS, FAQS, NEW_TAB, PHONE, PHONE_HREF, SERVICES, whatsappLink,
} from "@/lib/site";

// Same order as SERVICES.
const ICONS = [WashingMachine, Refrigerator, Power, Sun, Wind];

const REASONS = [
  { title: "All Major Brands", text: "Homes and offices" },
  { title: "Fast Response", text: "Same-day service available" },
  { title: "Warranty Guarantee", text: "90-day parts & labour" },
  { title: "Transparent Pricing", text: "No hidden fees" },
];

function Hero() {
  return (
    <section className="relative flex min-h-[600px] items-center bg-ink text-white lg:h-[88vh] lg:max-h-[900px]">
      {/* Mirrored so the technician sits clear of the left-hand headline. */}
      <img
        src="/images/hero-technician.jpg"
        srcSet="/images/hero-technician-900.webp 900w, /images/hero-technician-1400.webp 1400w, /images/hero-technician-2200.webp 2200w"
        sizes="100vw"
        alt="Repair technician with a tool box working in a kitchen"
        className="absolute inset-0 h-full w-full -scale-x-100 object-cover object-[35%_0]"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10" />
      <div className={`${container} relative pb-16 pt-32`}>
        <div className="max-w-xl">
          <Kicker>Washing machines, fridges, generators, solar &amp; AC</Kicker>
          <h1 className="mb-8 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            Appliance Repair <span className="text-white/60">in Nairobi</span> for{" "}
            <span className="text-white/60">Homes</span> and Offices
          </h1>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink()} {...NEW_TAB} className={btnBrand}><FaWhatsapp size={18} />Book a Repair</a>
            <a href={PHONE_HREF} className={btnLine}><Phone size={16} />Call Now</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlusLink({ href, label, dark }: { href: string; label: string; dark?: boolean }) {
  return (
    <a
      href={href}
      {...(href.startsWith("https:") ? NEW_TAB : {})}
      aria-label={label}
      className={`mt-auto grid h-9 w-9 place-items-center rounded-full border transition-colors ${
        dark ? "border-ink/50 hover:bg-ink hover:text-white" : "border-white/50 hover:bg-highlight hover:text-ink"
      }`}
    >
      <Plus size={16} />
    </a>
  );
}

function Services() {
  return (
    <section id="services" className="bg-ink-soft text-white">
      <h2 className="sr-only">Appliance repair services in Nairobi</h2>
      <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[i];
          return (
            <article key={s.name} className="relative flex flex-col items-start bg-ink-soft p-10">
              <span aria-hidden className="absolute right-10 top-10 text-2xl font-extrabold opacity-50">0{i + 1}</span>
              <Icon size={56} strokeWidth={1} className="mb-5 text-highlight" />
              <h3 className="mb-3 text-xl font-bold">{s.name}</h3>
              <p className="mb-6 text-white/70">{s.summary}</p>
              <PlusLink href={`/${s.slug}/`} label={`${s.name} in Nairobi`} />
            </article>
          );
        })}
        <article className="flex flex-col items-start bg-highlight p-10 text-ink">
          <Headset size={56} strokeWidth={1} className="mb-5" />
          <h3 className="mb-3 text-xl font-bold">Contact Us</h3>
          <p className="mb-6">
            {ADDRESS}, Nairobi<br />
            Mon - Fri 8:00 - 18:00, Sat 12:00 - 16:00<br />
            {PHONE}
          </p>
          <PlusLink dark href={whatsappLink()} label="Message us on WhatsApp" />
        </article>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="grid bg-white lg:grid-cols-2">
      <div className="px-5 py-20 lg:justify-self-end lg:pr-16 lg:[max-width:660px]">
        <Kicker>About us</Kicker>
        <h2 className="mb-5 text-3xl font-extrabold leading-tight lg:text-4xl">
          Your appliance repair technicians in Nairobi
        </h2>
        <p className="mb-8 leading-relaxed text-slate-600">
          With over 10 years of experience serving Nairobi, we've built our reputation on reliable
          service and honest pricing. Our technicians work on all major appliance brands from our base
          on Kingara Road, serving homes and offices across the city.
        </p>
        <ul className="mb-8 grid gap-5 sm:grid-cols-2">
          {REASONS.map((r) => (
            <li key={r.title} className="flex gap-3">
              <CheckCircle2 className="mt-0.5 shrink-0 text-brand" />
              <div>
                <h3 className="font-bold">{r.title}</h3>
                <p className="text-sm text-slate-600">{r.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <h3 className="mb-3 font-bold">Service coverage areas</h3>
        <ul className="mb-8 flex flex-wrap gap-2">
          {AREAS.map((a) => <li key={a} className="rounded-full bg-mist px-3 py-1 text-sm">{a}</li>)}
        </ul>
        <div className="flex flex-wrap items-center gap-5">
          <a href={whatsappLink()} {...NEW_TAB} className={btnBrand}><FaWhatsapp size={18} />Book a Repair</a>
          <a href="/areas/" className="font-bold text-brand underline">See the coverage map</a>
        </div>
      </div>
      <div className="relative min-h-[420px] overflow-hidden lg:rounded-bl-[60px]">
        <img
          src="/images/electrician.jpg"
          alt="Technician in a hard hat beside an electrical panel"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    </section>
  );
}

function Faults() {
  return (
    <section className="bg-white py-20">
      <div className={container}>
        <SectionTitle kicker="Issues we repair" title="Faults we fix in Nairobi homes and offices" />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.name} className="group flex flex-col bg-mist">
              <div className="relative h-60 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink/70 px-3 py-1 text-xs text-white backdrop-blur">
                  90-day warranty
                </span>
              </div>
              <div className="p-8">
                <h3 className="mb-4 border-b border-ink/30 pb-4 text-lg font-bold">
                  <a href={`/${s.slug}/`} className="hover:text-brand">{s.name} in Nairobi</a>
                </h3>
                <ul className="space-y-2 text-slate-700">
                  {s.faults.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
            </article>
          ))}
          <article className="flex flex-col items-start justify-center bg-ink p-10 text-white">
            <BadgeCheck size={48} strokeWidth={1.2} className="mb-5 text-highlight" />
            <h3 className="mb-3 text-2xl font-extrabold">Not sure what's wrong?</h3>
            <p className="mb-6 text-white/70">Describe the problem and we'll diagnose it.</p>
            <a href={PHONE_HREF} className={btnBrand}><Phone size={16} />Call Now</a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="grid bg-white lg:grid-cols-2">
      <div className="relative min-h-[360px] overflow-hidden lg:rounded-tr-[60px]">
        <img
          src="/images/solar.jpg"
          alt="Technician fitting solar panels on a roof"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />
      </div>
      <div className="w-full px-5 py-20 lg:max-w-[660px] lg:pl-16">
        <Kicker>Questions</Kicker>
        <h2 className="mb-6 text-3xl font-extrabold leading-tight lg:text-4xl">Frequently asked questions</h2>
        <Accordion type="single" collapsible>
          {FAQS.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left text-base font-bold">{f.q}</AccordionTrigger>
              <AccordionContent className="break-words text-base text-slate-600">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-white font-sans text-ink">
      <Header />
      <main>
        <Hero />
        <BookingBand />
        <Services />
        <About />
        <Faults />
        <Process />
        <Faq />
        <CallStrip />
      </main>
      <Footer />
    </div>
  );
}
