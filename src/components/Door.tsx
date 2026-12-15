import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import "./Door.css";

const STORAGE_KEY = "portfolio-door-opened";
const OPEN_MS = 1200;
const ENTER_MS = 800;
const RETURN_MS = 900;

type DoorPhase = "returning" | "idle" | "opening" | "entering" | "done";

type DoorProps = {
  onComplete: () => void;
  /** Play pull-back + door-close, then settle on the closed door. */
  returning?: boolean;
  onReturnComplete?: () => void;
};

function markDoorOpened() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* private mode / blocked storage */
  }
}

export function wasDoorOpened(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function clearDoorOpened() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* private mode / blocked storage */
  }
}

function BrassStuds({
  cols,
  rows,
  x,
  y,
  gapX,
  gapY,
  r = 3.2,
}: {
  cols: number;
  rows: number;
  x: number;
  y: number;
  gapX: number;
  gapY: number;
  r?: number;
}) {
  const studs = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cx = x + col * gapX;
      const cy = y + row * gapY;
      studs.push(
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={r} fill="#8a6a2a" />
          <circle cx={cx - 0.6} cy={cy - 0.7} r={r * 0.45} fill="#e8c878" opacity="0.85" />
          <circle cx={cx} cy={cy} r={r * 0.35} fill="#5c4518" opacity="0.35" />
        </g>,
      );
    }
  }
  return <g>{studs}</g>;
}

function CarvedPanel({
  x,
  y,
  w,
  h,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
}) {
  const inset = 6;
  const mid = 3;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="2"
        fill="#4a2f20"
        stroke="#2a1810"
        strokeWidth="1.2"
      />
      <rect
        x={x + inset}
        y={y + inset}
        width={w - inset * 2}
        height={h - inset * 2}
        rx="1.5"
        fill="none"
        stroke="#6b4530"
        strokeWidth="1.4"
      />
      <rect
        x={x + inset + mid}
        y={y + inset + mid}
        width={w - (inset + mid) * 2}
        height={h - (inset + mid) * 2}
        rx="1"
        fill="#3d2618"
        stroke="#7a5240"
        strokeWidth="0.8"
      />
      {/* floral diamond carving suggestion */}
      <path
        d={`M ${x + w / 2} ${y + inset + mid + 4}
           L ${x + w - inset - mid - 4} ${y + h / 2}
           L ${x + w / 2} ${y + h - inset - mid - 4}
           L ${x + inset + mid + 4} ${y + h / 2} Z`}
        fill="none"
        stroke="#8b6348"
        strokeWidth="1.1"
      />
      <circle
        cx={x + w / 2}
        cy={y + h / 2}
        r={Math.min(w, h) * 0.08}
        fill="#5c3a28"
        stroke="#9a7055"
        strokeWidth="0.8"
      />
    </g>
  );
}

