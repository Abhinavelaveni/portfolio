/** Chapter position (0..chapters-1) of the pinned story, and of the 3D scene, from the page scroll. */
export const CHAPTERS = 4;

// Below the story the shape walks back and forth, one formation per section.
const SECTIONS: [id: string, shape: number][] = [
  ["about", 2],
  ["skills", 1],
  ["projects", 0],
  ["experience", 1],
  ["services", 2],
  ["contact", 3],
];

/** Linear interpolation over [scrollY, value] stops sorted by scrollY. */
export function interpolate(y: number, stops: [number, number][]) {
  const next = stops.findIndex(([at]) => at > y);
  if (next === 0) return stops[0][1];
  if (next < 0) return stops[stops.length - 1][1];
  const [a, from] = stops[next - 1];
  const [b, to] = stops[next];
  return from + ((to - from) * (y - a)) / (b - a);
}

/** Strength (0..1) of a click's shockwave at `distance` from the centre, `age` seconds after it. */
export function shockwave(distance: number, age: number) {
  if (!(age >= 0 && age < 4)) return 0;
  return Math.exp(-age * 1.6 - (distance - age * 7) ** 2 * 0.6);
}

export function storyPosition() {
  const home = document.getElementById("home");
  if (!home) return { position: 0, scene: 0, past: 0 };
  const y = window.scrollY;
  const span = Math.max(home.offsetHeight - window.innerHeight, 1);
  const position = Math.min(1, Math.max(0, y / span)) * (CHAPTERS - 1);
  const end = document.documentElement.scrollHeight - window.innerHeight;
  const stops: [number, number][] = [
    [0, 0],
    [span, CHAPTERS - 1],
  ];
  for (const [id, shape] of SECTIONS) {
    const el = document.getElementById(id);
    // The last sections may never reach the top of the screen, so cap at the end of the page.
    if (el) stops.push([Math.min(end, el.getBoundingClientRect().top + y), shape]);
  }
  // 0 while the story is pinned, 1 once the page has scrolled a screen beyond it.
  const past = Math.min(1, Math.max(0, (y - span) / window.innerHeight));
  return { position, scene: interpolate(y, stops), past };
}
