"use client";

import { useEffect, useRef } from "react";
import { Star } from "lucide-react";
import { SectionBackgroundText } from "./section-background-text";
import styles from "./review-arc.module.css";

interface Review {
  id: string;
  name: string;
  comment: string;
  project?: string;
  rating?: number;
}

export function ReviewArc({ reviews }: { reviews: Review[] }) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const last = reviews.length - 1;

  useEffect(() => {
    const root = track.current!;
    const deck = stage.current!;
    if (last < 1) return;
    const cards = Array.from(deck.querySelectorAll("article"));
    const reduced = matchMedia(
      "(prefers-reduced-motion: reduce), (max-height: 520px)",
    );
    let stacked = false;
    let position = 0;
    let target = 0;
    let frame = 0;
    let timer = 0;
    let drag:
      | { id: number; x: number; start: number; index: number }
      | undefined;
    const clamp = (n: number) => Math.max(0, Math.min(last, n));
    const step = () =>
      (root.offsetHeight - deck.parentElement!.offsetHeight) / last;
    const spacing = () =>
      cards[0].offsetWidth * (deck.clientWidth < 640 ? 1.01 : 1.14);

    function paint() {
      const angle = Math.PI / 10;
      const radius = spacing() / Math.sin(angle);
      cards.forEach((card, index) => {
        const offset = index - position;
        const distance = Math.abs(offset);
        const active = index === Math.round(position);
        card.setAttribute("aria-hidden", String(!active));
        card.tabIndex = active ? 0 : -1;
        card.style.visibility = distance >= 3 ? "hidden" : "visible";
        if (distance >= 3) return;
        const x = radius * Math.sin(offset * angle);
        const y = radius * (1 - Math.cos(offset * angle));
        card.style.transform = `translate(${x}px, ${y}px) rotate(${offset * 18}deg) scale(${1 - distance * 0.15})`;
        card.style.opacity = String(1 - distance / 3);
        card.style.zIndex = String(Math.round(100 - distance * 20));
      });
    }

    function animate() {
      frame = 0;
      position += (target - position) * (drag ? 0.55 : 0.2);
      if (Math.abs(target - position) < 0.001) position = target;
      paint();
      if (position !== target) frame = requestAnimationFrame(animate);
    }

    function move(value: number) {
      target = clamp(value);
      if (!frame) frame = requestAnimationFrame(animate);
    }

    function sync() {
      if (drag || stacked) return;
      move(-root.getBoundingClientRect().top / step());
      clearTimeout(timer);
      timer = window.setTimeout(() => move(Math.round(target)), 150);
    }

    function go(index: number) {
      move(index);
      window.scrollTo({
        top:
          window.scrollY + root.getBoundingClientRect().top + target * step(),
        behavior: "instant",
      });
    }

    function down(e: PointerEvent) {
      if (stacked || !e.isPrimary || e.button !== 0) return;
      const card = (e.target as HTMLElement).closest("article");
      if (!card) return;
      clearTimeout(timer);
      drag = {
        id: e.pointerId,
        x: e.clientX,
        start: position,
        index: cards.indexOf(card),
      };
      deck.setPointerCapture(e.pointerId);
    }

    function pull(e: PointerEvent) {
      if (drag?.id === e.pointerId)
        move(drag.start + (drag.x - e.clientX) / spacing());
    }

    function release(e: PointerEvent) {
      if (drag?.id !== e.pointerId) return;
      const { start, x, index } = drag;
      drag = undefined;
      if (e.type !== "pointerup") return sync();
      const delta = (x - e.clientX) / spacing();
      if (Math.abs(x - e.clientX) < 6) {
        if (index !== Math.round(start)) go(index);
        else sync();
      } else {
        go(Math.round(start + delta + Math.sign(delta) * 0.28));
      }
    }

    function key(e: KeyboardEvent) {
      if (stacked || e.altKey || e.metaKey || e.ctrlKey) return;
      const current = Math.round(target);
      const keys: Record<string, number> = {
        ArrowLeft: current - 1,
        ArrowRight: current + 1,
        Home: 0,
        End: last,
      };
      if (!Object.hasOwn(keys, e.key)) return;
      e.preventDefault();
      go(keys[e.key]);
      deck.focus({ preventScroll: true });
    }

    function reset() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
      drag = undefined;
      // Measure in carousel layout so a wider viewport can restore it.
      root.classList.add(styles.track);
      const panel = deck.parentElement!;
      const layout = getComputedStyle(panel);
      const requiredHeight =
        parseFloat(layout.paddingTop) + parseFloat(layout.rowGap) +
        panel.firstElementChild!.clientHeight + deck.offsetHeight;
      stacked = reduced.matches || requiredHeight > panel.clientHeight;
      root.classList.toggle(styles.track, !stacked);
      if (stacked) {
        cards.forEach((card) => {
          card.removeAttribute("style");
          card.removeAttribute("aria-hidden");
          card.removeAttribute("tabindex");
        });
        deck.removeAttribute("tabindex");
      } else {
        deck.tabIndex = 0;
        position = target = clamp(
          Math.round(-root.getBoundingClientRect().top / step()),
        );
        paint();
      }
    }

    reset();
    const events = new AbortController();
    const options = { signal: events.signal };
    window.addEventListener("scroll", sync, options);
    window.addEventListener("resize", reset, options);
    reduced.addEventListener("change", reset, options);
    document.fonts.addEventListener("loadingdone", reset, options);
    deck.addEventListener("pointerdown", down, options);
    deck.addEventListener("pointermove", pull, options);
    deck.addEventListener("pointerup", release, options);
    deck.addEventListener("lostpointercapture", release, options);
    deck.addEventListener("keydown", key, options);
    return () => {
      events.abort();
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [reviews, last]);

  return (
    <div
      ref={track}
      className={last > 0 ? styles.track : "py-16"}
      style={{ "--steps": Math.max(0, last) } as React.CSSProperties}
    >
      <div className={styles.panel}>
        <div
          ref={stage}
          className={styles.stage}
          role="group"
          aria-label="Testimonios"
          aria-describedby={last > 0 ? "review-help" : undefined}
        >
          <SectionBackgroundText text="RESEÑAS" />
          {last < 0 && <p>Sé el primero en dejar una reseña</p>}
          {reviews.map(({ id, name, project, comment, rating }) => (
            <article
              key={id}
              aria-label={name}
              className="flex flex-col gap-5 rounded-3xl border border-accent/25 bg-white p-6 md:p-9"
            >
              {rating != null && rating > 0 && (
                <div
                  role="img"
                  aria-label={`${rating} de 5 estrellas`}
                  className="flex gap-1 text-accent"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      aria-hidden
                      size={16}
                      fill={n <= rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>
              )}
              <blockquote className="whitespace-pre-wrap text-sm leading-normal md:text-[15px]">
                {comment}
              </blockquote>
              <footer className="mt-auto border-t border-accent/25 pt-4">
                <p className="font-semibold">{name}</p>
                {project && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project}
                  </p>
                )}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
