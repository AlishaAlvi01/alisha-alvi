import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { accentThemes, isComingSoonProject } from "../accents";
import {
  type Project,
  type Room as RoomData,
} from "../content";
import "./Room.css";

type RoomProps = {
  room: RoomData;
  onBack: () => void;
  onOpenProject: (projectId: string) => void;
};

function JaaliOrnament() {
  return (
    <svg
      className="coming-soon-ornament"
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        d="M24 4 L44 24 L24 44 L4 24 Z M24 12 L36 24 L24 36 L12 24 Z"
      />
      <circle cx="24" cy="24" r="3" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function ProjectCardImage({ project }: { project: Project }) {
  const shot = project.screenshots[0];
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !shot || failed;

  return (
    <div className="project-frame-image" aria-hidden={showPlaceholder}>
      {showPlaceholder ? (
        <div className="project-placeholder" />
      ) : (
        <img
          src={shot.src}
          alt={shot.alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className="project-frame"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.35, delay: index * 0.06, ease: "easeOut" }
      }
    >
      <ProjectCardImage project={project} />

      <div className="project-frame-body">
        <div className="project-frame-title-row">
          <h3 className="project-frame-title">{project.title}</h3>
          {project.openSource ? (
            <span className="project-os-badge">Open source</span>
          ) : null}
        </div>

        <p className="project-frame-oneliner">{project.oneLiner}</p>

        <ul className="project-stack" aria-label="Tech stack">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="project-actions">
          <button type="button" className="primary" onClick={onOpen}>
            Details
          </button>
          {project.links.github ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          ) : null}
          {project.links.demo ? (
            <a href={project.links.demo} target="_blank" rel="noreferrer">
              Demo
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

function ComingSoon({ index }: { index: number }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className="coming-soon-frame"
      role="status"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.35, delay: index * 0.06, ease: "easeOut" }
      }
    >
      <JaaliOrnament />
      <h3>Coming soon</h3>
      <p>This room is still being furnished. Check back for the full story.</p>
    </motion.div>
  );
}

export default function Room({ room, onBack, onOpenProject }: RoomProps) {
  const theme = accentThemes[room.accent];
  const comingSoon = room.projects.every(isComingSoonProject);
  const liveProjects = comingSoon
    ? []
    : room.projects.filter((p) => !isComingSoonProject(p));

  const style = {
    "--room-accent": theme.solid,
    "--room-wall": theme.wall,
    "--room-pattern": theme.pattern,
    "--room-on-accent": theme.onSolid,
    "--room-plate-wash": theme.plateWash,
  } as CSSProperties;

  return (
    <div className="room" style={style}>
      <div className="room-wall-pattern" aria-hidden="true" />
      <div className="room-lamp" aria-hidden="true" />
      <div className="room-floor" aria-hidden="true" />

      <div className="room-inner">
        <button type="button" className="room-back-door" onClick={onBack}>
          <svg
            className="room-back-door-icon"
            viewBox="0 0 24 30"
            aria-hidden="true"
          >
            <rect
              x="3"
              y="2"
              width="18"
              height="26"
              rx="1"
              fill="#3d2618"
              stroke="#e8c878"
              strokeWidth="1.2"
            />
            <rect x="6" y="5" width="5.5" height="7" fill="#2a1810" stroke="#8b6348" strokeWidth="0.7" />
            <rect x="12.5" y="5" width="5.5" height="7" fill="#2a1810" stroke="#8b6348" strokeWidth="0.7" />
            <rect x="6" y="14" width="5.5" height="7" fill="#2a1810" stroke="#8b6348" strokeWidth="0.7" />
            <rect x="12.5" y="14" width="5.5" height="7" fill="#2a1810" stroke="#8b6348" strokeWidth="0.7" />
            <circle cx="16.5" cy="18" r="1.4" fill="#c9a24a" />
          </svg>
          Back to hall
        </button>

        <header className="room-header">
          <div className="room-nameplate">
            <div className="room-nameplate-wash" aria-hidden="true" />
            <h1>{room.name}</h1>
            <p className="room-nameplate-role">{room.role}</p>
            {room.period ? (
              <p className="room-nameplate-period">{room.period}</p>
            ) : null}
          </div>
          {room.intro ? (
            <p className="room-intro">{room.intro}</p>
          ) : null}
        </header>

        <section aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="sr-only">
            Projects
          </h2>

          <div className="room-projects">
            {comingSoon ? (
              <ComingSoon index={0} />
            ) : (
              liveProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={() => onOpenProject(project.id)}
                />
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
