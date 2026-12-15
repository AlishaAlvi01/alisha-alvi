import { useEffect } from "react";
import type { Project } from "../content";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-cream shadow-xl sm:max-h-[90vh]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-ink/10 bg-cream px-5 py-4 sm:px-6">
          <div>
            <h2
              id="project-modal-title"
              className="font-heading text-2xl font-semibold text-ink sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-ink/70">{project.oneLiner}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 px-2 py-1 text-sm font-medium text-ink/60 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            aria-label="Close project details"
          >
            Close
          </button>
        </div>

        <div className="space-y-6 px-5 py-6 sm:px-6">
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                Problem
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/85">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                Built
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/85">
                {project.built}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                Result
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/85">
                {project.result}
              </dd>
            </div>
          </dl>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink/50">
              Stack
            </h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="bg-teal/10 px-2.5 py-1 text-xs font-medium text-teal"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {(project.openSource ||
            project.links.github ||
            project.links.demo) && (
            <div className="flex flex-wrap gap-3">
              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-ink/20 px-3 py-1.5 text-sm font-medium text-ink hover:border-ink/40"
                >
                  {project.openSource ? "Open source on GitHub" : "GitHub"}
                </a>
              ) : null}
              {project.links.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-teal px-3 py-1.5 text-sm font-medium text-cream hover:bg-teal/90"
                >
                  Live demo
                </a>
              ) : null}
            </div>
          )}

          {project.screenshots.length > 0 ? (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                Screenshots
              </h3>
              <ul className="mt-3 space-y-3">
                {project.screenshots.map((shot) => (
                  <li key={shot.src}>
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className="w-full border border-ink/10 bg-ink/5 object-cover"
                      loading="lazy"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
