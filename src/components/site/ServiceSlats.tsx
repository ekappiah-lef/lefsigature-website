"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { serviceDivisions } from "@/data/services";
import styles from "./site.module.css";

export function ServiceSlats() {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2>Core Specializations</h2>
          <p>Providing end-to-end technical services across the engineering and digital landscape.</p>
        </div>
        <div className={styles.slats}>
          {serviceDivisions.map((service, i) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className={`${styles.slat} ${i === active ? styles.slatOpen : ""} ${
                service.isApp ? styles.slatApp : ""
              }`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              {service.isApp ? (
                <Image src={service.image} alt="" width={590} height={1180} sizes="300px" />
              ) : (
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 900px) 55vw, 100vw"
                  style={{ objectPosition: service.position }}
                />
              )}
              <span className={styles.slatBody}>
                <strong>{service.title}</strong>
                <span className={styles.slatMore}>
                  <span>
                    {service.summary}
                    <em>
                      Explore Service <ArrowRight size={16} aria-hidden />
                    </em>
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