function DoorLeaf({ side }: { side: "left" | "right" }) {
  const panels =
    side === "left"
      ? [
          { x: 18, y: 28, w: 72, h: 88 },
          { x: 98, y: 28, w: 72, h: 88 },
          { x: 18, y: 128, w: 72, h: 88 },
          { x: 98, y: 128, w: 72, h: 88 },
          { x: 18, y: 228, w: 72, h: 88 },
          { x: 98, y: 228, w: 72, h: 88 },
          { x: 18, y: 328, w: 72, h: 100 },
          { x: 98, y: 328, w: 72, h: 100 },
        ]
      : [
          { x: 18, y: 28, w: 72, h: 88 },
          { x: 98, y: 28, w: 72, h: 88 },
          { x: 18, y: 128, w: 72, h: 88 },
          { x: 98, y: 128, w: 72, h: 88 },
          { x: 18, y: 228, w: 72, h: 88 },
          { x: 98, y: 228, w: 72, h: 88 },
          { x: 18, y: 328, w: 72, h: 100 },
          { x: 98, y: 328, w: 72, h: 100 },
        ];

  return (
    <svg
      viewBox="0 0 188 460"
      className="door-leaf-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`wood-${side}`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#6b422e" />
          <stop offset="40%" stopColor="#4a2f20" />
          <stop offset="100%" stopColor="#3a2318" />
        </linearGradient>
        <linearGradient id={`wood-edge-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2a1810" />
          <stop offset="50%" stopColor="#5a3a28" />
          <stop offset="100%" stopColor="#2a1810" />
        </linearGradient>
      </defs>

      <rect width="188" height="460" fill={`url(#wood-${side})`} />
      <rect
        x="4"
        y="4"
        width="180"
        height="452"
        fill="none"
        stroke="#2a1810"
        strokeWidth="5"
      />
      <rect
        x="10"
        y="10"
        width="168"
        height="440"
        fill="none"
        stroke="#7a5240"
        strokeWidth="1.5"
        opacity="0.7"
      />

      {panels.map((p) => (
        <CarvedPanel key={`${p.x}-${p.y}`} {...p} />
      ))}

      {/* vertical stud rows */}
      <BrassStuds cols={1} rows={14} x={side === "left" ? 12 : 176} y={36} gapX={0} gapY={28} r={2.8} />
      <BrassStuds cols={1} rows={14} x={side === "left" ? 176 : 12} y={36} gapX={0} gapY={28} r={2.8} />
      {/* horizontal stud bands */}
      <BrassStuds cols={5} rows={1} x={40} y={22} gapX={26} gapY={0} r={3} />
      <BrassStuds cols={5} rows={1} x={40} y={118} gapX={26} gapY={0} r={3} />
      <BrassStuds cols={5} rows={1} x={40} y={218} gapX={26} gapY={0} r={3} />
      <BrassStuds cols={5} rows={1} x={40} y={318} gapX={26} gapY={0} r={3} />
      <BrassStuds cols={5} rows={1} x={40} y={438} gapX={26} gapY={0} r={3} />

      {/* handle / ring */}
      {side === "left" ? (
        <g transform="translate(148, 230)">
          <circle cx="0" cy="0" r="14" fill="#6a5220" stroke="#c9a24a" strokeWidth="2" />
          <circle cx="0" cy="0" r="8" fill="none" stroke="#e8c878" strokeWidth="2.2" />
          <circle cx="-3" cy="-3" r="3" fill="#f0d890" opacity="0.5" />
        </g>
      ) : (
        <g transform="translate(40, 230)">
          <circle cx="0" cy="0" r="14" fill="#6a5220" stroke="#c9a24a" strokeWidth="2" />
          <circle cx="0" cy="0" r="8" fill="none" stroke="#e8c878" strokeWidth="2.2" />
          <circle cx="-3" cy="-3" r="3" fill="#f0d890" opacity="0.5" />
        </g>
      )}
    </svg>
  );
}

function StoneArch() {
  return (
    <svg
      className="door-arch-svg"
      viewBox="0 0 420 560"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="stone" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8a8074" />
          <stop offset="45%" stopColor="#6a6258" />
          <stop offset="100%" stopColor="#4a453e" />
        </linearGradient>
        {/* Frame only — doorway opening stays open for light + leaves */}
        <path
          id="arch-frame"
          d="M 36 560 L 36 210
             Q 36 40 210 40
             Q 384 40 384 210
             L 384 560
             L 348 560 L 348 216
             Q 348 86 210 86
             Q 72 86 72 216
             L 72 560 Z"
        />
      </defs>

      <use href="#arch-frame" fill="url(#stone)" stroke="#2e2a26" strokeWidth="3" />

      {/* carved arch moulding */}
      <path
        d="M 58 560 L 58 214
           Q 58 68 210 68
           Q 362 68 362 214
           L 362 560"
        fill="none"
        stroke="#9a9084"
        strokeWidth="4"
        opacity="0.55"
      />
      <path
        d="M 72 560 L 72 216
           Q 72 86 210 86
           Q 348 86 348 216
           L 348 560"
        fill="none"
        stroke="#2e2a26"
        strokeWidth="2.5"
      />
      {/* keystone */}
      <path
        d="M 190 40 L 230 40 L 238 78 L 182 78 Z"
        fill="#7a7268"
        stroke="#3a3530"
        strokeWidth="1.5"
      />
      {/* stone joint lines */}
      {[120, 200, 280, 360, 440, 520].map((y) => (
        <line
          key={y}
          x1="36"
          y1={y}
          x2="72"
          y2={y}
          stroke="#4a453e"
          strokeWidth="1.2"
          opacity="0.7"
        />
      ))}
      {[120, 200, 280, 360, 440, 520].map((y) => (
        <line
          key={`r-${y}`}
          x1="348"
          y1={y}
          x2="384"
          y2={y}
          stroke="#4a453e"
          strokeWidth="1.2"
          opacity="0.7"
        />
      ))}
    </svg>
  );
}

export default function Door({
  onComplete,
  returning = false,
  onReturnComplete,
}: DoorProps) {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<DoorPhase>(
    returning ? "returning" : "idle",
  );
  /** After a return starts, flip to true on the next frame to animate closed. */
  const [returnSettling, setReturnSettling] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const onReturnCompleteRef = useRef(onReturnComplete);
  onReturnCompleteRef.current = onReturnComplete;

  const skip = () => {
    markDoorOpened();
    onCompleteRef.current();
  };

  const open = () => {
    if (phase !== "idle") return;

    if (reducedMotion) {
      setPhase("entering");
      return;
    }

    setPhase("opening");
  };

  useEffect(() => {
    if (phase !== "returning") return;

    const frame = window.requestAnimationFrame(() => setReturnSettling(true));
    const duration = reducedMotion ? 400 : RETURN_MS;
    const id = window.setTimeout(() => {
      setPhase("idle");
      onReturnCompleteRef.current?.();
    }, duration);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(id);
    };
  }, [phase, reducedMotion]);

  useEffect(() => {
    if (phase !== "opening") return;
    const id = window.setTimeout(() => setPhase("entering"), OPEN_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== "entering") return;
    const duration = reducedMotion ? 400 : ENTER_MS;
    const id = window.setTimeout(() => {
      markDoorOpened();
      setPhase("done");
      onCompleteRef.current();
    }, duration);
    return () => window.clearTimeout(id);
  }, [phase, reducedMotion]);

  const isReturning = phase === "returning";
  const entering = phase === "entering" || phase === "done";

  const doorsOpen = isReturning
    ? !reducedMotion && !returnSettling
    : phase === "opening" || phase === "entering" || phase === "done";

  const sceneScale = isReturning
    ? reducedMotion || returnSettling
      ? 1
      : 6
    : entering && !reducedMotion
      ? 6
      : 1;

  const overlayOpacity = entering ? 0 : 1;

  const returnTransitionSec = reducedMotion ? 0.4 : RETURN_MS / 1000;
  const openTransitionSec = reducedMotion ? 0 : OPEN_MS / 1000;
  const enterTransitionSec = reducedMotion ? 0.4 : ENTER_MS / 1000;

  return (
    <motion.div
      className="door-overlay"
      role="dialog"
      aria-label="Entrance"
      initial={
        isReturning
          ? reducedMotion
            ? { opacity: 0 }
            : { opacity: 1 }
          : false
      }
      animate={{ opacity: overlayOpacity }}
      transition={{
        duration: isReturning
          ? returnTransitionSec
          : entering
            ? enterTransitionSec
            : 0,
        ease: entering ? "easeIn" : "easeOut",
      }}
    >
      <button
        type="button"
        className="door-skip"
        onClick={skip}
        disabled={isReturning}
      >
        Skip intro
      </button>

      <motion.div
        className="door-scene"
        initial={
          isReturning && !reducedMotion ? { scale: 6 } : false
        }
        animate={{ scale: sceneScale }}
        transition={{
          duration: isReturning
            ? returnTransitionSec
            : enterTransitionSec,
          ease: [0.45, 0.05, 0.55, 0.95],
        }}
      >
        <p className="door-title">Open the door</p>

        <div className="door-stage">
          <StoneArch />

          {/* warm light behind doors */}
          <motion.div
            className="door-light"
            initial={
              isReturning && !reducedMotion ? { opacity: 1 } : { opacity: 0 }
            }
            animate={{ opacity: doorsOpen ? 1 : 0 }}
            transition={{
              duration: isReturning
                ? returnTransitionSec
                : reducedMotion
                  ? 0.3
                  : openTransitionSec,
              ease: isReturning ? "easeIn" : "easeOut",
            }}
            aria-hidden="true"
          />

          <div className="door-leaves" aria-hidden="true">
            <motion.div
              className="door-panel door-panel-left"
              initial={
                isReturning && !reducedMotion ? { rotateY: -105 } : false
              }
              animate={{
                rotateY: doorsOpen && !reducedMotion ? -105 : 0,
              }}
              transition={{
                duration: isReturning
                  ? returnTransitionSec
                  : openTransitionSec,
                ease: [0.4, 0.0, 0.2, 1],
              }}
            >
              <DoorLeaf side="left" />
            </motion.div>
            <motion.div
              className="door-panel door-panel-right"
              initial={
                isReturning && !reducedMotion ? { rotateY: 105 } : false
              }
              animate={{
                rotateY: doorsOpen && !reducedMotion ? 105 : 0,
              }}
              transition={{
                duration: isReturning
                  ? returnTransitionSec
                  : openTransitionSec,
                ease: [0.4, 0.0, 0.2, 1],
              }}
            >
              <DoorLeaf side="right" />
            </motion.div>
          </div>
        </div>

        <button
          type="button"
          className="door-open-btn"
          onClick={open}
          disabled={phase !== "idle"}
        >
          Open the door
        </button>
      </motion.div>
    </motion.div>
  );
}
