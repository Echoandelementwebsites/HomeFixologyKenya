import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Bolt, CheckCircle2, Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  ADDRESS, EMAIL, HOURS, NEW_TAB, PHONE, PHONE_HREF, SERVICES, whatsappLink,
} from "@/lib/site";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/areas/", label: "Areas" },
  { href: "/#about", label: "About" },
  { href: "/#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export const container = "mx-auto w-full max-w-[1320px] px-5";
export const btn =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors";
export const btnBrand = `${btn} bg-brand text-white hover:bg-brand-dark`;
export const btnLine = `${btn} border border-white/40 text-white hover:bg-white hover:text-ink`;

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] opacity-80">
      <span aria-hidden className="h-px w-12 bg-current" />
      {children}
    </p>
  );
}

function Logo() {
  return (
    <a href="/" className="flex items-center gap-2 text-lg font-extrabold text-white sm:text-xl">
      <Bolt className="shrink-0 text-highlight" size={26} />
      Home &amp; Office Fixology
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors ${
        scrolled || open ? "bg-ink shadow-lg" : "bg-transparent"
      }`}
    >
      {!scrolled && (
        <div className="hidden bg-ink/60 text-xs md:block">
          <div className={`${container} flex items-center justify-between`}>
            <div className="flex gap-10 py-2">
              <span className="flex items-center gap-2"><MapPin size={14} className="text-highlight" />{ADDRESS}, Nairobi</span>
              <span className="flex items-center gap-2"><Clock size={14} className="text-highlight" />Mon - Fri 8:00 - 18:00, Sat 12:00 - 16:00</span>
            </div>
            <a href={whatsappLink()} {...NEW_TAB} className="self-stretch bg-brand px-5 py-2 font-bold hover:bg-brand-dark">
              Book a Repair
            </a>
          </div>
        </div>
      )}
      <div className={`${container} flex h-20 items-center justify-between gap-4`}>
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-bold hover:text-highlight">{n.label}</a>
          ))}
        </nav>
        <a href={PHONE_HREF} className="hidden items-center gap-2 text-sm font-bold hover:text-highlight lg:flex">
          <Phone size={16} className="text-highlight" />{PHONE}
        </a>
        <button
          type="button"
          className="p-2 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className={`${container} flex flex-col pb-4 lg:hidden`}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-t border-white/10 py-3 font-bold">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function BookingBand({ initial = "" }: { initial?: string }) {
  const [service, setService] = useState(initial);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.open(whatsappLink(service || undefined), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-ink py-12 text-white">
      <form onSubmit={submit} className={`${container} grid items-center gap-5 lg:grid-cols-[1fr_2fr_auto] lg:gap-10`}>
        <h2 className="text-2xl font-extrabold">Book Your Repair</h2>
        <select
          aria-label="What needs fixing?"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full border-b border-white/30 bg-ink py-3 text-lg text-white focus:border-highlight focus:outline-none"
        >
          <option value="">What needs fixing?</option>
          {SERVICES.map((s) => <option key={s.name}>{s.name}</option>)}
        </select>
        <button type="submit" className={`${btnBrand} lg:px-10`}><FaWhatsapp size={18} />Send on WhatsApp</button>
      </form>
    </section>
  );
}

export function PageTitle({ heading, lead, crumb, image }: { heading: string; lead: string; crumb: string; image: string }) {
  return (
    <section className="relative bg-ink text-center text-white">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className={`${container} relative pb-14 pt-36 md:pt-44`}>
        <h1 className="mx-auto mb-4 max-w-3xl text-4xl font-extrabold tracking-tight lg:text-5xl">{heading}</h1>
        <p className="mx-auto max-w-2xl text-white/80">{lead}</p>
      </div>
      <nav aria-label="Breadcrumb" className="relative border-t border-white/10 py-3 text-xs">
        <a href="/" className="hover:text-highlight">Home</a>
        <span aria-hidden className="mx-3 text-white/40">&gt;</span>
        <span aria-current="page" className="text-highlight">{crumb}</span>
      </nav>
    </section>
  );
}

export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mx-auto mb-12 flex max-w-lg flex-col items-center text-center">
      <Kicker>{kicker}</Kicker>
      <h2 className="text-3xl font-extrabold leading-tight lg:text-4xl">{title}</h2>
    </div>
  );
}

const STEPS = [
  { title: "Call or WhatsApp", text: "Describe your appliance issue." },
  { title: "Schedule", text: "Choose a convenient time slot." },
  { title: "Repair", text: "Expert diagnosis and fix." },
  { title: "Warranty", text: "90-day service guarantee." },
];

export function Process() {
  return (
    <section className="bg-ink-soft py-20 text-white">
      <div className={container}>
        <SectionTitle kicker="How it works" title="How to book a repair" />
        <ol className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="bg-ink-soft p-8">
              <span className="mb-6 grid h-12 w-12 place-items-center rounded-full bg-highlight font-extrabold text-ink">{i + 1}</span>
              <h3 className="mb-2 text-xl font-bold">{s.title}</h3>
              <p className="text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CallStrip() {
  return (
    <section className="bg-highlight py-10 text-ink">
      <div className={`${container} flex flex-col items-start justify-between gap-5 md:flex-row md:items-center`}>
        <h2 className="flex items-center gap-3 text-2xl font-extrabold">
          <CheckCircle2 className="shrink-0" />Appliance repair in Nairobi with a 90-day warranty
        </h2>
        <a href={whatsappLink()} {...NEW_TAB} className={btnBrand}><FaWhatsapp size={18} />Book a Repair</a>
      </div>
    </section>
  );
}

export function Footer() {
  const heading = "mb-5 text-lg font-bold text-white";
  return (
    <footer id="contact" className="bg-ink text-white/70">
      <div className={`${container} grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]`}>
        <div>
          <Logo />
          <p className="mt-5 leading-relaxed">
            Washing machine, fridge, generator, solar and air conditioning services for homes and
            offices in Nairobi.
          </p>
        </div>
        <div>
          <h2 className={heading}>Company</h2>
          <ul className="space-y-2">
            {NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-highlight">{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h2 className={heading}>Our Services</h2>
          <ul className="space-y-2">
            {SERVICES.map((s) => (
              <li key={s.name}><a href={`/${s.slug}/`} className="hover:text-highlight">{s.name}</a></li>
            ))}
          </ul>
        </div>
        <address className="space-y-5 not-italic">
          <div>
            <p className="flex items-center gap-2 font-bold text-white"><Clock size={16} className="text-highlight" />We're Open</p>
            {HOURS.map((h) => (
              <p key={h.days} className="flex justify-between gap-4"><span>{h.days}</span><span>{h.time}</span></p>
            ))}
          </div>
          <div>
            <p className="flex items-center gap-2 font-bold text-white"><MapPin size={16} className="text-highlight" />Our Location</p>
            <p>{ADDRESS}, Nairobi</p>
          </div>
          <div>
            <p className="flex items-center gap-2 font-bold text-white"><Phone size={16} className="text-highlight" />Call Us</p>
            <a href={PHONE_HREF} className="block hover:text-highlight">{PHONE}</a>
            <a href={whatsappLink()} {...NEW_TAB} className="mt-1 flex items-center gap-2 hover:text-highlight"><FaWhatsapp size={16} />Chat on WhatsApp</a>
          </div>
          <div>
            <p className="flex items-center gap-2 font-bold text-white"><Mail size={16} className="text-highlight" />Email Us</p>
            <a href={`mailto:${EMAIL}`} className="break-all hover:text-highlight">{EMAIL}</a>
          </div>
        </address>
      </div>
      <p className={`${container} border-t border-white/10 py-6 text-sm`}>
        &copy; {new Date().getFullYear()} Home &amp; Office Fixology. All rights reserved.
        Brand names belong to their owners; we are an independent repairer.
      </p>
    </footer>
  );
}
