/*
  The content sections of the page.
  These run on the server (no "use client") and use the small client
  animation pieces from motion.tsx for movement.
*/
import Image from "next/image";
import {
  about,
  certificateImages,
  certifications,
  designJourney,
  education,
  exhibition,
  experience,
  focusAreas,
  previousRoles,
  profile,
  projects,
  skills,
  stats,
  teknofest,
} from "../data";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  GitHub,
  GraduationCap,
  iconMap,
  MapPin,
  type IconName,
} from "./icons";
import { CopyButton } from "./copy-button";
import { PolaroidGallery, ServiceFlow } from "./graphics";
import { LightboxPhoto, LightboxProvider, LightboxTrigger } from "./lightbox";
import {
  Counter,
  DrawnTimeline,
  ImageReveal,
  MaskLines,
  Reveal,
  Rule,
  Stagger,
  StaggerItem,
  Tilt,
} from "./motion";

/* "01 ———— ABOUT" header followed by a serif title */
function SectionHeading({ no, label, title }: { no: string; label: string; title: string }) {
  return (
    <div className="mb-12">
      <div className="kicker flex items-center gap-4 text-muted">
        <span className="text-accent">{no}</span>
        <Rule className="flex-1" />
        <span>{label}</span>
      </div>
      <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.02] tracking-[-0.01em] sm:text-5xl lg:text-6xl">
        <MaskLines lines={[title]} inView />
      </h2>
    </div>
  );
}

/* Small bordered label, e.g. a technology name */
function Chip({ children }: { children: React.ReactNode }) {
  return <span className="border border-line px-2.5 py-1 text-xs font-medium text-muted">{children}</span>;
}

/* Base look for all cards: thin border on a soft paper surface */
const card = "border border-line bg-card";

/* ---------------- Stats strip ---------------- */
export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-5">
      <Rule />
      <div className="grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className={`py-8 pr-6 ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""} ${i % 2 === 1 ? "max-md:border-l max-md:border-line max-md:pl-6" : ""}`}
          >
            <p className="font-serif text-5xl leading-none sm:text-6xl">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
      <Rule />
    </section>
  );
}

