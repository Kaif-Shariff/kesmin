import { mobile, services, technologies } from "@/lib/services";
import { site } from "@/lib/site";
import { display, script } from "@/app/fonts";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import styles from "./Services.module.css";

// Small drawings that move when their card is hovered.
const art = {
  web: (
    <div className={styles.browser} aria-hidden>
      <i /><i /><i />
    </div>
  ),
  software: (
    <div className={styles.blocks} aria-hidden>
      <i /><i /><i /><i />
    </div>
  ),
  consulting: (
    <svg className={styles.chart} viewBox="0 0 120 50" aria-hidden>
      <path d="M4 44 34 30 60 36 112 8" pathLength="1" />
    </svg>
  ),
};

export default function Services() {
  // Structured data describing the services for search engines.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [mobile, ...mobile.types, ...services].map((s) => ({
      "@type": "Service",
      name: s.title,
      description: s.text,
      provider: { "@type": "Organization", name: site.name, url: site.url },
    })),
  };

  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <h2 id="services-title" className={styles.heading}>
        <span className={`${styles.script} ${script.className}`}>Our </span>
        <span className={`${styles.big} ${display.className}`}>Services</span>
      </h2>

      <div className={styles.grid}>
        <Reveal className={styles.mobile}>
          <SpotlightCard className={`${styles.card} ${styles.dark}`}>
            <div className={styles.duo} aria-hidden>
              <i /><i />
            </div>
            <h3>{mobile.title}</h3>
            <p>{mobile.text}</p>
            <ul className={styles.types}>
              {mobile.types.map((t) => (
                <li key={t.title}>
                  <h4>{t.title}</h4>
                  <p>{t.text}</p>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>

        {services.map((s) => (
          <Reveal key={s.id} className={styles[s.id]}>
            <SpotlightCard className={styles.card}>
              {art[s.id]}
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </SpotlightCard>
          </Reveal>
        ))}

        <Reveal className={styles.tech}>
          <SpotlightCard className={styles.card}>
            <h3>Technologies we use</h3>
            <ul className={styles.stack}>
              {technologies.map((t) => (
                <li key={t.name}>
                  <img src={t.src} alt="" width={40} height={40} />
                  {t.name}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </section>
  );
}
