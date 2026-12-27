"use client";

import { useEffect, useRef } from "react";
import { columns, screens } from "@/lib/projects";
import { motionDisabled } from "@/lib/site";
import styles from "./Showcase.module.css";
import { display } from "@/app/fonts";

// How far each column travels (design px) over the whole section.
// Positive = drifts down, negative = drifts up.
const TRAVEL = [-900, 700, -1100];
const SMOOTHING = 8; // higher = follows the scroll more tightly

export default function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const columnRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current!;
    if (motionDisabled()) return;

    let current: number | null = null;
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the section enters from below, 1 when it has left at the top.
      const target = Math.max(0, Math.min(1, (vh - rect.top) / (rect.height + vh)));
      current = current === null ? target : current + (target - current) * (1 - Math.exp(-SMOOTHING * dt));
      columnRefs.current.forEach((col, i) => {
        col?.style.setProperty("--shift", String((current! - 0.5) * TRAVEL[i]));
      });
      frame = requestAnimationFrame(tick);
    };

    // Only animate while the section is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    observer.observe(section);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="work" ref={sectionRef} className={styles.section} aria-labelledby="work-title">
      <header className={styles.intro}>
        {/* <h2 id="work-title">Apps we&rsquo;ve built</h2> */}
        <span className={`${styles.big} ${display.className}`}>Our Projects</span>

        <p>Mobile products designed, developed and shipped by our team.</p>
      </header>

      <div className={styles.track}>
        <div className={styles.stage}>
          {columns.map((column, c) => (
            <div
              key={c}
              ref={(el) => {
                columnRefs.current[c] = el;
              }}
              className={styles.column}
              // The same screens repeat across columns, so only one column is read aloud.
              aria-hidden={c !== 1}
            >
              {column.map((index, row) => (
                <div key={row} className={styles.phone}>
                  <div className={styles.screen}>
                    <img
                      src={screens[index].src}
                      alt={c === 1 ? screens[index].alt : ""}
                    />
                  </div>
                  <span className={styles.island} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
