import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

/** Phones never move on their own; they still answer a tap. */
const PHONE = '(max-width:700px)';
const REDUCED = '(prefers-reduced-motion: reduce)';

/** Whether anything on the page may move on its own. */
export const motionAllowed = () => !matchMedia(PHONE).matches && !matchMedia(REDUCED).matches;

function subscribe(onChange: () => void) {
  const lists = [matchMedia(PHONE), matchMedia(REDUCED)];
  lists.forEach((l) => l.addEventListener('change', onChange));
  return () => lists.forEach((l) => l.removeEventListener('change', onChange));
}

/** motionAllowed() as React state; the server assumes a desktop that may move. */
export function useMotionAllowed() {
  return useSyncExternalStore(subscribe, motionAllowed, () => true);
}

/**
 * A picture with a few states. While at least half of it is on screen it moves to the next one every `ms`, `turns`
 * times in all, and it stops for good as soon as the visitor picks one. Attach `watch` to the picture.
 */
export function useSteps(count: number, ms: number, turns: number, start = 0) {
  const [step, setStep] = useState(start);
  const [node, watch] = useState<HTMLElement | null>(null);
  const left = useRef(turns);
  const moving = useMotionAllowed();

  useEffect(() => {
    if (!moving || !node) return;
    let timer: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (!entry.isIntersecting) return;
        timer = setInterval(() => {
          if (left.current-- > 0) setStep((s) => (s + 1) % count);
          else clearInterval(timer);
        }, ms);
      },
      { threshold: 0.5 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [count, ms, moving, node]);

  const pick = useCallback((next: number) => {
    left.current = 0;
    setStep(next);
  }, []);
  return { step, pick, watch };
}
