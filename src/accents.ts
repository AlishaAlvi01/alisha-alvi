import type { AccentColor } from "./content";

export type AccentTheme = {
  /** CSS color for solid accents (frames, chips) */
  solid: string;
  /** Soft wall tint behind the room */
  wall: string;
  /** Pattern stroke on the wall */
  pattern: string;
  /** Text/UI color that contrasts on the accent solid */
  onSolid: string;
  /** Soft wash for brass-plate backdrop */
  plateWash: string;
  /** Corridor door wood gradient stops (accent-tinted walnut) */
  wood: [string, string, string];
};

export const accentThemes: Record<AccentColor, AccentTheme> = {
  teal: {
    solid: "#0f766e",
    wall: "#d9ebe8",
    pattern: "#0f766e",
    onSolid: "#fff8ee",
    plateWash: "rgba(15, 118, 110, 0.12)",
    wood: ["#4a5540", "#3a4030", "#2e3528"],
  },
  mint: {
    solid: "#2dd4bf",
    wall: "#dff7f2",
    pattern: "#0f766e",
    onSolid: "#10211f",
    plateWash: "rgba(45, 212, 191, 0.18)",
    wood: ["#4a5c50", "#3a4a40", "#2e3a34"],
  },
  coral: {
    solid: "#e85d3c",
    wall: "#fde8e2",
    pattern: "#c2410c",
    onSolid: "#10211f",
    plateWash: "rgba(255, 122, 89, 0.16)",
    wood: ["#6b3e30", "#4a2a20", "#3a2018"],
  },
  saffron: {
    solid: "#d97706",
    wall: "#f7edd4",
    pattern: "#b45309",
    onSolid: "#10211f",
    plateWash: "rgba(245, 183, 0, 0.2)",
    wood: ["#6b4e28", "#4a3618", "#3a2a14"],
  },
  sky: {
    solid: "#0284c7",
    wall: "#dceef8",
    pattern: "#0369a1",
    onSolid: "#fff8ee",
    plateWash: "rgba(56, 189, 248, 0.18)",
    wood: ["#3e4e5c", "#2e3a48", "#243040"],
  },
  walnut: {
    solid: "#5b3a29",
    wall: "#ebe0d6",
    pattern: "#5b3a29",
    onSolid: "#fff8ee",
    plateWash: "rgba(91, 58, 41, 0.14)",
    wood: ["#6b422e", "#4a2f20", "#3a2318"],
  },
};

export function isComingSoonProject(project: {
  id: string;
  title: string;
}): boolean {
  return project.id === "todo" || project.title === "TODO";
}
