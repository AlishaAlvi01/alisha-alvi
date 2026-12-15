import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import { accentThemes } from "../accents";
import {
  profile,
  rooms,
  services,
  type AccentColor,
  type Room,
} from "../content";
import "./Hall.css";

type HallProps = {
  onOpenRoom: (roomId: string) => void;
  /** True once the door intro has finished (or was skipped / already seen). */
  introReady?: boolean;
};

const SERVICE_ACCENTS: AccentColor[] = [
  "teal",
  "saffron",
  "coral",
  "sky",
  "mint",
];

function RevealSection({
  children,
  reduced,
  className,
  "aria-labelledby": labelledBy,
}: {
  children: ReactNode;
  reduced: boolean;
  className?: string;
  "aria-labelledby"?: string;
}) {
  if (reduced) {
    return (
      <section className={className} aria-labelledby={labelledBy}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      className={className}
      aria-labelledby={labelledBy}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

function BrassLantern({ side }: { side: "left" | "right" }) {
  const reduced = useReducedMotion();
  return (
    <div
      className={`hall-lantern hall-lantern-${side}${reduced ? "" : " is-sway"}`}
      aria-hidden="true"
    >
      <div className="hall-lantern-glow" />
      <svg viewBox="0 0 40 72" width="100%" height="auto">
        <line
          x1="20"
          y1="0"
          x2="20"
          y2="10"
          stroke="#c9a24a"
          strokeWidth="1.4"
        />
        <circle cx="20" cy="12" r="2.2" fill="#e8c878" stroke="#6a5220" strokeWidth="0.8" />
        <path
          d="M12 18 H28 L26 28 H14 Z"
          fill="#8a6a2a"
          stroke="#c9a24a"
          strokeWidth="1"
        />
        <rect
          x="13"
          y="28"
          width="14"
          height="22"
          rx="1"
          fill="#6a5220"
          stroke="#e8c878"
          strokeWidth="1.1"
        />
        <rect
          x="15.5"
          y="31"
          width="9"
          height="16"
          fill="#ffe7a0"
          opacity="0.55"
        />
        <path
          d="M13 50 H27 L24 58 H16 Z"
          fill="#8a6a2a"
          stroke="#c9a24a"
          strokeWidth="0.9"
        />
        <circle cx="20" cy="62" r="2" fill="#c9a24a" />
      </svg>
    </div>
  );
}

function JharokhaFrame() {
  return (
    <svg
      className="hall-jharokha-frame"
      viewBox="0 0 400 280"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="jh-wood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7a5240" />
          <stop offset="45%" stopColor="#5b3a29" />
          <stop offset="100%" stopColor="#3a2318" />
        </linearGradient>
        <linearGradient id="jh-brass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e8c878" />
          <stop offset="100%" stopColor="#8a6a2a" />
        </linearGradient>
      </defs>
      {/* Outer arched niche */}
      <path
        d="M 28 270 L 28 90 Q 28 28 200 28 Q 372 28 372 90 L 372 270
           L 352 270 L 352 96 Q 352 48 200 48 Q 48 48 48 96 L 48 270 Z"
        fill="url(#jh-wood)"
        stroke="#2a1810"
        strokeWidth="2"
      />
      <path
        d="M 48 270 L 48 96 Q 48 48 200 48 Q 352 48 352 96 L 352 270"
        fill="none"
        stroke="url(#jh-brass)"
        strokeWidth="2"
        opacity="0.7"
      />
      {/* Inner moulding */}
      <path
        d="M 58 262 L 58 100 Q 58 58 200 58 Q 342 58 342 100 L 342 262"
        fill="none"
        stroke="#9a7055"
        strokeWidth="1.4"
        opacity="0.65"
      />
      {/* Keystone */}
      <path
        d="M 186 28 L 214 28 L 220 52 L 180 52 Z"
        fill="#6a5220"
        stroke="#c9a24a"
        strokeWidth="1.2"
      />
      {/* Side brackets */}
      {[70, 130, 190, 240].map((y) => (
        <g key={y}>
          <line x1="28" y1={y} x2="48" y2={y} stroke="#4a2f20" strokeWidth="1.2" />
          <line x1="352" y1={y} x2="372" y2={y} stroke="#4a2f20" strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  );
}

function ServiceIcon({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 32 32",
    className: "hall-service-icon",
    "aria-hidden": true as const,
  };

  switch (index) {
    case 0: // WhatsApp / chat
      return (
        <svg {...common}>
          <path
            fill="currentColor"
            d="M16 4a11 11 0 0 0-9.5 16.5L5 28l7.7-1.6A11 11 0 1 0 16 4zm0 2a9 9 0 0 1 7.6 13.8l-.3.4.5 2.9-2.9-.5-.4.3A9 9 0 1 1 16 6zm-4.2 5.2c.3-.1.6-.1.8.4l.9 2.1c.1.3 0 .5-.2.7l-.5.6c-.2.2-.1.4.1.7a7.5 7.5 0 0 0 3.3 3.2c.3.2.5.2.7 0l.7-.7c.2-.2.4-.2.7-.1l2.1.9c.4.2.5.4.4.8-.3 1.3-1.6 2.1-2.9 1.9-3.3-.5-6.4-3.4-7.5-6.6-.4-1.2.3-2.7 1.6-3.1z"
          />
        </svg>
      );
    case 1: // Airtable / grid
      return (
        <svg {...common}>
          <rect x="4" y="6" width="24" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
          <path stroke="currentColor" strokeWidth="2" d="M4 14h24M4 22h24M12 6v20M20 6v20" />
        </svg>
      );
    case 2: // CRM / funnel
      return (
        <svg {...common}>
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            d="M6 7h20l-6 8v7l-4 3v-10L6 7z"
          />
        </svg>
      );
    case 3: // Apps / devices
      return (
        <svg {...common}>
          <rect x="3" y="8" width="16" height="12" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="21" y="10" width="8" height="14" rx="1.2" fill="none" stroke="currentColor" strokeWidth="2" />
          <path stroke="currentColor" strokeWidth="2" d="M8 24h6" />
        </svg>
      );
    default: // Scheduler / calendar
      return (
        <svg {...common}>
          <rect x="5" y="7" width="22" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
          <path stroke="currentColor" strokeWidth="2" d="M5 13h22M11 5v4M21 5v4" />
          <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M10 18h4M16 18h6M10 22h8" />
        </svg>
      );
  }
}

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

function Takhti({ room, expanded }: { room: Room; expanded: boolean }) {
  return (
    <span className="takhti" aria-hidden={!expanded}>
      <span className="takhti-nail" />
      <span className="takhti-chains" aria-hidden="true">
        <span className="takhti-chain" />
        <span className="takhti-chain" />
      </span>
      <span className="takhti-board">
        <span className="takhti-name">{room.name}</span>
        <span className="takhti-details">
          <span>
            <span className="takhti-role">{room.role}</span>
            {room.period ? (
              <span className="takhti-period">{room.period}</span>
            ) : null}
          </span>
        </span>
      </span>
    </span>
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

  const label = room.period
    ? `${room.name}: ${room.role}, ${room.period}. Enter room.`
    : `${room.name}: ${room.role}. Enter room.`;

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
      aria-label={label}
    >
      <span className="corridor-stage">
        <CorridorArch roomId={room.id} />
        <span className="corridor-glow" aria-hidden="true" />
        <span className="corridor-leaf-wrap">
          <CorridorDoorSvg roomId={room.id} wood={theme.wood} />
        </span>
        <Takhti room={room} expanded={peeked} />
      </span>
    </button>
  );
}

function NameReveal({ ready, reduced }: { ready: boolean; reduced: boolean }) {
  const words = profile.name.split(/\s+/);

  if (reduced) {
    return <h1 className="hall-name">{profile.name}</h1>;
  }

  return (
    <h1 className="hall-name" aria-label={profile.name}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="hall-name-word"
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{
            duration: 0.32,
            delay: index * 0.18,
            ease: "easeOut",
          }}
          aria-hidden="true"
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}

export default function Hall({ onOpenRoom, introReady = true }: HallProps) {
  const reducedMotion = useReducedMotion();
  const reduced = !!reducedMotion;
  const [peekedId, setPeekedId] = useState<string | null>(null);
  const [zooming, setZooming] = useState<{
    roomId: string;
    accent: string;
  } | null>(null);
  const zoomTimer = useRef<number | null>(null);
  const revealReady = reduced || introReady;

  useEffect(() => {
    return () => {
      if (zoomTimer.current) window.clearTimeout(zoomTimer.current);
    };
  }, []);

  const enterRoom = (room: Room) => {
    if (zooming) return;

    if (reduced) {
      onOpenRoom(room.id);
      return;
    }

    const accent = accentThemes[room.accent].solid;
    setZooming({ roomId: room.id, accent });
    zoomTimer.current = window.setTimeout(() => {
      onOpenRoom(room.id);
    }, 480);
  };

  const titleDelay = reduced ? 0 : 0.42;
  const pitchDelay = reduced ? 0 : 0.62;

  return (
    <div className="hall">
      <div className="hall-wall-pattern" aria-hidden="true" />

      <div className="hall-inner">
        <header className="hall-diwan">
          <BrassLantern side="left" />
          <BrassLantern side="right" />

          <div className="hall-jharokha">
            <JharokhaFrame />
            <div className="hall-jharokha-content">
              <NameReveal ready={revealReady} reduced={reduced} />

              {reduced ? (
                <>
                  <p className="hall-title">{profile.title}</p>
                  <p className="hall-pitch">{profile.pitch}</p>
                </>
              ) : (
                <>
                  <motion.p
                    className="hall-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={
                      revealReady
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 10 }
                    }
                    transition={{
                      duration: 0.32,
                      delay: titleDelay,
                      ease: "easeOut",
                    }}
                  >
                    {profile.title}
                  </motion.p>
                  <motion.p
                    className="hall-pitch"
                    initial={{ opacity: 0, y: 10 }}
                    animate={
                      revealReady
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 10 }
                    }
                    transition={{
                      duration: 0.34,
                      delay: pitchDelay,
                      ease: "easeOut",
                    }}
                  >
                    {profile.pitch}
                  </motion.p>
                </>
              )}
            </div>
          </div>
        </header>

        <RevealSection
          reduced={reduced}
          aria-labelledby="services-heading"
        >
          <h2 id="services-heading" className="hall-section-title">
            What I do
          </h2>
          <ul className="hall-services" style={{ marginTop: "1.5rem" }}>
            {services.map((service, index) => {
              const accent = SERVICE_ACCENTS[index % SERVICE_ACCENTS.length];
              const theme = accentThemes[accent];
              return (
                <li
                  key={service.title}
                  className="hall-service-tile"
                  style={{ "--tile-accent": theme.solid } as CSSProperties}
                >
                  <ServiceIcon index={index} />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </li>
              );
            })}
          </ul>
        </RevealSection>

        <RevealSection
          reduced={reduced}
          aria-labelledby="rooms-heading"
        >
          <h2 id="rooms-heading" className="hall-section-title">
            Work Experience
          </h2>
          <p className="hall-section-sub">
            Each door is a role. Hover or tap to peek inside.
          </p>

          <div className="hall-corridor" style={{ marginTop: "1.5rem" }}>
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
        </RevealSection>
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
