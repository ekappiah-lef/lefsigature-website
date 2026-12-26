import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { clients } from "@/data/clients";
import { faqs } from "@/data/faqs";
import { stats } from "@/data/home";
import { industries } from "@/data/industries";
import { processSteps } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { phoneHref } from "@/lib/phone";
import { ProjectGrid } from "./ProjectGrid";
import styles from "./site.module.css";

/** Full-width photo opening for inner pages. */
export function PhotoHero({
  title,
  text,
  image,
  alt,
  position,
}: {
  title: string;
  text: string;
  image: string;
  alt: string;
  position?: string;
}) {
  return (
    <section className={`${styles.hero} ${styles.heroInner}`}>
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className={styles.heroColour}
        style={{ objectPosition: position }}
      />
      <div className={styles.heroFloor} aria-hidden />
      <div className={`${styles.wrap} ${styles.heroText}`}>
        <h1>{title}</h1>
        <div className={styles.heroFoot}>
          <p>{text}</p>
        </div>
      </div>
    </section>
  );
}

export function ClientStrip() {
  return (
    <section className={styles.clients} aria-label="Clients and partners">
      <ul>
        {[...clients, ...clients].map((client, i) => (
          <li key={`${client.name}-${i}`} aria-hidden={i >= clients.length}>
            <Image src={client.src} alt={client.name} fill sizes="150px" />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RecentWork() {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2>Recent work</h2>
          <Link href="/projects" className={styles.textLink}>
            All projects <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
        <ProjectGrid />
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className={`${styles.section} ${styles.process}`}>
      <div className={styles.wrap}>
        <h2>How a job runs</h2>
        <ol>
          {processSteps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Proof() {
  return (
    <section className={styles.proof}>
      <div className={styles.proofPhoto}>
        <Image
          src="/images/about-team.jpg"
          alt="Four LEF Signature engineers in front of branded company vehicles"
          fill
          sizes="(min-width: 900px) 66vw, 100vw"
        />
        <div className={styles.proofText}>
          <h2>The people who turn up.</h2>
          <Link href="/about" className={styles.textLink}>
            About LEF Signature <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
      <dl className={styles.proofTiles}>
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function SectorLine() {
  return (
    <section className={`${styles.section} ${styles.sectorLine}`}>
      <div className={styles.wrap}>
        <h2>Who we work for</h2>
        <ul>
          {industries.map((sector) => (
            <li key={sector.name}>
              <Link href="/industries">{sector.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const stores = [
  { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.lefsignature.lefpower.app" },
  { label: "App Store", href: "https://apps.apple.com/us/app/lefpower/id6754718230" },
  { label: "Open in browser", href: "https://lefpower.lefsignature.com/" },
];

export function AppFeature() {
  return (
    <section className={styles.section}>
      <div className={`${styles.wrap} ${styles.app}`}>
        <div className={styles.appText}>
          <h2>Request an engineer from your phone.</h2>
          <p>
            LefPower is our own app. Use it to ask for service, keep an eye on your systems and
            reach our team.
          </p>
          <div className={styles.actions}>
            {stores.map((store) => (
              <a
                key={store.label}
                href={store.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btn} ${styles.btnLight}`}
              >
                {store.label}
              </a>
            ))}
          </div>
        </div>
        <div className={styles.phone}>
          <Image
            src="/images/lefpower.jpeg"
            alt="LefPower app home screen"
            width={590}
            height={1180}
            sizes="300px"
          />
        </div>
      </div>
    </section>
  );
}

/** One plate per certificate; the grid grows as more are added. */
export function Certificates() {
  return (
    <section className={`${styles.section} ${styles.certs}`}>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2>Certified, and checked</h2>
          <p>The standards we are held to, and what each one means for your job.</p>
        </div>
        <ul>
          {siteConfig.certifications.map((cert) => (
            <li key={cert.number}>
              <span className={styles.certNumber}>
                {cert.body ? <small>{cert.body}</small> : null}
                {cert.number}
              </span>
              <span>
                <strong>{cert.label}</strong>
                {cert.meaning}
                {cert.file ? (
                  <a href={cert.file} target="_blank" rel="noopener noreferrer" className={styles.textLink}>
                    View certificate <ArrowUpRight size={16} aria-hidden />
                  </a>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className={styles.section}>
      <div className={`${styles.wrap} ${styles.faq}`}>
        <h2>Common questions</h2>
        <div>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingCta({
  title = "Tell us what you need built, powered or fixed.",
}: {
  title?: string;
}) {
  return (
    <section className={styles.cta}>
      <div className={styles.wrap}>
        <h2>{title}</h2>
        <div className={styles.actions}>
          <Link href="/contact" className={`${styles.btn} ${styles.btnWhite}`}>
            Request a quote <ArrowRight size={18} aria-hidden />
          </Link>
          <a href={phoneHref} className={`${styles.btn} ${styles.btnGhost}`}>
            <Phone size={18} aria-hidden /> {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
