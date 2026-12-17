import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import { AREA_POINTS, BASE_POINT } from "@/lib/map-points";

/** OpenStreetMap with a numbered pin per area. Leaflet needs a browser, so it loads after render. */
export default function AreaMap() {
  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: LeafletMap | undefined;
    let cancelled = false;

    Promise.all([import("leaflet"), import("leaflet/dist/leaflet.css")]).then(([{ default: L }]) => {
      if (cancelled || !element.current) return;
      map = L.map(element.current, { scrollWheelZoom: false });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        // Set explicitly: the server sends "no-referrer", and OpenStreetMap blocks tile requests without one.
        referrerPolicy: "strict-origin-when-cross-origin",
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      const pin = (label: string, colours: string) =>
        L.divIcon({
          className: "",
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          html: `<span class="grid h-7 w-7 place-items-center rounded-full border-2 border-white text-xs font-extrabold shadow-md ${colours}">${label}</span>`,
        });

      // On phones the pins sit too close to be separate tap targets; the list beside the map names them.
      const tappable = window.matchMedia("(min-width: 640px)").matches;

      AREA_POINTS.forEach((area, i) => {
        L.marker(area.at, { icon: pin(String(i + 1), "bg-ink text-white"), title: area.name, alt: area.name, interactive: tappable, keyboard: tappable })
          .bindTooltip(area.name)
          .addTo(map!);
      });
      L.marker(BASE_POINT, { icon: pin("★", "bg-highlight text-ink"), title: "Our location", alt: "Our location", zIndexOffset: 1000 })
        .bindTooltip("Our location: Kingara Road")
        .addTo(map);

      map.fitBounds([BASE_POINT, ...AREA_POINTS.map((a) => a.at)], { padding: [30, 30] });
    });

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div
      ref={element}
      role="region"
      aria-label="Map of the Nairobi areas we cover"
      className="relative z-0 h-[420px] w-full rounded-md bg-mist md:h-[560px]"
    />
  );
}
