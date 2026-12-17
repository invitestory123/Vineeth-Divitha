import { CalendarPlus, Clock, MapPin, Utensils } from "lucide-react";
import jaali from "@/assets/jaali.jpg";
import { invitation } from "@/config/invitation";
import { googleCalendarUrl } from "@/lib/wedding";
import { Reveal } from "./Reveal";

export function Details() {
  const { events } = invitation;

  return (
    <section className="relative overflow-hidden px-5 py-20">
      <div
        aria-hidden
        className="absolute inset-0 opacity-25"
        style={{ backgroundImage: `url(${jaali})`, backgroundSize: "260px" }}
      />
      <div aria-hidden className="absolute inset-0 bg-parchment/70" />

      <div className="relative mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
        {events.map((ev, index) => (
          <Reveal key={ev.id} delay={index * 0.1} className="flex">
            <div className="relative flex w-full flex-col rounded-t-[9rem] border border-gold/50 bg-parchment px-7 pt-16 pb-10 text-center shadow-[0_30px_60px_-45px_var(--color-ink)] paper-grain">
              <div className="pointer-events-none absolute inset-x-3 top-3 bottom-3 rounded-t-[8.4rem] border border-gold/30" />

              <div className="mx-auto inline-flex items-center justify-center rounded-full border border-gold/55 bg-gradient-to-r from-gold-soft/25 via-parchment to-gold-soft/25 px-5 py-1.5 shadow-[0_6px_18px_-12px_var(--color-ink)]">
                <p className="text-[0.65rem] font-semibold tracking-[0.38em] champagne-gold-text uppercase">
                  {ev.label}
                </p>
              </div>
              <p className="mt-4 font-display text-4xl font-semibold tracking-[0.12em] champagne-gold-text">
                {ev.dateLabel}
              </p>
              <div className="mx-auto mt-5 w-28 gold-rule" />

              <ul className="mt-7 space-y-4 text-sm text-ink/80">
                <li className="flex items-center justify-center gap-2">
                  <Clock className="size-4 shrink-0 text-gold" aria-hidden />
                  <span>
                    {ev.dayLabel}, {ev.timeLabel}
                  </span>
                </li>
                <li className="flex items-start justify-center gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                  <span>
                    {ev.venueName}
                    <br />
                    <span className="text-ink/60">{ev.venueAddress}</span>
                  </span>
                </li>

                {ev.secondaryEvent && (
                  <li className="border-t border-gold/25 pt-4">
                    <div className="flex items-center justify-center gap-2 font-medium text-pine">
                      <Utensils className="size-4 shrink-0 text-gold" aria-hidden />
                      <span>
                        {ev.secondaryEvent.label} · {ev.secondaryEvent.timeLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink/80">
                      {ev.secondaryEvent.venueName}
                      <br />
                      <span className="text-ink/60">{ev.secondaryEvent.venueAddress}</span>
                    </p>
                  </li>
                )}
              </ul>

              <p className="mt-6 font-display text-lg italic text-ink/65">{ev.note}</p>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <a
                  href={googleCalendarUrl(ev)}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-pine px-6 py-3.5 text-[0.7rem] tracking-[0.24em] text-parchment uppercase transition-transform duration-200 active:scale-95"
                >
                  <CalendarPlus className="size-4 transition-transform group-hover:rotate-6" />
                  Add to calendar
                </a>
                <a
                  href={ev.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-gold/60 py-3 text-[0.65rem] tracking-[0.2em] text-ink/75 uppercase transition-colors hover:bg-gold/10"
                >
                  {ev.secondaryEvent ? "Wedding location" : "Reception location"}
                </a>
                {ev.secondaryEvent && (
                  <a
                    href={ev.secondaryEvent.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-gold/60 py-3 text-[0.65rem] tracking-[0.2em] text-ink/75 uppercase transition-colors hover:bg-gold/10"
                  >
                    Muhurtham lunch location
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
