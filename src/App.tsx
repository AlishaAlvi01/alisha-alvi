import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import BackToEntrance from "./components/BackToEntrance";
import Door, {
  clearDoorOpened,
  wasDoorOpened,
} from "./components/Door";
import Footer from "./components/Footer";
import Hall from "./components/Hall";
import ProjectModal from "./components/ProjectModal";
import Room from "./components/Room";
import { getProject, getRoom } from "./content";

type Route =
  | { view: "door" }
  | { view: "hall" }
  | { view: "room"; roomId: string; projectId?: string };

function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, "") || "/";
  const parts = path.split("/").filter(Boolean);

  if (parts[0] === "door") {
    return { view: "door" };
  }

  if (parts[0] === "room" && parts[1]) {
    return {
      view: "room",
      roomId: parts[1],
      projectId: parts[2],
    };
  }

  return { view: "hall" };
}

function setHash(path: string) {
  window.location.hash = path;
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const [route, setRoute] = useState<Route>(() =>
    parseHash(window.location.hash),
  );
  const [introDone, setIntroDone] = useState(() => {
    const initial = parseHash(window.location.hash);
    if (initial.view === "door") return false;
    return wasDoorOpened();
  });
  const [doorReturn, setDoorReturn] = useState(false);
  const [doorInstance, setDoorInstance] = useState(0);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onHashChange);

    if (!window.location.hash || window.location.hash === "#") {
      setHash("/");
    }

    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const room =
    route.view === "room" ? getRoom(route.roomId) : undefined;
  const project =
    route.view === "room" && route.projectId
      ? getProject(route.roomId, route.projectId)
      : undefined;

  useEffect(() => {
    if (route.view === "room" && !room) {
      setHash("/");
    }
  }, [route, room]);

  useEffect(() => {
    if (route.view === "room" && route.projectId && room && !project) {
      setHash(`/room/${route.roomId}`);
    }
  }, [route, room, project]);

  const showDoor =
    route.view === "door" ||
    (!introDone && (route.view === "hall" || !room));

  const handleDoorComplete = () => {
    setDoorReturn(false);
    setIntroDone(true);
    setHash("/");
  };

  const goToEntrance = () => {
    clearDoorOpened();
    setDoorInstance((n) => n + 1);
    setDoorReturn(true);
    setIntroDone(false);
    setHash("/door");
  };

  return (
    <>
      <motion.div
        className="flex min-h-svh flex-col bg-cream text-ink"
        initial={false}
        animate={{ opacity: doorReturn ? 0 : 1 }}
        transition={{
          duration: doorReturn ? (reducedMotion ? 0.35 : 0.45) : 0,
          ease: "easeOut",
        }}
      >
        <main className={`flex-1 ${showDoor ? "" : "pt-14"}`}>
          {route.view === "hall" || route.view === "door" || !room ? (
            <Hall
              introReady={introDone}
              onOpenRoom={(roomId) => setHash(`/room/${roomId}`)}
            />
          ) : (
            <Room
              room={room}
              onBack={() => setHash("/")}
              onOpenProject={(projectId) =>
                setHash(`/room/${room.id}/${projectId}`)
              }
            />
          )}
        </main>

        <Footer />

        {room && project ? (
          <ProjectModal
            project={project}
            onClose={() => setHash(`/room/${room.id}`)}
          />
        ) : null}
      </motion.div>

      {!showDoor ? <BackToEntrance onClick={goToEntrance} /> : null}

      {showDoor ? (
        <Door
          key={doorInstance}
          returning={doorReturn}
          onComplete={handleDoorComplete}
          onReturnComplete={() => setDoorReturn(false)}
        />
      ) : null}
    </>
  );
}
