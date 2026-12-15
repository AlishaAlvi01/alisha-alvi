import { motion, useReducedMotion } from "motion/react";
import { profile } from "../content";

export default function Footer() {
  const reducedMotion = useReducedMotion();

  const inner = (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div>
        <p className="font-heading text-lg font-semibold">{profile.name}</p>
        <p className="mt-1 text-base text-cream/70">{profile.title}</p>
      </div>

      <nav
        aria-label="Contact and links"
        className="flex flex-wrap items-center gap-x-5 gap-y-3 text-base"
      >
        <a
          href={`mailto:${profile.email}`}
          className="text-cream/90 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
        >
          {profile.email}
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-cream/90 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
        >
          LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="text-cream/90 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
        >
          GitHub
        </a>
        <a
          href={profile.cv}
          download
          className="bg-coral px-3 py-1.5 font-medium text-ink hover:bg-coral/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
        >
          Download CV
        </a>
      </nav>
    </div>
  );

  if (reducedMotion) {
    return (
      <footer className="border-t border-ink/10 bg-ink text-cream">{inner}</footer>
    );
  }

  return (
    <motion.footer
      className="border-t border-ink/10 bg-ink text-cream"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {inner}
    </motion.footer>
  );
}
