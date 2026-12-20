import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import type { Project } from "../content";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const trapFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !panelRef.current) return;

    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
    ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);

    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-panel shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={trapFocus}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-panel/95 px-5 py-4 backdrop-blur sm:px-6">
          <div>
            <h2
              id={titleId}
              className="font-heading text-2xl font-bold text-ink sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-base text-muted">{project.oneLiner}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold text-muted hover:bg-canvas hover:text-ink"
            aria-label="Close project details"
          >
            Close
          </button>
        </div>

        <div className="space-y-6 px-5 py-6 sm:px-6">
          <dl className="space-y-5">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Problem
              </dt>
              <dd className="mt-1.5 text-base leading-relaxed text-ink/90">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                What I built
              </dt>
              <dd className="mt-1.5 text-base leading-relaxed text-ink/90">
                {project.built}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Result
              </dt>
              <dd className="mt-1.5 text-base leading-relaxed text-ink/90">
                {project.result}
              </dd>
            </div>
          </dl>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Stack
            </h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-teal/10 px-3 py-1 text-sm font-medium text-teal"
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
              {project.openSource && !project.links.github ? (
                <span className="rounded-full bg-teal px-3 py-1.5 text-sm font-semibold text-panel">
                  Open source
                </span>
              ) : null}
              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-ink/15 px-3 py-1.5 text-sm font-semibold text-ink hover:border-ink/35"
                >
                  {project.openSource ? "Open source on GitHub" : "GitHub"}
                </a>
              ) : null}
              {project.links.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-teal px-3 py-1.5 text-sm font-semibold text-panel hover:bg-teal/90"
                >
                  Live demo
                </a>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
