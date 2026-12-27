import { ratings } from "@/lib/site";
import { display, script } from "@/app/fonts";
import styles from "./Hero.module.css";

const STAR = "M6 .5l1.7 3.6 3.9.5-2.9 2.7.8 3.9L6 9.3l-3.5 1.9.8-3.9L.4 4.6l3.9-.5z";

function Stars({ value }: { value: number }) {
  return (
    <span className={styles.stars} role="img" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <svg key={i} viewBox="0 0 12 12" width="12" height="12" aria-hidden>
            <path d={STAR} fill="#e6e6e6" />
            <path d={STAR} fill="#fdb913" style={{ clipPath: `inset(0 ${(1 - fill) * 100}% 0 0)` }} />
          </svg>
        );
      })}
    </span>
  );
}

// Server component: the headline is in the HTML that search engines receive.
export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <h1 id="hero-title" className={styles.title}>
        <span className={`${styles.script} ${styles.the} ${script.className}`}>The </span>
        <span className={`${styles.big} ${display.className}`}>
          <span className={styles.software}>Software </span>
          <span className={styles.developer}>Developer </span>
        </span>
        <span className={`${styles.script} ${styles.need} ${script.className}`}>you need!</span>
      </h1>

      <ul className={styles.ratings}>
        {ratings.map((r) => (
          <li key={r.name} className={styles.badge}>
            <img src={r.src} alt={r.name} />
            <Stars value={r.stars} />
          </li>
        ))}
      </ul>
    </section>
  );
}
