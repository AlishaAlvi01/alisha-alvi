import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { accentThemes } from "../accents";
import { profile, rooms, services, type Room } from "../content";
import "./Hall.css";

type HallProps = {
  onOpenRoom: (roomId: string) => void;
};

function CorridorDoorSvg({
  roomId,
  wood,
}: {
  roomId: string;
  wood: [string, string, string];
}) {
  const gradId = `cd-wood-${roomId}`;

  return (
    <svg
      className="corridor-leaf-svg"
      viewBox="0 0 100 160"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={wood[0]} />
          <stop offset="45%" stopColor={wood[1]} />
          <stop offset="100%" stopColor={wood[2]} />
        </linearGradient>
      </defs>

      <rect width="100" height="160" fill={`url(#${gradId})`} />
      <rect
        x="3"
        y="3"
        width="94"
        height="154"
        fill="none"
        stroke="#2a1810"
        strokeWidth="3.5"
      />
      <rect
        x="8"
        y="8"
        width="84"
        height="144"
        fill="none"
        stroke="#7a5240"
        strokeWidth="1.2"
        opacity="0.75"
      />

      {[
        [14, 16, 32, 38],
        [54, 16, 32, 38],
        [14, 62, 32, 38],
        [54, 62, 32, 38],
        [14, 108, 32, 40],
        [54, 108, 32, 40],
      ].map(([x, y, w, h]) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx="1.5"
            fill="#3d2618"
            stroke="#2a1810"
            strokeWidth="1"
            opacity="0.9"
          />
          <rect
            x={x + 4}
            y={y + 4}
            width={w - 8}
            height={h - 8}
            rx="1"
            fill="none"
            stroke="#8b6348"
            strokeWidth="1"
          />
          <path
            d={`M ${x + w / 2} ${y + 8} L ${x + w - 8} ${y + h / 2} L ${x + w / 2} ${y + h - 8} L ${x + 8} ${y + h / 2} Z`}
            fill="none"
            stroke="#9a7055"
            strokeWidth="0.9"
          />
        </g>
      ))}

      {[22, 50, 78, 106, 134].map((y) => (
        <g key={y}>
          <circle cx="10" cy={y} r="2.2" fill="#8a6a2a" />
          <circle cx="10" cy={y} r="1" fill="#e8c878" opacity="0.8" />
          <circle cx="90" cy={y} r="2.2" fill="#8a6a2a" />
          <circle cx="90" cy={y} r="1" fill="#e8c878" opacity="0.8" />
        </g>
      ))}

      <g transform="translate(78, 80)">
        <circle cx="0" cy="0" r="7" fill="#6a5220" stroke="#c9a24a" strokeWidth="1.4" />
        <circle cx="0" cy="0" r="4" fill="none" stroke="#e8c878" strokeWidth="1.4" />
        <circle cx="-1.5" cy="-1.5" r="1.5" fill="#f0d890" opacity="0.5" />
      </g>
    </svg>
  );
}

function CorridorArch({ roomId }: { roomId: string }) {
  const stoneId = `cd-stone-${roomId}`;
  return (
    <svg className="corridor-arch" viewBox="0 0 110 168" aria-hidden="true">
      <defs>
        <linearGradient id={stoneId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8a8074" />
          <stop offset="50%" stopColor="#6a6258" />
          <stop offset="100%" stopColor="#4a453e" />
        </linearGradient>
      </defs>
      <path
        d="M 8 168 L 8 48 Q 8 10 55 10 Q 102 10 102 48 L 102 168 L 90 168 L 90 50 Q 90 22 55 22 Q 20 22 20 50 L 20 168 Z"
        fill={`url(#${stoneId})`}
        stroke="#2e2a26"
        strokeWidth="1.5"
      />
      <path
        d="M 20 168 L 20 50 Q 20 22 55 22 Q 90 22 90 50 L 90 168"
        fill="none"
        stroke="#9a9084"
        strokeWidth="1.5"
        opacity="0.5"
      />
    </svg>
  );
}

function CorridorDoor({
  room,
  peeked,
  onPeek,
  onEnter,
}: {
  room: Room;
  peeked: boolean;
  onPeek: () => void;
  onEnter: () => void;
}) {
  const theme = accentThemes[room.accent];
  const canHoverRef = useRef(false);

  useEffect(() => {
    canHoverRef.current = window.matchMedia("(hover: hover) and (pointer: fine)")
      .matches;
  }, []);

  const handleClick = () => {
    if (!canHoverRef.current && !peeked) {
      onPeek();
      return;
    }
    onEnter();
  };

  return (
    <button
      type="button"
      className={`corridor-door${peeked ? " is-peek" : ""}`}
      style={{ "--door-accent": theme.solid } as CSSProperties}
      onClick={handleClick}
      onMouseEnter={() => {
        if (canHoverRef.current) onPeek();
      }}
      onFocus={onPeek}
      aria-label={`${room.name}: ${room.role}. Enter room.`}
    >
      <span className="corridor-plate">
        <span className="corridor-plate-name">{room.name}</span>
      </span>

      <span className="corridor-stage">
        <CorridorArch roomId={room.id} />
        <span className="corridor-glow" aria-hidden="true" />
        <span className="corridor-leaf-wrap">
          <CorridorDoorSvg roomId={room.id} wood={theme.wood} />
        </span>
        <span className="corridor-peek-label" aria-hidden={!peeked}>
          <span className="corridor-peek-name">{room.name}</span>
          <span className="corridor-peek-role">{room.role}</span>
        </span>
      </span>
    </button>
  );
}

export default function Hall({ onOpenRoom }: HallProps) {
  const reducedMotion = useReducedMotion();
  const [peekedId, setPeekedId] = useState<string | null>(null);
  const [zooming, setZooming] = useState<{
    roomId: string;
    accent: string;
  } | null>(null);
  const zoomTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (zoomTimer.current) window.clearTimeout(zoomTimer.current);
    };
  }, []);

  const enterRoom = (room: Room) => {
    if (zooming) return;

    if (reducedMotion) {
      onOpenRoom(room.id);
      return;
    }

    const accent = accentThemes[room.accent].solid;
    setZooming({ roomId: room.id, accent });
    zoomTimer.current = window.setTimeout(() => {
      onOpenRoom(room.id);
    }, 480);
  };

  return (
    <div className="hall">
      <div className="hall-inner">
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
          <ul className="hall-services mt-6">
            {services.map((service) => (
              <li key={service.title} className="hall-service-tile">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="rooms-heading">
          <h2
            id="rooms-heading"
            className="font-heading text-2xl font-semibold text-ink sm:text-3xl"
          >
            The corridor
          </h2>
          <p className="mt-2 text-base text-ink/70">
            Each door leads to a role. Hover or tap to peek, then step inside.
          </p>

          <div className="hall-corridor mt-6">
            <div className="hall-doors">
              {rooms.map((room) => (
                <CorridorDoor
                  key={room.id}
                  room={room}
                  peeked={peekedId === room.id}
                  onPeek={() => setPeekedId(room.id)}
                  onEnter={() => enterRoom(room)}
                />
              ))}
            </div>
            <div className="hall-corridor-floor" aria-hidden="true" />
          </div>
        </section>
      </div>

      {zooming ? (
        <motion.div
          className="hall-zoom"
          style={{ "--zoom-accent": zooming.accent } as CSSProperties}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 2.4 }}
          transition={{ duration: 0.48, ease: [0.45, 0.05, 0.55, 0.95] }}
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
