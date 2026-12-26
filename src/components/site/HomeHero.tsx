"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import styles from "./site.module.css";

const PHOTO = "/images/site/hero-genset.jpg";

/**
 * The site photo is graded navy; the three slats of the LEF logo act as a
 * window that shows it in full colour. The window follows the pointer, and
 * drifts slowly when there is none.
 */
export function HomeHero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const heading = hero?.querySelector("h1");
    if (!hero || !heading) return;

    const sizes = new ResizeObserver(() => {
      const room = heading.getBoundingClientRect().top - hero.getBoundingClientRect().top;
      hero.style.setProperty("--room", `${Math.round(room)}px`);
    });
    sizes.observe(hero);
    sizes.observe(heading);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => sizes.disconnect();
    }

    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    // Position is a fraction of the hero; these match the CSS defaults.
    let x = 0.62;
    // Phones have a taller text block, so the window sits higher there.
    const restY = hero.clientWidth < 900 ? 0.22 : 0.36;
    let y = restY;

    const tick = (now: number) => {
      const target = pointer ?? {
        x: 0.6 + Math.sin(now / 5200) * 0.17,
        y: restY + Math.cos(now / 6700) * 0.015,
      };
      x += (target.x - x) * 0.05;
      y += (target.y - y) * 0.05;
      hero.style.setProperty("--lx", x.toFixed(4));
      hero.style.setProperty("--ly", y.toFixed(4));
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = hero.getBoundingClientRect();
      pointer = {
        x: Math.min(0.9, Math.max(0.1, (e.clientX - box.left) / box.width)),
        // Stay above the headline so the text is always readable.
        y: Math.min(0.4, Math.max(0.34, (e.clientY - box.top) / box.height)),
      };
    };
    const onLeave = () => {
      pointer = null;
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(hero);
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizes.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section ref={heroRef} className={styles.hero}>
      <Image
        src={PHOTO}
        alt="LEF Signature engineers servicing a standby generator"
        fill
        priority
        sizes="100vw"
        className={styles.heroBase}
      />
      <div className={styles.heroGrade} aria-hidden />
      <div className={styles.heroLens} aria-hidden>
        <Image src={PHOTO} alt="" fill priority sizes="100vw" className={styles.heroColour} />
      </div>
      <div className={styles.heroFloor} aria-hidden />

      <div className={`${styles.wrap} ${styles.heroText}`}>
        <h1>Driving Progress Through Technology &amp; Engineering Excellence.</h1>
        <div className={styles.heroFoot}>
          <p>
            A multidisciplinary engineering and technology company delivering innovative, reliable,
            and future-ready solutions across Ghana, from data centres and electrical engineering
            to software and construction.
          </p>
          <div className={styles.actions}>
            <Link href="/contact" className={`${styles.btn} ${styles.btnBlue}`}>
              Get a Quote <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href="/services" className={`${styles.btn} ${styles.btnGhost}`}>
              Our Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
