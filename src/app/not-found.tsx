import Link from "next/link";
import styles from "@/components/site/site.module.css";

export default function NotFound() {
  return (
    <section className={`${styles.inkHero} ${styles.lost}`}>
      <div className={styles.wrap}>
        <h1>This line is not connected.</h1>
        <p>The page has moved or never existed.</p>
        <div className={styles.actions}>
          <Link href="/" className={`${styles.btn} ${styles.btnBlue}`}>
            Go to the homepage
          </Link>
          <Link href="/contact" className={`${styles.btn} ${styles.btnGhost}`}>
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