/* ---------------- About ---------------- */
export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading no="01" label="About" title="Engineering systems that are built to last." />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Story + quote */}
        <Reveal className={`${card} p-7 sm:p-9 lg:col-span-5`}>
          <p className="drop-cap text-[1.05rem] leading-relaxed">{about.bio[0]}</p>
          <p className="mt-4 leading-relaxed text-muted">{about.bio[1]}</p>
          <blockquote className="mt-8 border-l-2 border-accent pl-5 font-serif text-2xl italic leading-snug">
            “{about.quote}”
          </blockquote>
        </Reveal>

        <div className="grid gap-6 lg:col-span-7">
          {/* At a glance */}
          <Reveal delay={0.08} className={`${card} p-7`}>
            <p className="kicker text-accent">At a glance</p>
            <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.label} className="border-l border-line pl-4">
                  <dt className="text-xs uppercase tracking-wider text-muted">{f.label}</dt>
                  <dd className="mt-1 font-medium leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* What I focus on */}
          <div className="grid gap-6 sm:grid-cols-2">
            {focusAreas.map((f, i) => {
              const Icon = iconMap[f.icon as IconName];
              return (
                <Reveal key={f.title} delay={0.12 + i * 0.06}>
                  <div className={`${card} group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-accent`}>
                    <span className="grid h-11 w-11 place-items-center bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-bg">
                      <Icon width={20} height={20} />
                    </span>
                    <h3 className="mt-4 font-serif text-2xl">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */
export function Experience() {
  const certPhotos = certificateImages.filter((c) => experience.some((j) => j.certificate === c.src));
  return (
    <LightboxProvider photos={certPhotos}>
    <section id="experience" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading no="02" label="Experience" title="Building enterprise SaaS for a US company." />

      {experience.map((job) => (
        <Reveal key={job.company}>
          <article className={`${card} overflow-hidden`}>
            {/* Header */}
            <header className="flex flex-wrap items-start gap-5 border-b border-line p-7 sm:p-9">
              <span className="grid h-14 w-14 shrink-0 place-items-center bg-primary font-serif text-3xl text-on-primary">
                {job.company[0]}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-3xl leading-tight sm:text-4xl">{job.role}</h3>
                <p className="mt-1 text-lg">
                  <span className="font-semibold">{job.company}</span>
                  <span className="text-muted"> · {job.companyNote}</span>
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                  <MapPin width={14} height={14} /> {job.location}
                </p>
                {job.growth && (
                  <ol className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                    {job.growth.map((g, i) => (
                      <li key={g.role} className="flex items-center gap-2">
                        {i > 0 && <span className="text-accent">→</span>}
                        <span
                          title={g.note}
                          className={`border px-2.5 py-1 ${
                            i === job.growth.length - 1
                              ? "border-accent bg-accent/10 font-medium text-accent"
                              : "border-line text-muted"
                          }`}
                        >
                          {g.role}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
              <div className="flex flex-col items-start gap-2 sm:items-end">
                {job.current && (
                  <span className="inline-flex items-center gap-2 border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    Current role
                  </span>
                )}
                <span className="text-sm font-medium">{job.period}</span>
              </div>
            </header>

            {/* Internship certificate: small preview + button */}
            {job.certificate && (
              <div className="flex flex-wrap items-center gap-5 border-b border-line bg-accent/[0.05] px-7 py-5 sm:px-9">
                <div className="w-36 shrink-0 bg-white p-1.5 shadow-lg shadow-black/10 transition duration-300 hover:-rotate-1 hover:scale-105">
                  <LightboxPhoto
                    index={certPhotos.findIndex((c) => c.src === job.certificate)}
                    photo={certPhotos.find((c) => c.src === job.certificate)!}
                    fit="contain"
                    showCaption={false}
                    className="aspect-[4/3] border-0 bg-white"
                    sizes="144px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="kicker text-accent">Certificate</p>
                  <p className="mt-1 font-serif text-2xl leading-tight">Software Engineer Intern — {job.company}</p>
                  <p className="mt-1 text-sm text-muted">
                    Completed the internship, then joined the team full-time as a Software Engineer.
                  </p>
                </div>
                <LightboxTrigger
                  index={certPhotos.findIndex((c) => c.src === job.certificate)}
                  label="View ZEDTEX internship certificate"
                  className="btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm font-medium"
                >
                  <Award width={16} height={16} /> View certificate
                </LightboxTrigger>
              </div>
            )}

            <div className="grid lg:grid-cols-12">
              {/* What I do */}
              <div className="p-7 sm:p-9 lg:col-span-7">
                <p className="max-w-2xl text-[1.05rem] leading-relaxed">{job.summary}</p>

                {/* Live work: links people can open */}
                {job.links && (
                  <>
                    <p className="kicker mt-8 text-accent">See my work live</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {job.links.map((l, i) => (
                        <Reveal key={l.href} delay={i * 0.08}>
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group relative flex h-full flex-col overflow-hidden border border-line bg-bg/60 p-4 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-black/10"
                          >
                            <span className="flex items-center gap-2">
                              <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                              </span>
                              <span className="text-xs uppercase tracking-wider text-muted">Live</span>
                            </span>
                            <span className="mt-2 font-serif text-2xl leading-tight">{l.label}</span>
                            <span className="mt-0.5 text-sm text-muted">{l.text}</span>
                            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent">
                              {l.cta}
                              <ArrowUpRight width={14} height={14} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </span>
                          </a>
                        </Reveal>
                      ))}
                    </div>
                  </>
                )}
                <p className="kicker mt-8 text-accent">What I do</p>
                <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  {job.points.map((p, i) => (
                    <li key={p.title}>
                      <Reveal delay={i * 0.05} className="flex gap-3">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center bg-accent/10 text-accent">
                          <Check width={14} height={14} />
                        </span>
                        <div>
                          <p className="font-semibold">{p.title}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-muted">{p.text}</p>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Microservices + stack */}
              <aside className="border-t border-line bg-primary/[0.03] p-7 sm:p-9 lg:col-span-5 lg:border-l lg:border-t-0">
                <p className="kicker text-accent">Microservices I build &amp; integrate</p>
                <div className="mt-4">
                  <ServiceFlow />
                </div>
                <p className="kicker mt-8 text-accent">Tech stack</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.stack.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </aside>
            </div>
          </article>
        </Reveal>
      ))}

      {/* Earlier roles: a compact card under the main job */}
      {previousRoles.map((r) => (
        <Reveal key={r.company} className="mt-6">
          <article className={`${card} flex flex-wrap items-center gap-5 p-6 sm:px-9`}>
            <span className="grid h-11 w-11 shrink-0 place-items-center border border-line text-accent">
              <Briefcase width={20} height={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="kicker text-muted">Previously</p>
              <h3 className="mt-1 font-serif text-2xl leading-tight">{r.role}</h3>
              <p className="mt-0.5 text-sm">
                <span className="font-semibold">{r.company}</span>
                <span className="text-muted"> · {r.companyNote}</span>
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-sm font-medium">{r.period}</p>
              <p className="mt-1 text-sm text-muted">{r.text}</p>
              {r.link && (
                <a
                  href={r.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                >
                  {r.link.label} <ArrowUpRight width={13} height={13} />
                </a>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </section>
    </LightboxProvider>
  );
}

/* ---------------- Projects ---------------- */
export function Projects() {
  const [featured, ...rest] = projects;
  const flow = [
    ["App", "Citizen, lawyer & admin dashboards"],
    ["AI assistant", "Answers in English, Urdu & Sindhi"],
    ["Retrieval", "RAG search over legal texts"],
    ["Documents", "Generates legal documents"],
  ];

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading no="03" label="Projects" title="Projects I designed end to end." />

      {/* Featured project */}
      <Reveal>
        <article className={`${card} overflow-hidden`}>
          <div className="grid lg:grid-cols-2">
            {/* Screenshot in a browser frame */}
            <a
              href={featured.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${featured.title} live site`}
              className="group block border-b border-line bg-primary/[0.04] p-5 sm:p-8 lg:border-b-0 lg:border-r"
            >
              <ImageReveal className="overflow-hidden border border-line bg-bg shadow-xl shadow-black/10 transition duration-500 group-hover:-translate-y-1 group-hover:shadow-2xl">
                <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-3 truncate text-xs text-muted">barq-e-insaf-web.vercel.app</span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={featured.image!}
                    alt={`${featured.title} website screenshot`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              </ImageReveal>
              <p className="mt-4 inline-flex items-center gap-1 text-sm text-muted transition group-hover:text-accent">
                Open the live site <ArrowUpRight width={14} height={14} />
              </p>
            </a>

            {/* Details */}
            <div className="p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-3">
                <span className="kicker text-accent">Featured project</span>
                <span className="border border-line px-2.5 py-0.5 text-xs text-muted">{featured.status}</span>
                {featured.period && <span className="font-mono text-xs text-muted">{featured.period}</span>}
              </div>
              <h3 className="mt-4 font-serif text-5xl leading-none">{featured.title}</h3>
              <p className="mt-2 text-lg font-medium text-accent">{featured.subtitle}</p>
              <p className="mt-5 leading-relaxed text-muted">{featured.description}</p>
              <ul className="mt-6 space-y-2.5">
                {featured.highlights?.map((h) => (
                  <li key={h} className="flex gap-3">
                    <Check width={18} height={18} className="mt-0.5 shrink-0 text-accent" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {featured.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={featured.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary inline-flex items-center gap-2 px-5 py-3 font-medium"
                >
                  Visit live site <ArrowUpRight width={16} height={16} />
                </a>
                <a
                  href={featured.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-fg px-5 py-3 font-medium transition hover:bg-fg hover:text-bg"
                >
                  <GitHub width={16} height={16} /> Source code
                </a>
              </div>
            </div>
          </div>

          {/* How it works — a simple 4-step flow */}
          <div className="border-t border-line p-7 sm:p-9">
            <p className="kicker text-muted">How it works</p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {flow.map(([title, text], i) => (
                <li key={title} className="relative">
                  <Reveal delay={i * 0.1} className="h-full border border-line bg-bg/60 p-4">
                    <span className="font-serif text-3xl leading-none text-accent">{i + 1}</span>
                    <p className="mt-2 font-semibold">{title}</p>
                    <p className="mt-0.5 text-sm text-muted">{text}</p>
                  </Reveal>
                  {i < flow.length - 1 && (
                    <span className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 bg-bg px-0.5 text-accent lg:block">
                      <span className="nudge inline-block">→</span>
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </article>
      </Reveal>

      {/* Other projects */}
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {rest.map((p, i) => {
          const Icon = iconMap[(p.icon ?? "code") as IconName];
          return (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <article
                className={`${card} group flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-accent`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-bg">
                    <Icon width={20} height={20} />
                  </span>
                  <span className="text-right text-xs text-muted">
                    {p.category}
                    {p.period && <span className="mt-0.5 block font-mono">{p.period}</span>}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl leading-tight">{p.title}</h3>
                <p className="mt-1 text-sm font-medium text-accent">{p.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                <div className="mt-5 border-t border-line pt-4">
                  {p.github ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium transition hover:text-accent"
                    >
                      <GitHub width={15} height={15} /> View code <ArrowUpRight width={14} height={14} />
                    </a>
                  ) : (
                    <span className="text-sm text-muted">University project</span>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-8 text-center">
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noreferrer"
          className="link-underline inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg"
        >
          <GitHub width={15} height={15} /> See all my projects on GitHub <ArrowUpRight width={13} height={13} />
        </a>
      </Reveal>
    </section>
  );
}

/* ---------------- Exhibition (SuperComp '26) ---------------- */
export function Exhibition() {
  const [booth, duo, solo] = exhibition.photos;
  const cert = exhibition.certificate;
  return (
    <LightboxProvider photos={exhibition.photos}>
    <section id="exhibition" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading no="04" label="Exhibition" title={exhibition.title} />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main photo + story */}
        <Reveal className="lg:col-span-7">
          <ImageReveal>
            <LightboxPhoto index={0} photo={booth} className="aspect-[3/2]" sizes="(max-width: 1024px) 100vw, 58vw" />
          </ImageReveal>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="kicker text-accent">{exhibition.event}</span>
            <span className="text-muted">·</span>
            <span className="text-sm text-muted">{exhibition.tagline}</span>
          </div>
          <p className="mt-3 max-w-2xl text-[1.05rem] leading-relaxed">{exhibition.description}</p>
          <p className="mt-3 text-sm text-muted">
            {exhibition.date} · {exhibition.place}
          </p>
        </Reveal>

        <div className="grid gap-6 lg:col-span-5">
          {/* Two portrait photos */}
          <div className="grid grid-cols-2 gap-4">
            <ImageReveal delay={0.12}>
              <LightboxPhoto index={1} photo={duo} className="aspect-[3/4]" sizes="(max-width: 1024px) 50vw, 20vw" />
            </ImageReveal>
            <ImageReveal delay={0.24}>
              <LightboxPhoto index={2} photo={solo} className="aspect-[3/4]" sizes="(max-width: 1024px) 50vw, 20vw" />
            </ImageReveal>
          </div>

          {/* Certificate card */}
          <Reveal delay={0.2}>
            <div className={`${card} relative overflow-hidden p-6`}>
              <span
                aria-hidden
                className="absolute -right-6 -top-6 grid h-24 w-24 place-items-center rounded-full border border-accent/30 text-accent/70"
              >
                <Award width={34} height={34} />
              </span>
              <p className="kicker text-accent">{cert.title}</p>
              <h3 className="mt-3 pr-14 font-serif text-2xl leading-tight">{cert.subtitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Organized by {exhibition.organizer}, {exhibition.place} — {exhibition.date}.
              </p>
              <p className="mt-3 text-xs text-muted">
                Certificate ID <span className="font-mono text-fg">{cert.id}</span>
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={cert.verify}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium"
                >
                  <Check width={15} height={15} /> Verify certificate
                </a>
                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-fg px-4 py-2.5 text-sm font-medium transition hover:bg-fg hover:text-bg"
                >
                  View certificate <ArrowUpRight width={14} height={14} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
    </LightboxProvider>
  );
}

/* ---------------- Design & leadership at BUCIS ---------------- */
export function Design() {
  return (
    <LightboxProvider photos={teknofest.photos}>
      <section id="design" className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading no="05" label="Design & Leadership" title="Leading design at BUCIS — from member to mentor." />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Journey timeline */}
          <div className="lg:col-span-7">
            <p className="kicker text-accent">My designing journey</p>
            <DrawnTimeline className="mt-6">
            <ol className="relative border-l border-line">
              {designJourney.map((s, i) => (
                <li key={s.role + s.event} className="relative pb-8 pl-8 last:pb-0">
                  <Reveal delay={i * 0.06}>
                    <span
                      aria-hidden
                      className={`absolute -left-[8px] top-1.5 z-10 h-3.5 w-3.5 rounded-full border-2 ${
                        s.current ? "border-accent bg-accent" : "border-accent bg-bg"
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-mono text-xs text-muted">{s.year}</span>
                      <h3 className="font-serif text-2xl leading-tight">{s.role}</h3>
                      {s.current && (
                        <span className="border border-accent/40 px-2 py-0.5 text-[0.7rem] font-medium uppercase tracking-wider text-accent">
                          Now
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-medium">{s.event}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            </DrawnTimeline>
          </div>

          {/* Teknofest story */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className={`${card} p-7 sm:p-8 lg:sticky lg:top-28`}>
              <p className="kicker text-accent">{teknofest.kicker}</p>
              <h3 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{teknofest.title}</h3>
              <p className="mt-2 inline-flex items-center gap-2 bg-primary px-3 py-1 text-sm font-medium text-on-primary">
                <Award width={15} height={15} /> {teknofest.role}
              </p>
              <p className="mt-5 leading-relaxed">{teknofest.description}</p>
              <ul className="mt-5 grid gap-2.5">
                {teknofest.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm">
                    <span className="grid h-6 w-6 shrink-0 place-items-center bg-accent/10 text-accent">
                      <Check width={14} height={14} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-1.5 border-t border-line pt-4 text-sm text-muted">
                <MapPin width={14} height={14} /> {teknofest.place}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Teknofest photo strip */}
        <div className="mt-14">
          <div className="flex items-baseline justify-between gap-4">
            <p className="kicker text-accent">From the competition</p>
            <p className="text-xs text-muted">Click a photo to view it</p>
          </div>
          <div className="mt-8">
            <PolaroidGallery photos={teknofest.photos} />
          </div>
        </div>
      </section>
    </LightboxProvider>
  );
}

/* ---------------- Skills ---------------- */
export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading no="06" label="Skills" title="The tools behind the work." />
      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.08}>
            <div className="border-t border-fg pt-5">
              <p className="kicker text-accent">{g.group}</p>
              <Stagger className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <StaggerItem
                    key={s}
                    className="cursor-default border border-line px-3 py-1.5 text-[0.95rem] transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10 hover:text-accent"
                  >
                    {s}
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Education, certifications, leadership ---------------- */
export function Credentials() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading no="07" label="Background" title="Education & certificates." />

      {/* Education */}
      <Reveal>
        <div className={`${card} flex flex-wrap items-center gap-5 p-6 sm:px-9`}>
          <span className="grid h-12 w-12 shrink-0 place-items-center bg-primary text-on-primary">
            <GraduationCap width={22} height={22} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="kicker text-accent">Education</p>
            <h3 className="mt-1 font-serif text-3xl leading-tight">{education.degree}</h3>
            <p className="mt-0.5 text-muted">{education.school}</p>
          </div>
          <p className="text-sm text-muted">
            {education.period} · {education.note}
          </p>
        </div>
      </Reveal>

      <LightboxProvider photos={certificateImages}>
      {/* Certificate pictures */}
      <div className="mt-12">
        <div className="flex items-baseline justify-between gap-4">
          <p className="kicker text-accent">My certificates</p>
          <p className="text-xs text-muted">Click a certificate to view it</p>
        </div>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificateImages.map((c, i) => {
            const [title, by] = c.caption.split(" — ");
            return (
              <li key={c.src}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <Tilt className="h-full">
                    <figure className={`${card} group/cert flex h-full flex-col p-3 transition duration-500 hover:border-accent`}>
                      {/* The certificate sits on a white "mat", like a framed print */}
                      <LightboxPhoto
                        index={i}
                        photo={c}
                        fit="contain"
                        showCaption={false}
                        className="aspect-[4/3] bg-white"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <figcaption className="flex items-start gap-3 px-1.5 pb-1 pt-4">
                        <span className="font-mono text-xs leading-6 text-accent">{String(i + 1).padStart(2, "0")}</span>
                        <span className="min-w-0">
                          <span className="block font-serif text-xl leading-snug">{title}</span>
                          {by && <span className="mt-0.5 block text-sm text-muted">{by}</span>}
                        </span>
                      </figcaption>
                    </figure>
                  </Tilt>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Certificates, in three groups */}
      <div className="mt-14 grid gap-12 lg:grid-cols-3">
        {certifications.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.08}>
            <div className="border-t border-fg pt-5">
              <p className="kicker text-accent">{g.group}</p>
              <ul className="mt-5">
                {g.items.map((c) => (
                  <li key={c.title} className="border-b border-line py-4 first:pt-0 last:border-b-0">
                    <p className="font-serif text-xl leading-snug">{c.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{c.note}</p>
                    <p className="mt-1.5 text-xs text-muted">
                      {c.issuer}
                      {c.year && ` · ${c.year}`}
                      {c.link && (
                        <a
                          href={c.link}
                          target="_blank"
                          rel="noreferrer"
                          className="ml-2 inline-flex items-center gap-0.5 font-medium text-accent hover:underline"
                        >
                          Verify <ArrowUpRight width={12} height={12} />
                        </a>
                      )}
                      {c.image && (
                        <LightboxTrigger
                          index={certificateImages.findIndex((img) => img.src === c.image)}
                          label={`View certificate: ${c.title}`}
                          className="ml-2 inline-flex items-center gap-0.5 font-medium text-accent hover:underline"
                        >
                          View <ArrowUpRight width={12} height={12} />
                        </LightboxTrigger>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
      </LightboxProvider>
    </section>
  );
}

/* ---------------- Contact ---------------- */
export function Contact() {
  const links = [
    { href: profile.emailHref, label: "Email", value: profile.email, external: true },
    { href: profile.whatsapp, label: "WhatsApp", value: profile.phone, external: true },
    { href: profile.phoneHref, label: "Call", value: profile.phone, external: false },
    { href: profile.socials.linkedin, label: "LinkedIn", value: "in/anjum-k", external: true },
    { href: profile.socials.github, label: "GitHub", value: "anjumsaif002", external: true },
  ];
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-24 pt-24">
      <div className="kicker flex items-center gap-4 text-muted">
        <span className="text-accent">08</span>
        <Rule className="flex-1" />
        <span>Contact</span>
      </div>

      <h2 className="mt-10 font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.02em]">
        <MaskLines
          inView
          lines={[
            "Let’s build something",
            <span key="2">
              <em className="text-accent">reliable</em> together.
            </span>,
          ]}
        />
      </h2>

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="text-lg leading-relaxed text-muted">
            I&apos;m open to backend, platform and software architecture roles — and always happy to talk about system
            design.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profile.emailHref}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 font-medium"
            >
              Write to me <ArrowUpRight width={16} height={16} />
            </a>
            <CopyButton text={profile.email} label="Copy email" />
          </div>
        </Reveal>

        <ul className="lg:col-span-7">
          {links.map((l, i) => (
            <li key={l.label} className="border-t border-line last:border-b">
              <Reveal delay={i * 0.06}>
                <a
                  href={l.href}
                  target={l.external ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-baseline justify-between gap-4 py-5"
                >
                  <span className="kicker w-24 shrink-0 text-muted">{l.label}</span>
                  <span className="flex-1 break-all font-serif text-2xl transition-transform duration-500 group-hover:translate-x-2 group-hover:text-accent sm:text-3xl">
                    {l.value}
                  </span>
                  <ArrowUpRight
                    width={20}
                    height={20}
                    className="shrink-0 text-muted transition group-hover:text-accent"
                  />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-5 pb-10">
      <Rule />
      <div className="flex flex-col items-center justify-between gap-4 pt-6 text-sm text-muted sm:flex-row">
        <p>© {profile.name} · Software Engineer</p>
        <a href="#top" className="link-underline hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
