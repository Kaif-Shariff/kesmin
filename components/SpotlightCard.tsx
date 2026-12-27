"use client";

// A card with a soft light that follows the cursor.
export default function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <article
      className={className}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
      }}
    >
      {children}
    </article>
  );
}
