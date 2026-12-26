import Link from "next/link";
import styles from "@/components/site/site.module.css";

export default function NotFound() {
  return (
    <section className={`${styles.inkHero} ${styles.lost}`}>
      <div className={styles.wrap}>
        <h1>Page not found.</h1>
        <p>
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back
          on track.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={`${styles.btn} ${styles.btnBlue}`}>
            Back to Home
          </Link>
          <Link href="/contact" className={`${styles.btn} ${styles.btnGhost}`}>
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
