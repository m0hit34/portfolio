'use client';

import { DottedSurface } from '@/components/dotted-surface';
import Preloader from '@/components/preloader';
import { CelestialSphere } from '@/components/ui/celestial-sphere';
import { OrbitalSkills } from '@/components/ui/orbital-skills';
import type { Variants } from 'framer-motion';
import { motion, useInView } from 'framer-motion';
import {
  nav,
  hero,
  personal,
  about,
  stats,
  awards,
  contact,
  skillsSection,
  projectsSection,
  experienceSection,
  portfolioProjects,
  experience,
  type PortfolioProject,
} from '@/data/portfolio';
import { ArrowDown, Mail, MapPin } from 'lucide-react';
import { useRef, useState } from 'react';

// ─── Animation variants ───────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay },
  }),
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function Section({
  children,
  id,
  className = '',
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// ─── Inline SVG social icons ──────────────────────────────────────────────────

function IconGithub({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function IconLinkedin({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────

function ProjectCard({
  project,
  index = 0,
}: {
  project: PortfolioProject;
  index?: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index * 0.1}
      className="flex flex-col overflow-hidden rounded-2xl border border-white/10 transition-colors duration-300 hover:border-white/20"
    >
      {/* Gradient mesh header */}
      <div
        className="relative h-40 flex-shrink-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, ${project.accent}22 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, ${project.accent}14 0%, transparent 50%),
            linear-gradient(135deg, #0f172a 0%, #020617 100%)
          `,
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(${project.accent}30 1px, transparent 1px), linear-gradient(90deg, ${project.accent}30 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute top-4 left-4">
          <span
            className="rounded-full border px-2.5 py-1 font-mono text-[10px]"
            style={{
              color: project.accent,
              borderColor: `${project.accent}44`,
              background: `${project.accent}14`,
            }}
          >
            {project.subtitle}
          </span>
        </div>
        <div className="absolute right-3 bottom-3 left-3 flex flex-wrap gap-1.5">
          {project.metrics.map((m) => (
            <span
              key={m}
              className="rounded-full px-2 py-0.5 text-[9px] font-semibold"
              style={{
                background: `${project.accent}22`,
                color: `${project.accent}cc`,
                border: `1px solid ${project.accent}33`,
              }}
            >
              {m}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col space-y-3 bg-[#060c1a] p-5">
        <h3 className="text-base font-bold">{project.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-gray-400">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-gray-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PortfolioPage() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <main className="min-h-screen overflow-x-hidden bg-[#020617] text-white">

        {/* ── Nav ── */}
        <nav className="glass fixed top-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-6 rounded-full border border-white/10 px-6 py-3 text-sm font-medium whitespace-nowrap">
          {nav.links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="cursor-pointer text-gray-400 transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href={nav.cta.href}
            className="cursor-pointer rounded-full bg-indigo-600 px-4 py-1.5 text-white transition-colors duration-200 hover:bg-indigo-500"
          >
            {nav.cta.label}
          </a>
        </nav>

        {/* ══════════════════════════════════════════════════════
            HERO
        ══════════════════════════════════════════════════════ */}
        <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden">
          <CelestialSphere
            hue={220}
            speed={0.3}
            zoom={1.4}
            particleSize={4.0}
            className="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020617]/30 to-[#020617]" />

          <div className="pointer-events-none relative z-10 px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4 font-mono text-sm tracking-widest text-indigo-400 uppercase"
            >
              {hero.tagline}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-6xl leading-none font-bold tracking-tighter md:text-8xl"
            >
              {hero.nameFirst}&nbsp;
              <span className="gradient-text">{hero.nameHighlight}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500"
            >
              <MapPin size={14} />
              <span>{personal.location}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="pointer-events-auto mt-8 flex items-center justify-center gap-4"
            >
              {hero.cta.map((btn) =>
                btn.variant === 'primary' ? (
                  <a
                    key={btn.label}
                    href={btn.href}
                    className="cursor-pointer rounded-full bg-indigo-600 px-6 py-3 font-medium transition-colors duration-200 hover:bg-indigo-500"
                  >
                    {btn.label}
                  </a>
                ) : (
                  <a
                    key={btn.label}
                    href={btn.href}
                    className="cursor-pointer rounded-full border border-white/20 px-6 py-3 text-gray-300 transition-colors duration-200 hover:border-white/50 hover:text-white"
                  >
                    {btn.label}
                  </a>
                ),
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="pointer-events-none absolute bottom-8 flex flex-col items-center gap-2 text-xs text-gray-500"
          >
            <span>{hero.scrollLabel}</span>
            <ArrowDown size={16} className="animate-bounce" />
          </motion.div>
        </div>

        {/* ══════════════════════════════════════════════════════
            ABOUT
        ══════════════════════════════════════════════════════ */}
        <Section
          id="about"
          className="mx-auto grid max-w-5xl items-center gap-16 px-6 py-28 md:grid-cols-5"
        >
          {/* Stats column */}
          <div className="grid grid-cols-2 gap-4 md:col-span-2">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                custom={i * 0.1}
                className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-[#0d1424] p-5"
              >
                <span className="gradient-text text-3xl font-bold">
                  {stat.value}
                </span>
                <span className="text-xs text-gray-500">{stat.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Bio column */}
          <div className="space-y-5 md:col-span-3">
            <motion.p
              variants={fadeUp}
              className="font-mono text-sm tracking-widest text-indigo-400 uppercase"
            >
              {about.label}
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-4xl font-bold tracking-tight"
            >
              {about.headlineStatic}{' '}
              <span className="gradient-text">{about.headlineHighlight}</span>
            </motion.h2>
            {about.bio.map((line, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className="leading-relaxed text-gray-400"
              >
                {line}
              </motion.p>
            ))}
            <motion.div variants={fadeUp} className="flex gap-4 pt-2">
              <a
                href={personal.linkedinUrl}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-gray-400 transition-colors hover:text-white"
              >
                <IconLinkedin />
              </a>
            </motion.div>
          </div>
        </Section>

        {/* ══════════════════════════════════════════════════════
            SKILLS
        ══════════════════════════════════════════════════════ */}
        <Section id="skills" className="overflow-hidden py-20">
          <div className="relative">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-[500px] w-[500px] rounded-full bg-indigo-900/20 blur-3xl" />
            </div>

            <div className="mx-auto mb-10 flex max-w-5xl flex-col justify-between gap-4 px-6 md:flex-row md:items-end">
              <div>
                <motion.p
                  variants={fadeUp}
                  className="mb-3 font-mono text-sm tracking-widest text-indigo-400 uppercase"
                >
                  {skillsSection.label}
                </motion.p>
                <motion.h2
                  variants={fadeUp}
                  className="text-3xl font-bold tracking-tight"
                >
                  {skillsSection.headline}
                </motion.h2>
              </div>
              <motion.p
                variants={fadeUp}
                className="max-w-xs text-right text-sm text-gray-500"
              >
                {skillsSection.description}
              </motion.p>
            </div>

            <motion.div variants={fadeUp} className="flex justify-center px-4">
              <OrbitalSkills />
            </motion.div>
          </div>
        </Section>

        {/* ══════════════════════════════════════════════════════
            PROJECTS
        ══════════════════════════════════════════════════════ */}
        <Section id="projects" className="mx-auto max-w-5xl px-6 py-20">
          <motion.p
            variants={fadeUp}
            className="mb-3 font-mono text-sm tracking-widest text-indigo-400 uppercase"
          >
            {projectsSection.label}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mb-10 text-3xl font-bold tracking-tight"
          >
            {projectsSection.headline}
          </motion.h2>

          <div className="grid gap-6 md:grid-cols-2">
            {portfolioProjects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </Section>

        {/* ══════════════════════════════════════════════════════
            EXPERIENCE
        ══════════════════════════════════════════════════════ */}
        <Section id="experience" className="mx-auto max-w-5xl px-6 py-20">
          <motion.p
            variants={fadeUp}
            className="mb-3 font-mono text-sm tracking-widest text-indigo-400 uppercase"
          >
            {experienceSection.label}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mb-10 text-3xl font-bold tracking-tight"
          >
            {experienceSection.headline}
          </motion.h2>

          {/* Vertical timeline */}
          <div className="relative">
            <div className="absolute top-2 bottom-2 left-0 hidden w-px bg-gradient-to-b from-indigo-500/60 via-purple-500/30 to-transparent md:block" />

            <div className="space-y-8">
              {experience.map((job, i) => (
                <motion.div
                  key={`${job.company}-${i}`}
                  variants={fadeUp}
                  custom={i * 0.1}
                  className="relative md:pl-8"
                >
                  <div
                    className="absolute top-5 left-0 hidden h-2 w-2 -translate-x-[3.5px] rounded-full bg-indigo-500 md:block"
                    style={{ boxShadow: '0 0 8px #6366f1' }}
                  />

                  <div className="rounded-2xl border border-white/10 bg-[#0d1424] p-6 transition-colors duration-300 hover:border-indigo-500/30">
                    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-lg font-bold">{job.role}</h3>
                        <p className="text-sm font-medium text-indigo-400">
                          {job.company}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-400">
                          <MapPin size={10} />
                          {job.location}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-sm text-gray-500">
                        {job.period}
                      </span>
                    </div>

                    {job.projects ? (
                      <div className="space-y-6">
                        {job.projects.map((project, pi) => (
                          <div key={project.name}>
                            {pi > 0 && (
                              <div className="mb-6 border-t border-white/5" />
                            )}
                            <div className="mb-3 flex flex-wrap items-center gap-2">
                              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                                {project.name}
                              </span>
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-gray-500"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <ul className="space-y-2">
                              {project.bullets.map((b) => (
                                <li
                                  key={b}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-400"
                                >
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                                  {b}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ul className="space-y-2">
                        {job.bullets?.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-400"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Awards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {awards.map((a, i) => (
              <motion.div
                key={a.title}
                variants={fadeUp}
                custom={i * 0.15}
                className="glass flex items-center gap-3 rounded-xl border border-yellow-500/20 px-5 py-4"
              >
                <span className="text-xl text-yellow-400">🏆</span>
                <div>
                  <p className="text-sm font-semibold text-yellow-300">
                    {a.title}
                  </p>
                  <p className="text-xs text-gray-500">{a.org}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ══════════════════════════════════════════════════════
            CONTACT
        ══════════════════════════════════════════════════════ */}
        <Section id="contact" className="relative overflow-hidden">
          <DottedSurface className="absolute inset-0 z-0" />

          <div className="relative z-10 mx-auto max-w-2xl space-y-6 px-6 py-36 text-center">
            <motion.p
              variants={fadeUp}
              className="font-mono text-sm tracking-widest text-indigo-400 uppercase"
            >
              {contact.label}
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-4xl font-bold tracking-tight md:text-5xl"
            >
              {contact.headlineStatic}{' '}
              <span className="gradient-text">{contact.headlineHighlight}</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="leading-relaxed text-gray-400">
              {contact.body}
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-col justify-center gap-3 sm:flex-row"
            >
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 py-4 font-semibold transition-colors duration-200 hover:bg-indigo-500"
              >
                <Mail size={18} />
                {personal.email}
              </a>
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 font-semibold text-gray-300 transition-colors duration-200 hover:border-white/40 hover:text-white"
              >
                <IconLinkedin size={18} />
                {contact.ctaLinkedin}
              </a>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            className="relative overflow-hidden border-t border-white/10 py-8 text-center text-sm text-gray-400"
          >
            <p className="relative z-10">
              © {new Date().getFullYear()} {personal.fullName} · {personal.title} · {personal.location}
            </p>
          </motion.div>
        </Section>
      </main>
    </>
  );
}
