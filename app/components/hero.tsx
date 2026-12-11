"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { profile } from "../data";
import { ArrowDown, Chat, Download, GitHub, LinkedIn, Mail, MapPin, Phone } from "./icons";
import { FloatingBadges, TerminalCard } from "./graphics";
import { RoleRotator } from "./motion";

const ease = [0.22, 1, 0.36, 1] as const;

// Small helper: fade + rise in, after a delay
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export function Hero() {
  const contacts = [
    { href: profile.socials.github, icon: GitHub, label: "GitHub" },
    { href: profile.socials.linkedin, icon: LinkedIn, label: "LinkedIn" },
    { href: profile.emailHref, icon: Mail, label: "Email" },
    { href: profile.whatsapp, icon: Chat, label: "WhatsApp" },
    { href: profile.phoneHref, icon: Phone, label: "Call" },
  ];

  return (
    <section id="top" className="mx-auto flex min-h-[100svh] max-w-6xl items-center px-5 pb-16 pt-28">
      <div className="grid w-full items-center gap-14 lg:grid-cols-12">
        {/* ---- Left: who I am ---- */}
        <div className="lg:col-span-7">
          <motion.div
            {...fadeUp(0.1)}
            className="inline-flex items-center gap-2.5 border border-line px-3.5 py-1.5 text-sm text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.p {...fadeUp(0.2)} className="kicker mt-8 text-accent">
            Hello, I&apos;m
          </motion.p>

          {/* Name on one line */}
          <h1 className="mt-2 overflow-hidden pb-2 font-serif text-[clamp(3.2rem,8.5vw,6.6rem)] leading-[1] tracking-[-0.02em]">
            <motion.span
              className="block whitespace-nowrap"
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1, delay: 0.25, ease }}
            >
              {profile.name}
            </motion.span>
          </h1>

          <motion.p {...fadeUp(0.45)} className="mt-3 text-xl font-medium text-accent sm:text-2xl">
            <RoleRotator roles={profile.roles} />
          </motion.p>

          <motion.p {...fadeUp(0.6)} className="mt-7 max-w-xl text-2xl font-medium leading-snug sm:text-[1.7rem]">
            {profile.headline}
          </motion.p>

          <motion.p {...fadeUp(0.7)} className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          <motion.div {...fadeUp(0.85)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group inline-flex items-center gap-2 px-6 py-3.5 font-medium">
              View my work
              <ArrowDown width={17} height={17} className="transition group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 border border-fg px-6 py-3.5 font-medium transition hover:bg-fg hover:text-bg"
            >
              <Download width={17} height={17} />
              Download CV
            </a>
          </motion.div>

          <motion.div {...fadeUp(1)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-2">
              {contacts.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid h-11 w-11 place-items-center border border-line text-fg transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <Icon width={18} height={18} />
                </a>
              ))}
            </div>
            <span className="flex items-center gap-1.5 text-sm text-muted">
              <MapPin width={16} height={16} /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* ---- Right: photo ---- */}
        <motion.figure
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
        >
          {/* Animated extras around the photo */}
          <FloatingBadges />
          <TerminalCard className="absolute -left-16 bottom-28 z-20 hidden md:block" />

          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.3, delay: 0.4, ease }}
            className="group relative aspect-[4/5] overflow-hidden border border-line"
          >
            <motion.div
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, delay: 0.4, ease }}
              className="absolute inset-0"
            >
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 24rem, 40vw"
                className="cover-photo object-cover object-top grayscale transition duration-700 group-hover:grayscale-0"
              />
            </motion.div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-5 pt-16 text-white">
              <p className="text-sm opacity-80">Software Engineer</p>
              <p className="font-serif text-2xl">ZEDTEX LLC · USA</p>
            </div>
          </motion.div>

          {/* Key facts under the photo */}
          <motion.ul {...fadeUp(1.1)} className="mt-4 grid grid-cols-3 border border-line text-center text-sm">
            {[
              ["Java", "REST APIs"],
              ["5", "Microservices"],
              ["RAG", "AI Systems"],
            ].map(([big, small], i) => (
              <li key={small} className={`px-2 py-3 ${i > 0 ? "border-l border-line" : ""}`}>
                <p className="font-serif text-2xl leading-none text-accent">{big}</p>
                <p className="mt-1 text-muted">{small}</p>
              </li>
            ))}
          </motion.ul>
        </motion.figure>
      </div>
    </section>
  );
}
