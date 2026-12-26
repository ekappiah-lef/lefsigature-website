"use client";

import Image from "next/image";
import { useState } from "react";
import { industries } from "@/data/industries";
import styles from "./site.module.css";

/** Large sector names; the photo changes to match the one in focus. */
export function SectorExplorer() {
  const [active, setActive] = useState(0);

  return (
    <div className={`${styles.wrap} ${styles.sectors}`}>
      <ul>
        {industries.map((sector, i) => (
          <li key={sector.name} className={i === active ? styles.sectorOn : ""}>
            <button
              type="button"
              aria-pressed={i === active}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <strong>{sector.name}</strong>
              <span>{sector.description}</span>
            </button>
            <span className={styles.sectorInline}>
              <Image src={sector.image} alt="" fill sizes="100vw" />
            </span>
          </li>
        ))}
      </ul>
      <div className={styles.sectorPhoto} aria-hidden>
        {industries.map((sector, i) => (
          <Image
            key={sector.name}
            src={sector.image}
            alt=""
            fill
            sizes="(min-width: 900px) 40vw, 1px"
            style={{ opacity: i === active ? 1 : 0 }}
          />
        ))}
      </div>
    </div>
  );
}
