/**
 * Frame-sequence loader. Frames live in public/sequence/frame-001.webp …
 * (generated from frames/ by tools/optimize-frames.py). Frames are fetched in a
 * priority order (first frames, then a coarse pass, then the gaps), decoded off
 * the main thread into size-capped ImageBitmaps and cached by index.
 */

export const FRAME_COUNT = 240;
const BASE = "/sequence";

export const frameUrl = (index: number) => `${BASE}/frame-${String(index + 1).padStart(3, "0")}.webp`;

export interface SequenceOptions {
  /** Max decoded bitmap width in px — bounds memory use. */
  maxWidth: number;
  /** Load every Nth frame only (low-power devices). Renderer falls back to nearest loaded. */
  stride: number;
  concurrency: number;
  priorityCount: number;
}

export function pickOptions(): SequenceOptions {
  const nav = navigator as Navigator & { deviceMemory?: number };
  const lowPower =
    window.matchMedia("(pointer: coarse)").matches || (nav.deviceMemory ?? 8) <= 4 || (nav.hardwareConcurrency ?? 8) <= 4;
  return lowPower
    ? { maxWidth: 854, stride: 2, concurrency: 4, priorityCount: 12 }
    : { maxWidth: 1280, stride: 1, concurrency: 6, priorityCount: 24 };
}

/** Indices in load order: a priority head, then a coarse pass, then the remaining gaps. */
export function loadOrder(count: number, stride: number, priorityCount: number): number[] {
  const wanted = (i: number) => i % stride === 0 || i === count - 1;
  const seen = new Set<number>();
  const order: number[] = [];
  const push = (i: number) => {
    if (i < count && wanted(i) && !seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  };
  for (let i = 0; i < priorityCount; i++) push(i);
  for (let i = 0; i < count; i += 8) push(i);
  push(count - 1);
  for (let i = 0; i < count; i += 2) push(i);
  for (let i = 0; i < count; i++) push(i);
  return order;
}

export class FrameSequence {
  readonly count = FRAME_COUNT;
  private bitmaps = new Map<number, ImageBitmap>();
  private failed = new Set<number>();
  private controller = new AbortController();
  private total = 0;
  private settled = 0;
  private priorityDone = false;

  private opts: SequenceOptions;
  private onProgress: (info: { loaded: number; total: number; priorityReady: boolean }) => void;
  private onFrame: (index: number) => void;

  constructor(
    opts: SequenceOptions,
    onProgress: (info: { loaded: number; total: number; priorityReady: boolean }) => void,
    onFrame: (index: number) => void,
  ) {
    this.opts = opts;
    this.onProgress = onProgress;
    this.onFrame = onFrame;
  }

  /** Nearest loaded frame at or below `index`, else the nearest above. */
  get(index: number): ImageBitmap | null {
    for (let i = index; i >= 0; i--) {
      const b = this.bitmaps.get(i);
      if (b) return b;
    }
    for (let i = index + 1; i < this.count; i++) {
      const b = this.bitmaps.get(i);
      if (b) return b;
    }
    return null;
  }

  start() {
    const order = loadOrder(this.count, this.opts.stride, this.opts.priorityCount);
    this.total = order.length;
    const priorityTotal = order.filter((i) => i < this.opts.priorityCount).length;
    let cursor = 0;
    let priorityLoaded = 0;

    const worker = async () => {
      while (cursor < order.length && !this.controller.signal.aborted) {
        const index = order[cursor++];
        await this.load(index);
        this.settled++;
        if (index < this.opts.priorityCount && ++priorityLoaded >= priorityTotal) this.priorityDone = true;
        this.onProgress({ loaded: this.settled, total: this.total, priorityReady: this.priorityDone });
      }
    };
    for (let i = 0; i < this.opts.concurrency; i++) void worker();
  }

  private async load(index: number, retry = true): Promise<void> {
    try {
      const res = await fetch(frameUrl(index), { signal: this.controller.signal });
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      const bitmap = await createImageBitmap(blob, { resizeWidth: this.opts.maxWidth, resizeQuality: "medium" });
      if (this.controller.signal.aborted) return bitmap.close();
      this.bitmaps.set(index, bitmap);
      this.onFrame(index);
    } catch {
      if (this.controller.signal.aborted) return;
      if (retry) return this.load(index, false);
      this.failed.add(index);
    }
  }

  dispose() {
    this.controller.abort();
    this.bitmaps.forEach((b) => b.close());
    this.bitmaps.clear();
  }
}
