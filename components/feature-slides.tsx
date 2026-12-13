'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useMotionAllowed } from '@/lib/motion';
import styles from './feature.module.css';

type Slide = { id: string; name: string; content: ReactNode };
const desktop = '(min-width: 861px)';

// As on main, a short stop gives the slideshow time to settle under the nav.
// Scrolling after that moves the page, independently of the slide timer.
function useSlideEntrance(enabled: boolean) {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!enabled) return;
    const el = section.current!;
    const nav = document.querySelector('header');
    const wide = matchMedia(desktop);
    let lastInput = -Infinity;
    let holdUntil = 0;
    let lastY = scrollY;
    let armed = true;

    function input(event: Event) {
      if (!wide.matches) return;
      if (performance.now() < holdUntil) event.preventDefault();
      else lastInput = performance.now();
    }
    function key(event: KeyboardEvent) {
      if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' '].includes(event.key)) return;
      if (!(event.target as Element).closest('input,textarea,select,button,a')) input(event);
    }
    function align() {
      const moved = scrollY - lastY;
      lastY = scrollY;
      if (!wide.matches || performance.now() < holdUntil) return;
      const rect = el.getBoundingClientRect();
      const offset = rect.top - (nav?.offsetHeight ?? 0);
      if (Math.abs(offset) > innerHeight * 0.6) armed = true;
      if (!armed || performance.now() - lastInput > 300 || rect.height > innerHeight) return;
      if (Math.abs(offset) < innerHeight * 0.3 && offset * moved > 0) {
        armed = false;
        holdUntil = performance.now() + 900;
        scrollTo({ top: scrollY + offset, behavior: 'smooth' });
      }
    }
    window.addEventListener('wheel', input, { passive: false });
    window.addEventListener('touchmove', input, { passive: false });
    window.addEventListener('keydown', key);
    window.addEventListener('scroll', align, { passive: true });
    return () => {
      window.removeEventListener('wheel', input);
      window.removeEventListener('touchmove', input);
      window.removeEventListener('keydown', key);
      window.removeEventListener('scroll', align);
    };
  }, [enabled]);
  return section;
}

export function FeatureSlides({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const motion = useMotionAllowed();
  const section = useSlideEntrance(motion);
  const count = slides.length;
  const playing = motion && visible && !paused;

  useEffect(() => {
    function followLink() {
      const hash = location.hash === '#central-harness' ? '#central-intelligence' : location.hash;
      const index = slides.findIndex(({ id }) => hash === '#' + id);
      if (index >= 0) setActive(index);
      else if (location.hash === '#features') setActive(0);
    }
    followLink();
    window.addEventListener('hashchange', followLink);
    return () => window.removeEventListener('hashchange', followLink);
  }, [slides]);

  useEffect(() => {
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.6;
        sync();
      },
      { threshold: 0.6 },
    );
    observer.observe(section.current!);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [section]);

  function select(index: number) {
    setActive(index);
    history.replaceState(null, '', '#' + slides[index].id);
  }

  return (
    <section
      id="features"
      className={styles.track}
      data-playing={playing}
      ref={section}
      aria-label="Wisdom features"
      onFocus={(event) => {
        if (
          event.target.matches(':focus-visible') &&
          !event.target.classList.contains(styles.clock)
        )
          setPaused(true);
      }}
    >
      <div className={`${styles.frame} wrap`}>
        <div className={styles.side}>
          <ol className={styles.tree}>
            {slides.map(({ id, name }, index) => (
              <li key={id}>
                <button
                  type="button"
                  aria-label={name}
                  aria-current={index === active ? 'step' : undefined}
                  aria-controls={id + '-content'}
                  onClick={() => select(index)}
                >
                  <span className={styles.number} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {name}
                </button>
              </li>
            ))}
            <li>
              <a href="#start">
                <span className={styles.number}>HEAD</span> Get started ↓
              </a>
            </li>
          </ol>
          <div className={styles.controls}>
            <button
              type="button"
              onClick={() => select((active + count - 1) % count)}
              aria-label="Previous feature"
            >
              ← prev
            </button>
            <span aria-live={playing ? 'off' : 'polite'}>
              {active + 1} / {count}
            </span>
            <button
              type="button"
              onClick={() => select((active + 1) % count)}
              aria-label="Next feature"
            >
              next →
            </button>
            {motion && (
              <button
                type="button"
                className={styles.clock}
                onClick={() => setPaused(!paused)}
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              >
                <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <circle cx="18" cy="18" r="15" stroke="var(--line)" strokeWidth="2" />
                  <circle
                    key={active}
                    cx="18"
                    cy="18"
                    r="15"
                    stroke="var(--team)"
                    strokeWidth="2"
                    pathLength="1"
                    className={styles.timer}
                    transform="rotate(-90 18 18)"
                    style={{ animationPlayState: playing ? 'running' : 'paused' }}
                    onAnimationEnd={(event) => {
                      // Resuming a paused SVG animation can emit an end event at time zero.
                      if (event.elapsedTime > 0) setActive((active + 1) % count);
                    }}
                  />
                  <path
                    fill="currentColor"
                    d={paused ? 'M15 12l9 6-9 6z' : 'M14 13h3v10h-3zM19 13h3v10h-3z'}
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
        <div className={styles.panel}>
          {slides.map(({ id, name, content }, index) => (
            <article
              key={id}
              id={id + '-content'}
              data-active={active === index}
              className={styles.slide}
            >
              <span id={id} className={styles.anchor} />
              {id === 'central-intelligence' && (
                <span id="central-harness" className={styles.anchor} />
              )}
              <p className={styles.mobileLabel}>{name}</p>
              {content}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
