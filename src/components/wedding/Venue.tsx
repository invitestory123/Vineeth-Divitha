import { MapPin, Navigation } from "lucide-react";
const mapPreview = "https://media.invitestory.in/sage-parchment/src/assets/map-preview.jpg";
import { invitation } from "@/config/invitation";
import { directionsUrl, mapsUrl } from "@/lib/wedding";
import { Reveal } from "./Reveal";

export function Venue() {
  const { venues } = invitation;

  return (
    <section className="px-5 py-16">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl tracking-[0.14em] text-pine uppercase">The Venues</h2>
        <div className="mx-auto mt-4 w-24 gold-rule" />

        <a
          href={mapsUrl(venues[0])}
          target="_blank"
          rel="noreferrer"
          className="group mx-auto mt-8 block max-w-lg overflow-hidden rounded-t-[3rem] border border-gold/50 shadow-[0_24px_50px_-40px_var(--color-ink)]"
        >
          <div className="relative">
            <img
              src={mapPreview}
              alt="Illustrated map preview for the Bengaluru wedding and reception venues"
              loading="lazy"
              width={1200}
              height={800}
              className="h-52 w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105 sm:h-60"
            />
            <span className="absolute inset-0 bg-pine/0 transition-colors group-hover:bg-pine/10" />
            <span className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-parchment/90 px-4 py-2 text-[0.6rem] tracking-[0.24em] text-ink/80 uppercase">
              <Navigation className="size-3.5 text-gold" aria-hidden />
              Bengaluru · Three Venues
            </span>
          </div>
        </a>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {venues.map((v) => (
            <div
              key={v.id}
              className="flex flex-col items-center rounded-t-[2.6rem] border border-gold/45 bg-parchment-deep/50 px-6 py-7 text-center shadow-[0_18px_40px_-32px_var(--color-ink)]"
            >
              <span className="inline-flex items-center gap-1.5 text-[0.6rem] tracking-[0.3em] text-gold uppercase">
                <MapPin className="size-3.5" aria-hidden />
                {v.role}
              </span>
              <p className="mt-2 text-xs tracking-[0.14em] text-ink/60 uppercase">{v.eventDate}</p>
              <h3 className="mt-3 font-display text-2xl text-pine">{v.name}</h3>
              <p className="mt-2 text-sm text-ink/70">{v.address}</p>

              <div className="mt-auto pt-6">
                <a
                  href={directionsUrl(v)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-2.5 text-[0.65rem] tracking-[0.24em] text-ink/80 uppercase transition-colors hover:bg-gold/10 active:scale-95"
                >
                  Get directions
                </a>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
