import { useEffect, useState } from "react";
import Door, { wasDoorOpened } from "./components/Door";
import Footer from "./components/Footer";
import Hall from "./components/Hall";
import ProjectModal from "./components/ProjectModal";
import Room from "./components/Room";
import { getProject, getRoom } from "./content";

type Route =
  | { view: "hall" }
  | { view: "room"; roomId: string; projectId?: string };

function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, "") || "/";
  const parts = path.split("/").filter(Boolean);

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
  const [route, setRoute] = useState<Route>(() =>
    parseHash(window.location.hash),
  );
  const [introDone, setIntroDone] = useState(() => wasDoorOpened());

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

  const showDoor = !introDone && (route.view === "hall" || !room);

  return (
    <>
      <div className="flex min-h-svh flex-col bg-cream text-ink">
        <main className="flex-1">
          {route.view === "hall" || !room ? (
            <Hall onOpenRoom={(roomId) => setHash(`/room/${roomId}`)} />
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
      </div>

      {showDoor ? <Door onComplete={() => setIntroDone(true)} /> : null}
    </>
  );
}
