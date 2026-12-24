import { useEffect, type RefObject } from "react";

type Options = {
  /** Temps d'arrêt sur chaque carte, en millisecondes. */
  interval?: number;
  /** Écrans sur lesquels la rangée défile seule. */
  media?: string;
  /** Pause après un geste de la cliente, en millisecondes. */
  resumeAfter?: number;
};

/**
 * Fait défiler seule une rangée horizontale (sur téléphone) : une carte à la fois,
 * puis retour au début. S'arrête dès que la cliente touche la rangée, quand elle
 * sort de l'écran, et ne démarre pas si l'appareil demande moins d'animations.
 * Publie aussi la position (--slide-progress) et la part visible (--slide-thumb)
 * sur le parent, pour la barre de progression.
 */
export function useAutoSlide(
  ref: RefObject<HTMLElement | null>,
  { interval = 3600, media = "(max-width: 900px)", resumeAfter = 7000 }: Options = {},
) {
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const host = row.parentElement;

    const publish = () => {
      const max = row.scrollWidth - row.clientWidth;
      host?.style.setProperty("--slide-progress", String(max > 0 ? row.scrollLeft / max : 0));
      host?.style.setProperty(
        "--slide-thumb",
        String(row.scrollWidth > 0 ? Math.min(1, row.clientWidth / row.scrollWidth) : 1),
      );
    };
    publish();
    row.addEventListener("scroll", publish, { passive: true });
    window.addEventListener("resize", publish);

    const screen = window.matchMedia(media);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let pausedUntil = 0;
    let timer: number | undefined;

    const step = () => {
      if (!visible || document.hidden || Date.now() < pausedUntil) return;
      const first = row.firstElementChild as HTMLElement | null;
      if (!first) return;
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
      if (atEnd) row.scrollTo({ left: 0, behavior: "smooth" });
      else row.scrollBy({ left: first.offsetWidth + gap, behavior: "smooth" });
    };

    const sync = () => {
      window.clearInterval(timer);
      timer = undefined;
      if (screen.matches && !motion.matches) timer = window.setInterval(step, interval);
    };

    const pause = () => {
      pausedUntil = Date.now() + resumeAfter;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.6 },
    );
    observer.observe(row);

    const gestures = ["pointerdown", "touchstart", "wheel", "focusin"] as const;
    gestures.forEach((name) => row.addEventListener(name, pause, { passive: true }));
    screen.addEventListener("change", sync);
    motion.addEventListener("change", sync);
    sync();

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      gestures.forEach((name) => row.removeEventListener(name, pause));
      screen.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
      row.removeEventListener("scroll", publish);
      window.removeEventListener("resize", publish);
    };
  }, [ref, interval, media, resumeAfter]);
}
