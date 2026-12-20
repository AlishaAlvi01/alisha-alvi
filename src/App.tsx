import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import ProjectModal from "./components/ProjectModal";
import {
  featuredWork,
  otherExperience,
  profile,
  projectGroups,
  services,
  type Experience,
  type Project,
  type Room,
} from "./content";

function Nav() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 pt-6 sm:px-8">
      <a
        href="#top"
        className="font-heading text-lg font-bold tracking-tight text-ink"
      >
        AA
      </a>
      <nav
        aria-label="Page"
        className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-sm font-medium text-muted"
      >
        <a href="#work" className="hover:text-ink">
          Work
        </a>
        <a href="#services" className="hover:text-ink">
          Services
        </a>
        <a href="#contact" className="hover:text-ink">
          Contact
        </a>
      </nav>
    </header>
  );
}

function Hero({ reduced }: { reduced: boolean }) {
  return (
    <section
      id="top"
      className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16"
    >
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />

      <motion.h1
        className="font-heading text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.92] font-extrabold tracking-[-0.05em] text-ink"
        initial={reduced ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {profile.name}
      </motion.h1>

      <motion.div
        className="mt-6 max-w-2xl"
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: reduced ? 0 : 0.12, ease: "easeOut" }}
      >
        <p className="font-heading text-xl font-bold text-ink sm:text-2xl">
          {profile.title}
        </p>
        <p className="mt-3 text-lg leading-relaxed text-muted sm:text-xl">
          {profile.pitch}
        </p>
      </motion.div>

      <motion.div
        className="mt-8 flex flex-wrap items-center gap-3"
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: reduced ? 0 : 0.24, ease: "easeOut" }}
      >
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-panel transition hover:bg-ink/90"
        >
          Email me
        </a>
        <a
          href={profile.cv}
          download
          className="rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-95"
        >
          Download CV
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-ink/15 bg-panel/70 px-5 py-2.5 text-sm font-semibold text-ink backdrop-blur transition hover:border-ink/30"
        >
          LinkedIn
        </a>
        <a
          href="#work"
          className="text-sm font-semibold text-teal underline-offset-4 hover:underline"
        >
          See selected work →
        </a>
      </motion.div>
    </section>
  );
}

