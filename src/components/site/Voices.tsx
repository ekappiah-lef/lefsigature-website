"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import styles from "./site.module.css";

/** A row of quotes that slides sideways, so it holds three or thirty. */
export function Voices() {
  const railRef = useRef<HTMLUListElement | null>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () =>
      setEnds({
        start: rail.scrollLeft < 8,
        end: rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8,
      });
    update();
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      rail.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const slide = (direction: 1 | -1) => {
    const rail = railRef.current;
    const card = rail?.firstElementChild;
    if (rail && card) rail.scrollBy({ left: direction * (card.clientWidth + 16), behavior: "smooth" });
  };

  return (
    <section className={`${styles.section} ${styles.voices}`}>
      <div className={`${styles.wrap} ${styles.head}`}>
        <h2>What clients say</h2>
        <div className={styles.railButtons}>
          <button type="button" aria-label="Previous" disabled={ends.start} onClick={() => slide(-1)}>
            <ArrowLeft size={22} aria-hidden />
          </button>
          <button type="button" aria-label="Next" disabled={ends.end} onClick={() => slide(1)}>
            <ArrowRight size={22} aria-hidden />
          </button>
        </div>
      </div>
      <ul ref={railRef} className={styles.rail} tabIndex={0} aria-label="Client testimonials">
        {testimonials.map((item) => (
          <li key={item.author}>
            <blockquote>{item.quote}</blockquote>
            <p>
              <strong>{item.author}</strong>
              {item.job ? `${item.job}, ${item.location}` : item.location}
            </p>
          </li>
        ))}
        <li>
          <blockquote>Have we worked for you?</blockquote>
          <Link
            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("My experience with LEF Signature")}`}
            className={styles.textLink}
          >
            Tell us how it went <ArrowRight size={18} aria-hidden />
          </Link>
        </li>
      </ul>
    </section>
  );
}
