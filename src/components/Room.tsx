import {
  type AccentColor,
  type Project,
  type Room as RoomData,
} from "../content";

const accentClasses: Record<AccentColor, string> = {
  teal: "bg-teal",
  mint: "bg-mint",
  coral: "bg-coral",
  saffron: "bg-saffron",
  sky: "bg-sky",
  walnut: "bg-walnut",
};

type RoomProps = {
  room: RoomData;
  onBack: () => void;
  onOpenProject: (projectId: string) => void;
};

function ProjectCard({
  project,
  accent,
  onOpen,
}: {
  project: Project;
  accent: AccentColor;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full w-full flex-col border border-ink/10 bg-white/40 p-5 text-left transition-colors hover:border-ink/25 hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
    >
      <span
        className={`mb-3 block h-1 w-8 ${accentClasses[accent]}`}
        aria-hidden="true"
      />
      <h3 className="font-heading text-lg font-semibold text-ink">
        {project.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">
        {project.oneLiner}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 3).map((item) => (
          <span
            key={item}
            className="bg-ink/5 px-2 py-0.5 text-xs text-ink/70"
          >
            {item}
          </span>
        ))}
        {project.stack.length > 3 ? (
          <span className="px-1 text-xs text-ink/50">
            +{project.stack.length - 3}
          </span>
        ) : null}
      </div>
      <p className="mt-4 text-sm font-medium text-teal group-hover:underline">
        View project →
      </p>
    </button>
  );
}

export default function Room({ room, onBack, onOpenProject }: RoomProps) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="text-sm font-medium text-ink/60 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        >
          ← Back to hall
        </button>
      </div>

      <header className="max-w-2xl">
        <span
          className={`mb-4 block h-1.5 w-14 ${accentClasses[room.accent]}`}
          aria-hidden="true"
        />
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
          {room.name}
        </h1>
        <p className="mt-2 font-heading text-lg font-medium text-ink/80">
          {room.role}
        </p>
        {room.period ? (
          <p className="mt-1 text-sm uppercase tracking-wide text-ink/50">
            {room.period}
          </p>
        ) : null}
        {room.intro ? (
          <p className="mt-5 text-base leading-relaxed text-ink/80">
            {room.intro}
          </p>
        ) : null}
      </header>

      <section aria-labelledby="projects-heading">
        <h2
          id="projects-heading"
          className="font-heading text-2xl font-semibold text-ink"
        >
          Projects
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {room.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              accent={room.accent}
              onOpen={() => onOpenProject(project.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