function Services({ reduced }: { reduced: boolean }) {
  return (
    <section
      id="services"
      className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
      aria-labelledby="services-heading"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
          Services
        </p>
        <h2
          id="services-heading"
          className="mt-3 font-heading text-3xl font-bold text-ink sm:text-4xl"
        >
          What I do
        </h2>
        <p className="mt-3 max-w-xl text-base text-muted sm:text-lg">
          Practical AI and automation that fits how teams already work.
        </p>
      </motion.div>

      <ol className="mt-12 divide-y divide-line border-y border-line">
        {services.map((service, index) => (
          <motion.li
            key={service.title}
            className="grid gap-3 py-6 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.4fr)] sm:items-baseline sm:gap-8"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.4,
              delay: reduced ? 0 : index * 0.05,
              ease: "easeOut",
            }}
          >
            <span className="font-heading text-sm font-bold text-teal">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-heading text-xl font-bold text-ink">
              {service.title}
            </h3>
            <p className="text-base leading-relaxed text-muted">
              {service.description}
            </p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

function ProjectRow({
  project,
  onOpen,
  reduced,
  index,
}: {
  project: Project;
  onOpen: () => void;
  reduced: boolean;
  index: number;
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      className="group grid w-full gap-3 border-b border-line py-5 text-left transition hover:bg-panel/60 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1.4fr)_auto] sm:items-center sm:gap-6 sm:px-3"
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: 0.35,
        delay: reduced ? 0 : Math.min(index * 0.04, 0.28),
        ease: "easeOut",
      }}
    >
      <span className="font-heading text-lg font-bold text-ink group-hover:text-teal sm:text-xl">
        {project.title}
        {project.openSource ? (
          <span className="ml-2 align-middle rounded-full bg-teal/10 px-2 py-0.5 text-xs font-semibold text-teal">
            OSS
          </span>
        ) : null}
      </span>
      <span className="text-sm leading-relaxed text-muted sm:text-base">
        {project.oneLiner}
      </span>
      <span className="text-sm font-semibold text-teal sm:justify-self-end">
        Details →
      </span>
    </motion.button>
  );
}

function FeaturedWork({
  room,
  onOpenProject,
  reduced,
}: {
  room: Room;
  onOpenProject: (projectId: string) => void;
  reduced: boolean;
}) {
  let rowIndex = 0;

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
      aria-labelledby="work-heading"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
          Selected work
        </p>
        <h2
          id="work-heading"
          className="mt-3 font-heading text-3xl font-bold text-ink sm:text-4xl"
        >
          {room.name}
        </h2>
        <p className="mt-2 text-base font-medium text-ink/80">
          {room.role}
          {room.period ? ` · ${room.period}` : ""}
        </p>
        {room.intro ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {room.intro}
          </p>
        ) : null}
      </motion.div>

      <div className="mt-10 space-y-10">
        {projectGroups.map((group) => {
          const projects = room.projects.filter(
            (project) => project.group === group.id,
          );
          if (projects.length === 0) return null;

          return (
            <div key={group.id}>
              <h3 className="mb-1 font-heading text-sm font-bold tracking-[0.08em] text-teal uppercase">
                {group.label}
              </h3>
              <div className="border-t border-line">
                {projects.map((project) => {
                  const index = rowIndex++;
                  return (
                    <ProjectRow
                      key={project.id}
                      project={project}
                      index={index}
                      reduced={reduced}
                      onOpen={() => onOpenProject(project.id)}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function OtherExperience({
  items,
  reduced,
}: {
  items: Experience[];
  reduced: boolean;
}) {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24"
      aria-labelledby="experience-heading"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <h2
          id="experience-heading"
          className="font-heading text-2xl font-bold text-ink sm:text-3xl"
        >
          Also
        </h2>
        <ul className="mt-8 space-y-5">
          {items.map((item) => (
            <li key={item.id} className="border-b border-line pb-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-heading text-lg font-bold text-ink">
                  {item.name}
                </p>
                <p className="text-sm font-medium text-muted">{item.role}</p>
              </div>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
                {item.summary}
              </p>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="border-t border-line bg-ink text-panel">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-14 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-16">
        <div>
          <p className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {profile.name}
          </p>
          <p className="mt-2 text-base text-panel/70">{profile.title}</p>
          <p className="mt-5 max-w-md text-base text-panel/80">
            Have a workflow that needs an agent, a bot, or a custom app? Let’s
            talk.
          </p>
        </div>

        <nav
          aria-label="Contact and links"
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-signal px-4 py-2 text-sm font-semibold text-ink hover:brightness-95"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-panel/25 px-4 py-2 text-sm font-semibold text-panel hover:border-panel/50"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-panel/25 px-4 py-2 text-sm font-semibold text-panel hover:border-panel/50"
          >
            GitHub
          </a>
          <a
            href={profile.cv}
            download
            className="rounded-full border border-panel/25 px-4 py-2 text-sm font-semibold text-panel hover:border-panel/50"
          >
            Download CV
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const reduced = !!reducedMotion;
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const activeProject =
    featuredWork.projects.find((project) => project.id === activeProjectId) ??
    null;

  useEffect(() => {
    if (!window.location.hash || window.location.hash === "#") return;
    const id = window.location.hash.slice(1);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }, [reduced]);

  return (
    <div className="site-shell">
      <div className="atmosphere" aria-hidden="true" />
      <Nav />
      <main>
        <Hero reduced={reduced} />
        <FeaturedWork
          room={featuredWork}
          reduced={reduced}
          onOpenProject={setActiveProjectId}
        />
        <OtherExperience items={otherExperience} reduced={reduced} />
        <Services reduced={reduced} />
      </main>
      <Contact />

      {activeProject ? (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProjectId(null)}
        />
      ) : null}
    </div>
  );
}
