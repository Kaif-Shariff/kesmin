"use client";

import { useEffect, useRef } from "react";
import { brands, motionDisabled } from "@/lib/site";
import styles from "./BrandMarquee.module.css";
import { asset } from "@/lib/asset";

const BASE_SPEED = 60; // px per second
const MAX_BOOST = 240; // extra speed while scrolling fast
const SMOOTHING = 4; // higher = reverses more quickly

export default function BrandMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current!;
    if (motionDisabled()) return;

    let direction = -1; // -1 = moving left, 1 = moving right
    let velocity = -BASE_SPEED;
    let boost = 0;
    let offset = 0;
    let lastY = window.scrollY;
    let lastTouch = 0;
    let last = performance.now();
    let frame = 0;

    // Scrolling down moves left, scrolling up moves right.
    const react = (delta: number) => {
      if (!delta) return;
      direction = delta > 0 ? -1 : 1;
      boost = Math.min(MAX_BOOST, boost + Math.abs(delta) * 2);
    };
    const onScroll = () => {
      react(window.scrollY - lastY);
      lastY = window.scrollY;
    };
    // wheel/touch also work while the page is too short to scroll.
    const onWheel = (e: WheelEvent) => react(e.deltaY);
    const onTouchStart = (e: TouchEvent) => (lastTouch = e.touches[0].clientY);
    const onTouchMove = (e: TouchEvent) => {
      react(lastTouch - e.touches[0].clientY);
      lastTouch = e.touches[0].clientY;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      boost *= Math.exp(-3 * dt);
      const target = direction * (BASE_SPEED + boost);
      velocity += (target - velocity) * (1 - Math.exp(-SMOOTHING * dt)); // eased reversal
      const loop = (track.firstElementChild as HTMLElement).offsetWidth;
      offset = (((offset + velocity * dt) % loop) - loop) % loop; // stays in (-loop, 0]
      track.style.transform = `translate3d(${offset}px,0,0)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return (
    <section className={styles.marquee} aria-label="Brands we work with">
      <div ref={trackRef} className={styles.track}>
        {/* Repeated so there is never a gap, even on very wide screens. */}
        {[0, 1, 2].map((copy) => (
          <ul key={copy} className={styles.group} aria-hidden={copy > 0}>
            {brands.map((b) => (
              <li key={b.name}>
                <img src={asset(b.src)} alt={copy === 0 ? b.name : ""} width={b.width} height={56} loading="eager" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
