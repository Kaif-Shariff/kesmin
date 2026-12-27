"use client";

import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { caseStudies } from "@/lib/caseStudies";
import { motionDisabled } from "@/lib/site";
import { display, script } from "@/app/fonts";
import styles from "./CaseStudies.module.css";
import { asset } from "@/lib/asset";

const FIRST_TOP = 24; // where the first card sticks, px from the top
const PEEK = 18; // how much of each earlier card stays visible
const SHRINK = 0.045; // how much a card shrinks for each card on top of it

export default function CaseStudies() {
  const listRef = useRef<HTMLOListElement>(null);
  const featured = caseStudies.slice(0, 3);
  const total = String(featured.length).padStart(2, "0");

  useEffect(() => {
    if (motionDisabled()) return;
    const list = listRef.current!;
    const items = Array.from(list.children) as HTMLElement[];
    let tops: number[] = [];
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      // How far each card has travelled from the bottom of the screen to its resting place (0 to 1).
      const arrived = items.map((item, i) =>
        Math.max(0, Math.min(1, (vh - item.getBoundingClientRect().top) / Math.max(1, vh - tops[i]))),
      );
      items.forEach((item, i) => {
        const covered = arrived.slice(i + 1).reduce((a, b) => a + b, 0);
        item.style.setProperty("--scale", String(1 - covered * SHRINK));
        item.style.setProperty("--dim", String(Math.min(0.45, covered * 0.2)));
      });
    };
    const schedule = () => (frame ||= requestAnimationFrame(update));

    // A card taller than the screen scrolls until its bottom is visible, then sticks.
    const measure = () => {
      tops = items.map((item, i) => Math.min(FIRST_TOP + i * PEEK, window.innerHeight - item.offsetHeight - 12));
      items.forEach((item, i) => item.style.setProperty("--top", `${tops[i]}px`));
      schedule();
    };

    // Play each card's entrance once, when enough of it is on screen.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.remove(styles.waiting);
          observer.unobserve(e.target);
        }),
      { threshold: 0.3 },
    );
    items.forEach((item) => {
      if (item.getBoundingClientRect().top > window.innerHeight) item.classList.add(styles.waiting);
      observer.observe(item);
    });

    const resize = new ResizeObserver(measure);
    items.forEach((item) => resize.observe(item));
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    measure();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  // The phone tilts towards the cursor.
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--tx", String((e.clientX - box.left) / box.width - 0.5));
    e.currentTarget.style.setProperty("--ty", String((e.clientY - box.top) / box.height - 0.5));
  };
  const untilt = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--tx", "0");
    e.currentTarget.style.setProperty("--ty", "0");
  };

  return (
    <section id="case-studies" className={styles.section} aria-labelledby="cases-title">
      <h2 id="cases-title" className={styles.heading}>
        <span className={`${styles.script} ${script.className}`}>Our </span>
        <span className={`${styles.big} ${display.className}`}>Case Studies</span>
      </h2>

      <ol ref={listRef} className={styles.stack}>
        {featured.map((study, i) => (
          <li key={study.slug} className={styles.item} style={{ "--top": `${FIRST_TOP + i * PEEK}px` } as React.CSSProperties}>
            <article className={styles.card} onPointerMove={tilt} onPointerLeave={untilt}>
              <div className={styles.visual}>
                <div className={styles.phone}>
                  <img src={asset(study.image)} alt={`${study.name} app screen`} width={390} height={844} />
                </div>
              </div>

              <div className={styles.content}>
                <p className={styles.name}>
                  {study.name}
                  <span aria-hidden>
                    0{i + 1} / {total}
                  </span>
                </p>
                <h3>{study.title}</h3>
                <dl>
                  <div>
                    <dt>Problem</dt>
                    <dd>{study.problem}</dd>
                  </div>
                  <div>
                    <dt>What we built</dt>
                    <dd>{study.solution}</dd>
                  </div>
                </dl>
                {study.impact && (
                  <p className={styles.impact}>
                    <strong className={display.className}>{study.impact.value}</strong> {study.impact.label}
                  </p>
                )}
                <ul className={styles.tags}>
                  {study.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link to={`/case-studies/${study.slug}`} className={styles.read}>
                  Read more<span className={styles.hidden}> about {study.name}</span>
                  <span aria-hidden className={styles.arrow}>→</span>
                </Link>
              </div>
            </article>
          </li>
        ))}

        <li className={styles.item} style={{ "--top": `${FIRST_TOP + featured.length * PEEK}px` } as React.CSSProperties}>
          <Link to="/case-studies" className={`${styles.card} ${styles.more}`}>
            <span className={`${styles.moreScript} ${script.className}`}>There is more</span>
            <span className={`${styles.moreBig} ${display.className}`}>See more</span>
            <span aria-hidden className={styles.circle}>→</span>
          </Link>
        </li>
      </ol>
    </section>
  );
}
