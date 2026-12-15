import { profile, rooms, services, type AccentColor, type Room } from "../content";

const accentClasses: Record<AccentColor, string> = {
  teal: "bg-teal",
  mint: "bg-mint",
  coral: "bg-coral",
  saffron: "bg-saffron",
  sky: "bg-sky",
  walnut: "bg-walnut",
};

type HallProps = {
  onOpenRoom: (roomId: string) => void;
};

function RoomCard({ room, onOpen }: { room: Room; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group w-full text-left border border-ink/10 bg-white/40 px-5 py-6 transition-colors hover:border-ink/25 hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
    >
      <span
        className={`mb-4 block h-1.5 w-12 ${accentClasses[room.accent]}`}
        aria-hidden="true"
      />
      <h3 className="font-heading text-xl font-semibold text-ink sm:text-2xl">
        {room.name}
      </h3>
      <p className="mt-1 text-sm font-medium text-ink/70">{room.role}</p>
      {room.period ? (
        <p className="mt-1 text-xs uppercase tracking-wide text-ink/50">
          {room.period}
        </p>
      ) : null}
      {room.intro ? (
        <p className="mt-3 text-sm leading-relaxed text-ink/80">{room.intro}</p>
      ) : null}
      <p className="mt-4 text-sm font-medium text-teal group-hover:underline">
        Enter room →
      </p>
    </button>
  );
}

export default function Hall({ onOpenRoom }: HallProps) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-5 py-16 sm:px-8 sm:py-20">
      <header className="max-w-2xl">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 font-heading text-lg font-medium text-teal sm:text-xl">
          {profile.title}
        </p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">
          {profile.pitch}
        </p>
      </header>

      <section aria-labelledby="services-heading">
        <h2
          id="services-heading"
          className="font-heading text-2xl font-semibold text-ink sm:text-3xl"
        >
          What I do
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.title}
              className="border-l-2 border-mint pl-4"
            >
              <h3 className="font-heading text-base font-semibold text-ink">
                {service.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="rooms-heading">
        <h2
          id="rooms-heading"
          className="font-heading text-2xl font-semibold text-ink sm:text-3xl"
        >
          Rooms
        </h2>
        <p className="mt-2 text-sm text-ink/70">
          Step into a role to see the systems and apps I built there.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onOpen={() => onOpenRoom(room.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
