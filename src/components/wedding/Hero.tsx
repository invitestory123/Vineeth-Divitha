import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
const heroArch = "https://media.invitestory.in/sage-parchment/src/assets/hero-arch.jpg";
import { invitation } from "@/config/invitation";
import { AuroraBackdrop } from "./AuroraBackdrop";
import { useOpened } from "./OpenGate";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const { couple, invite, event, venue } = invitation;
  const opened = useOpened();

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-parchment"
    >
      <AuroraBackdrop />

      <motion.div style={{ y: imgY }} className="absolute -top-10 inset-x-0 bottom-0">
        <img
          src={heroArch}
          alt="Illustrated Mughal arch with an Indian bride and groom surrounded by lotus flowers"
          width={1024}
          height={1536}
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pine/25 via-transparent via-35% to-parchment" />
      </motion.div>

      {/* Tall bottom gradient to guarantee seamless transition and crisp legibility */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[62%] min-h-[380px] bg-gradient-to-t from-parchment via-parchment/95 via-65% to-transparent" />

      <motion.div
        style={{ y: textY }}
        className="relative z-20 mt-auto w-full px-5 pt-16 pb-6 text-center"
      >
        <div className="mx-auto max-w-xl rounded-t-[3.5rem] border border-gold/35 bg-parchment/88 px-4 pt-8 pb-7 shadow-[0_24px_60px_-30px_var(--color-ink)] backdrop-blur-[4px] sm:px-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={opened ? { opacity: 1, y: 0 } : false}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-[0.7rem] font-medium tracking-[0.34em] text-ink/85 uppercase"
          >
            {invite.kicker}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={opened ? { opacity: 1, y: 0 } : false}
            transition={{ duration: 1.4, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-4 whitespace-nowrap font-script text-[2.2rem] leading-tight font-normal text-pine sm:text-5xl"
          >
            {couple.groomShort}
            <span className="mx-2 inline-block font-display text-lg lowercase italic champagne-gold-text sm:mx-3 sm:text-2xl">
              weds
            </span>
            {couple.brideShort}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={opened ? { opacity: 1, scaleX: 1 } : false}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="mx-auto mt-5 w-52 gold-rule"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={opened ? { opacity: 1 } : false}
            transition={{ duration: 1, delay: 1 }}
            className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink/90"
          >
            {invite.line}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={opened ? { opacity: 1 } : false}
            transition={{ duration: 1, delay: 1.15 }}
            className="mt-3 whitespace-nowrap font-display text-[1.45rem] font-semibold tracking-[0.12em] champagne-gold-text sm:text-3xl sm:tracking-[0.18em]"
          >
            {event.heroDateLabel}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={opened ? { opacity: 1 } : false}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-2 text-[0.72rem] font-medium tracking-[0.24em] text-ink/85 uppercase"
          >
            Bengaluru · {venue.name} &amp; King&apos;s Court
          </motion.p>
        </div>
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative z-20 pb-6 text-center">
        <span className="text-[0.6rem] tracking-[0.3em] text-ink/70 uppercase">scroll</span>
        <motion.div
          animate={{ scaleY: [0.2, 1, 0.2], originY: 0 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mt-2 h-8 w-px bg-gold"
        />
      </motion.div>
    </section>
  );
}
