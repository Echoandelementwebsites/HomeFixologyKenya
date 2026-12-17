import { useEffect } from "react";
import { ArrowRight, BadgeCheck, CheckCircle2, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BookingBand, CallStrip, Footer, Header, Kicker, PageTitle, Process, btnLine, btnBrand, container,
} from "@/components/site/shared";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { AREAS, NEW_TAB, PHONE_HREF, SERVICES, whatsappLink } from "@/lib/site";

export default function ServicePage({ slug }: { slug: string }) {
  const page = SERVICE_PAGES[slug];
  const service = SERVICES.find((s) => s.slug === slug)!;

  useEffect(() => {
    document.title = page.title;
  }, [page.title]);

  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <Header />
      <main>
        <PageTitle heading={page.h1} lead={page.lead} crumb={service.name} image={service.image} />

        <div className={`${container} grid gap-10 py-16 lg:grid-cols-[300px_1fr]`}>
          <aside className="order-2 space-y-3 lg:order-1">
            <nav aria-label="Services" className="space-y-3">
              {SERVICES.map((s) => (
                <a
                  key={s.slug}
                  href={`/${s.slug}/`}
                  aria-current={s.slug === slug ? "page" : undefined}
                  className={`flex items-center justify-between rounded-md px-5 py-4 font-bold ${
                    s.slug === slug ? "bg-ink text-white" : "bg-mist hover:bg-highlight"
                  }`}
                >
                  {s.name}<ArrowRight size={16} />
                </a>
              ))}
            </nav>
            <div className="rounded-md bg-ink-soft p-8 text-center text-white">
              <p className="mb-3 text-2xl font-extrabold">Need help now?</p>
              <p className="mb-6 text-white/70">Tell us what has happened and where you are.</p>
              <div className="flex flex-col gap-3">
                <a href={whatsappLink(service.name)} {...NEW_TAB} className={btnBrand}><FaWhatsapp size={18} />WhatsApp Us</a>
                <a href={PHONE_HREF} className={btnLine}><Phone size={16} />Call Now</a>
              </div>
            </div>
          </aside>

          <div className="order-1 lg:order-2">
            <img src={service.image} alt={service.alt} className="mb-10 h-72 w-full rounded-md object-cover md:h-[420px]" />
            <div className="mb-10 space-y-4 leading-relaxed text-slate-700">
              {page.intro.map((p) => <p key={p}>{p}</p>)}
            </div>

            <Kicker>What we do</Kicker>
            <h2 className="mb-6 text-3xl font-extrabold">{service.name}: common jobs</h2>
            <div className="mb-12 grid gap-2 sm:grid-cols-2">
              {page.problems.map((p) => (
                <article key={p.title} className="bg-mist p-7">
                  <h3 className="mb-2 text-lg font-bold">{p.title}</h3>
                  <p className="text-slate-700">{p.text}</p>
                </article>
              ))}
            </div>

            <div className="mb-12 grid md:grid-cols-2">
              <div className="bg-highlight p-8">
                <h2 className="mb-4 text-2xl font-extrabold">{page.checksTitle}</h2>
                <ul className="space-y-3">
                  {page.checks.map((c) => (
                    <li key={c} className="flex gap-3"><CheckCircle2 size={18} className="mt-1 shrink-0" />{c}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-ink p-8 text-white">
                <BadgeCheck size={44} strokeWidth={1.2} className="mb-4 text-highlight" />
                <h2 className="mb-3 text-2xl font-extrabold">90-day warranty</h2>
                <p className="mb-4 text-white/80">Our work carries a 90-day warranty on parts and labour. Same-day service is available.</p>
                <p className="text-sm text-white/60">We cover {AREAS.join(", ")} and more of Nairobi.</p>
              </div>
            </div>

            <h2 className="mb-4 text-3xl font-extrabold">Questions about {service.name.toLowerCase()}</h2>
            <Accordion type="single" collapsible>
              {page.faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="text-left text-base font-bold">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-base text-slate-600">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        <BookingBand initial={service.name} />
        <Process />
        <CallStrip />
      </main>
      <Footer />
    </div>
  );
}
