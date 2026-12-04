import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { storyPosition } from "@/lib/story";

/**
 * Fixed full-page WebGL scene that changes shape as the whole page scrolls. A scrim
 * dims it once the story is passed so section content stays readable.
 */
export default function CinematicBackground() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const hostRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    // A fresh canvas per mount: a disposed WebGL context cannot be reused.
    const canvas = document.createElement("canvas");
    canvas.className = "size-full";
    host.append(canvas);

    let cancelled = false;
    let cleanup = () => {};

    // Loaded on demand so three.js does not block the first paint.
    import("@/lib/scene")
      .then(({ createScene }) => {
        if (cancelled) return;
        const scene = createScene(canvas, reduceMotion);
        let raf = 0;
        let current = -1;
        let last = 0;
        let px = 0;
        let py = 0;
        let tpx = 0;
        let tpy = 0;
        let pointer = false;
        let burstAt = -Infinity;
        let began = 0;
        let lastY = window.scrollY;
        let speed = 0;
        const root = document.documentElement.style;

        const frame = (now: number) => {
          const { scene: target, past } = storyPosition();
          const ease = 1 - Math.exp(-(now - last) / 180);
          const dt = Math.min(100, Math.max(1, now - last));
          began ||= now;
          const intro = reduceMotion ? 1 : 1 - (1 - Math.min(1, (now - began) / 2800)) ** 3;
          const moved = Math.abs(window.scrollY - lastY) / dt;
          lastY = window.scrollY;
          speed += ((reduceMotion ? 0 : Math.min(1, moved / 4)) - speed) * 0.08;
          last = now;
          current = reduceMotion || current < 0 ? target : current + (target - current) * ease;
          px += (tpx - px) * 0.05;
          py += (tpy - py) * 0.05;
          if (scrimRef.current) scrimRef.current.style.opacity = String(0.6 * past);
          // The hero copy tilts with the same pointer, so text and scene share one space.
          root.setProperty("--px", px.toFixed(3));
          root.setProperty("--py", py.toFixed(3));
          scene.render(current, px, py, now / 1000, {
            intro,
            speed,
            travel: window.scrollY * 0.004,
            pointer,
            burst: (now - burstAt) / 1000,
          });
          if (!reduceMotion) raf = requestAnimationFrame(frame);
        };
        const redraw = () => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(frame);
        };
        const resize = () => {
          scene.resize();
          redraw();
        };
        const onPointer = (e: PointerEvent) => {
          if (reduceMotion || e.pointerType !== "mouse") return;
          pointer = true;
          tpx = (e.clientX / window.innerWidth - 0.5) * 2;
          tpy = (e.clientY / window.innerHeight - 0.5) * 2;
        };

        const onLeave = () => {
          pointer = false;
          tpx = tpy = 0;
        };
        const onClick = (e: MouseEvent) => {
          if (reduceMotion || (e.target as Element).closest("a, button, input, textarea, [role=dialog]")) return;
          burstAt = performance.now();
        };

        resize();
        setReady(true);
        const observer = new ResizeObserver(resize);
        observer.observe(host);
        // Reduced motion renders only on demand.
        if (reduceMotion) window.addEventListener("scroll", redraw, { passive: true });
        window.addEventListener("pointermove", onPointer, { passive: true });

        window.addEventListener("click", onClick);
        document.documentElement.addEventListener("pointerleave", onLeave);

        cleanup = () => {
          window.removeEventListener("click", onClick);
          document.documentElement.removeEventListener("pointerleave", onLeave);
          root.removeProperty("--px");
          root.removeProperty("--py");
          cancelAnimationFrame(raf);
          observer.disconnect();
          window.removeEventListener("scroll", redraw);
          window.removeEventListener("pointermove", onPointer);
          scene.dispose();
        };
      })
      // No WebGL: the page keeps its plain dark ground.
      .catch((err) => console.warn("3D background unavailable", err));

    return () => {
      cancelled = true;
      cleanup();
      canvas.remove();
    };
  }, [reduceMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--cinema-bg)]" aria-hidden>
      <div ref={hostRef} className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} />
      {!ready && (
        <p className="t-small absolute inset-x-0 bottom-3 text-center font-mono text-soft">Loading scene</p>
      )}
      <div ref={scrimRef} className="absolute inset-0 bg-[var(--cinema-bg)]" style={{ opacity: 0 }} />
    </div>
  );
}
