import { useEffect } from "react";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import AreaMap from "@/components/site/area-map";
import { CallStrip, Footer, Header, Kicker, PageTitle, btnBrand, container } from "@/components/site/shared";
import { AREA_POINTS } from "@/lib/map-points";
import { AREAS_PAGE } from "@/lib/service-pages";
import { ADDRESS, HOURS, NEW_TAB, PHONE_HREF, SERVICES, whatsappLink } from "@/lib/site";

export default function AreasPage() {
  useEffect(() => {
    document.title = AREAS_PAGE.title;
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <Header />
      <main>
        <PageTitle
          heading={AREAS_PAGE.h1}
          lead="Appliance repair, generator, solar and AC services for homes and offices across the city."
          crumb="Areas"
          image="/images/solar.jpg"
        />

        <div className={`${container} grid gap-10 py-16 lg:grid-cols-[1fr_340px]`}>
          <div>
            <AreaMap />
            <p className="mt-3 text-sm text-slate-600">
              Pins mark the middle of each area, not a boundary. The star shows Kingara Road, where we are based.
            </p>
          </div>
          <div>
            <Kicker>Coverage</Kicker>
            <h2 className="mb-5 text-3xl font-extrabold">Areas we serve</h2>
            <ol className="mb-6 grid grid-cols-2 gap-2 lg:grid-cols-1">
              {AREA_POINTS.map((a, i) => (
                <li key={a.name} className="flex items-center gap-3 rounded-md bg-mist px-4 py-2 font-bold">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs text-white">{i + 1}</span>
                  {a.name}
                </li>
              ))}
            </ol>
            <p className="text-slate-700">
              We also cover many more areas across Nairobi. If yours is not listed, message us and ask.
            </p>
          </div>
        </div>

        <section className="bg-ink-soft py-16 text-white">
          <div className={`${container} grid gap-10 md:grid-cols-3`}>
            <div>
              <h2 className="mb-3 text-2xl font-extrabold">What we do in your area</h2>
              <ul className="space-y-2">
                {SERVICES.map((s) => (
                  <li key={s.slug}><a href={`/${s.slug}/`} className="hover:text-highlight">{s.name} in Nairobi</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-2xl font-extrabold">When we work</h2>
              {HOURS.map((h) => (
                <p key={h.days} className="flex justify-between gap-4 text-white/80"><span>{h.days}</span><span>{h.time}</span></p>
              ))}
              <p className="mt-3 text-white/80">Same-day service is available.</p>
            </div>
            <div>
              <h2 className="mb-3 text-2xl font-extrabold">Book a visit</h2>
              <p className="mb-5 text-white/80">Send your area, the appliance and the fault. We are at {ADDRESS}.</p>
              <div className="flex flex-wrap gap-3">
                <a href={whatsappLink()} {...NEW_TAB} className={btnBrand}><FaWhatsapp size={18} />WhatsApp Us</a>
                <a href={PHONE_HREF} className={btnBrand}><Phone size={16} />Call Now</a>
              </div>
            </div>
          </div>
        </section>
        <CallStrip />
      </main>
      <Footer />
    </div>
  );
}
