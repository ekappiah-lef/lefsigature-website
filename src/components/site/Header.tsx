"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import styles from "./site.module.css";

/** White on every page, so it never blends into the banner below it. */
export function Header() {
  const pathname = usePathname();
  // Remembers which page the menu was opened on, so changing page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  // Drop the focus ring that would otherwise stay on the clicked link.
  useEffect(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }, [pathname]);

  const links = mainNav.slice(1).map((link) => (
    <Link
      key={link.href}
      href={link.href}
      aria-current={pathname === link.href ? "page" : undefined}
    >
      {link.label}
    </Link>
  ));

  return (
    <header className={styles.nav}>
      <div className={`${styles.wrap} ${styles.navRow}`}>
        <Link href="/" aria-label={`${siteConfig.legalName} home`}>
          <Image
            src={siteConfig.logo}
            alt={siteConfig.legalName}
            width={722}
            height={294}
            priority
            className={styles.navLogo}
          />
        </Link>
        <nav aria-label="Main" className={styles.navLinks}>
          {links}
        </nav>
        <div className={styles.navEnd}>
          <Link href="/contact" className={`${styles.btn} ${styles.btnBlue}`}>
            Request a quote
          </Link>
          <button
            type="button"
            className={styles.navToggle}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-menu" aria-label="Mobile" className={styles.navMobile}>
          {links}
          <Link href="/contact">Contact</Link>
        </nav>
      ) : null}
    </header>
  );
}
