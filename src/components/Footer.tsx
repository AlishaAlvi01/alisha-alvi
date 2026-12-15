import { profile } from "../content";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-cream">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-heading text-lg font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-cream/70">{profile.title}</p>
        </div>

        <nav
          aria-label="Contact and links"
          className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm"
        >
          <a
            href={`mailto:${profile.email}`}
            className="text-cream/90 underline-offset-4 hover:underline"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-cream/90 underline-offset-4 hover:underline"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-cream/90 underline-offset-4 hover:underline"
          >
            GitHub
          </a>
          <a
            href={profile.cv}
            download
            className="bg-coral px-3 py-1.5 font-medium text-ink hover:bg-coral/90"
          >
            Download CV
          </a>
        </nav>
      </div>
    </footer>
  );
}
