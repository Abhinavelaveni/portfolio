import { useEffect, useRef, useState } from "react";
import { FRAME_COUNT, FrameSequence, frameUrl, pickOptions } from "@/lib/frameSequence";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const LERP = 0.14;
const PARALLAX_PX = 12;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Fixed full-page canvas that plays the frame sequence across the whole page scroll
 * (frame 001 at the top, frame 240 at the bottom). A scrim darkens it once the
 * hero is passed so section content stays readable.
 */
export default function CinematicBackground() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLParagraphElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const opts = pickOptions();
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--cinema-bg").trim() || "#05060a";

    let dpr = 1;
    let target = 0;
    let current = 0;
    let scrollY = 0;
    let px = 0;
    let py = 0;
    let tpx = 0;
    let tpy = 0;
    let raf = 0;
    let lastKey = "";
    let shown = false;

    const seq = new FrameSequence(
      opts,
      ({ loaded, total, priorityReady }) => {
        if (loaderRef.current) {
          loaderRef.current.style.opacity = loaded >= total ? "0" : priorityReady ? "0.5" : "1";
          loaderRef.current.textContent = `Loading film ${Math.round((loaded / total) * 100)}%`;
        }
      },
      () => schedule(),
    );

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2, 2000 / Math.max(rect.width, 1));
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      lastKey = "";
      schedule();
    };

    const readScroll = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      scrollY = window.scrollY;
      target = range > 0 ? clamp01(scrollY / range) : 0;
    };

    const draw = () => {
      const index = Math.min(FRAME_COUNT - 1, Math.round(current * (FRAME_COUNT - 1)));
      const bmp = seq.get(index);
      if (!bmp) return;
      const key = `${index}|${bmp.width}|${px.toFixed(3)}|${py.toFixed(3)}|${canvas.width}x${canvas.height}`;
      if (key === lastKey) return;
      lastKey = key;

      const cw = canvas.width;
      const ch = canvas.height;
      const cover = Math.max(cw / bmp.width, ch / bmp.height);
      // Always cover the full screen, portrait included; the subject sits near the centre of every frame.
      const base = cover;
      const scale = base * (finePointer ? 1.04 : 1);
      const w = bmp.width * scale;
      const h = bmp.height * scale;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cw, ch);
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(bmp, (cw - w) / 2 + px * PARALLAX_PX * dpr, (ch - h) / 2 + py * PARALLAX_PX * dpr, w, h);

      if (!shown) {
        shown = true;
        setReady(true);
      }
    };

    const updateOverlays = () => {
      // Clear over the hero, then settle to a readable dim for the content sections.
      const dim = 0.4 + 0.4 * clamp01((scrollY - window.innerHeight * 0.3) / (window.innerHeight * 0.7));
      if (scrimRef.current) scrimRef.current.style.opacity = String(dim);
    };

    const tick = () => {
      raf = 0;
      readScroll();
      current = reduceMotion ? target : current + (target - current) * LERP;
      px += (tpx - px) * 0.08;
      py += (tpy - py) * 0.08;
      const settled =
        Math.abs(target - current) < 0.0003 && Math.abs(tpx - px) < 0.002 && Math.abs(tpy - py) < 0.002;
      if (settled) {
        current = target;
        px = tpx;
        py = tpy;
      }
      draw();
      updateOverlays();
      if (!settled) schedule();
    };

    function schedule() {
      if (!raf) raf = requestAnimationFrame(tick);
    }

    const onPointer = (e: PointerEvent) => {
      if (!finePointer || reduceMotion || e.pointerType !== "mouse") return;
      tpx = (e.clientX / window.innerWidth - 0.5) * 2;
      tpy = (e.clientY / window.innerHeight - 0.5) * 2;
      schedule();
    };

    resize();
    readScroll();
    current = target;
    updateOverlays();
    seq.start();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // Page height changes as sections load or expand, which shifts progress.
    const bodyRo = new ResizeObserver(schedule);
    bodyRo.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      bodyRo.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", onPointer);
      seq.dispose();
    };
  }, [reduceMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {/* Poster doubles as the pre-load fallback; the canvas fades in over it. */}
      <img src={frameUrl(0)} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 size-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
      />
      <div ref={scrimRef} className="absolute inset-0 bg-[var(--cinema-bg)]" style={{ opacity: 0.4 }} />


      <p
        ref={loaderRef}
        className="absolute right-6 top-20 text-[13px] text-foreground/70 transition-opacity duration-500"
      >
        Loading film
      </p>
    </div>
  );
}
