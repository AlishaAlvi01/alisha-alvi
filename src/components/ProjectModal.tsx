import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";
import type { Project, Screenshot } from "../content";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function Lightbox({
  screenshots,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  screenshots: Screenshot[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const shot = screenshots[index];

  useEffect(() => {
    closeRef.current?.focus();
  }, [index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        onPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        onNext();
        return;
      }
      if (event.key !== "Tab" || !rootRef.current) return;

      const focusable = Array.from(
        rootRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [onClose, onPrev, onNext]);

  const onTouchStart = (event: ReactTouchEvent) => {
    touchX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: ReactTouchEvent) => {
    if (touchX.current == null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchX.current;
    const delta = endX - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) onPrev();
    else onNext();
  };

  if (!shot) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Screenshot lightbox"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        ref={closeRef}
        type="button"
        className="absolute top-4 right-4 z-[1] bg-cream px-3 py-1.5 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        Close
      </button>

      {screenshots.length > 1 ? (
        <>
          <button
            type="button"
            className="absolute left-3 top-1/2 z-[1] -translate-y-1/2 bg-cream/95 px-3 py-3 text-lg font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron sm:left-6"
            onClick={(event) => {
              event.stopPropagation();
              onPrev();
            }}
            aria-label="Previous screenshot"
          >
            ←
          </button>
          <button
            type="button"
            className="absolute right-3 top-1/2 z-[1] -translate-y-1/2 bg-cream/95 px-3 py-3 text-lg font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron sm:right-6"
            onClick={(event) => {
              event.stopPropagation();
              onNext();
            }}
            aria-label="Next screenshot"
          >
            →
          </button>
        </>
      ) : null}

      <figure
        className="relative max-h-[85vh] max-w-[min(960px,92vw)]"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={shot.src}
          alt={shot.alt}
          className="max-h-[80vh] w-full object-contain"
          loading="lazy"
        />
        <figcaption className="mt-3 text-center text-base text-cream/85">
          {shot.alt}
          {screenshots.length > 1 ? (
            <span className="ml-2 text-cream/55">
              ({index + 1} / {screenshots.length})
            </span>
          ) : null}
        </figcaption>
      </figure>
    </div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const lightboxPrev = useCallback(() => {
    setLightboxIndex((current) => {
      if (current == null || project.screenshots.length === 0) return current;
      return (current - 1 + project.screenshots.length) % project.screenshots.length;
    });
  }, [project.screenshots.length]);

  const lightboxNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current == null || project.screenshots.length === 0) return current;
      return (current + 1) % project.screenshots.length;
    });
  }, [project.screenshots.length]);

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
    if (lightboxIndex != null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, lightboxIndex]);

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
    <>
      <div
        className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-6"
        role="presentation"
        onClick={onClose}
        aria-hidden={lightboxIndex != null ? true : undefined}
      >
        <div
          ref={panelRef}
          className="max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-cream shadow-xl sm:max-h-[90vh]"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={(event) => event.stopPropagation()}
          onKeyDown={trapFocus}
          inert={lightboxIndex != null ? true : undefined}
        >
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-ink/10 bg-cream px-5 py-4 sm:px-6">
            <div>
              <h2
                id={titleId}
                className="font-heading text-2xl font-semibold text-ink sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-base text-ink/70">{project.oneLiner}</p>
            </div>
            <button
              ref={closeBtnRef}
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
                <dd className="mt-1 text-base leading-relaxed text-ink/85">
                  {project.problem}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                  What I built
                </dt>
                <dd className="mt-1 text-base leading-relaxed text-ink/85">
                  {project.built}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                  Result
                </dt>
                <dd className="mt-1 text-base leading-relaxed text-ink/85">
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
                    className="bg-teal/10 px-2.5 py-1 text-sm font-medium text-teal"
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
                  <span className="bg-teal px-3 py-1.5 text-sm font-medium text-cream">
                    Open source
                  </span>
                ) : null}
                {project.links.github ? (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-ink/20 px-3 py-1.5 text-sm font-medium text-ink hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    {project.openSource ? "Open source on GitHub" : "GitHub"}
                  </a>
                ) : null}
                {project.links.demo ? (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-teal px-3 py-1.5 text-sm font-medium text-cream hover:bg-teal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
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
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {project.screenshots.map((shot, index) => (
                    <li key={shot.src}>
                      <button
                        type="button"
                        className="group block w-full overflow-hidden border border-ink/10 bg-ink/5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                        onClick={() => openLightbox(index)}
                        aria-label={`Open screenshot: ${shot.alt}`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          className="aspect-video w-full object-cover transition-opacity group-hover:opacity-90"
                          loading="lazy"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {lightboxIndex != null ? (
        <Lightbox
          screenshots={project.screenshots}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={lightboxPrev}
          onNext={lightboxNext}
        />
      ) : null}
    </>
  );
}
