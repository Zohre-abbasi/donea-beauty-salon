import Link from "next/link";
import LoginButton from "../auth/LoginButton";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      {/* Logo */}
      <div className={styles.logoWrapper}>
        <Link href="/">
          <img
            src="/images/brand/donea-logo.webp"
            alt="لوگوی سالن زیبایی دونیا"
            className={styles.logo}
          />
        </Link>
      </div>

      {/* Desktop / Tablet Navigation */}
      <nav className={styles.navigation}>
        <ul>
          <li>
            <Link href="/">صفحه اصلی</Link>
          </li>
          <li>
            <Link href="/#services">خدمات</Link>
          </li>
          <li>
            <Link href="/#stylists">متخصصان</Link>
          </li>
          <li>
            <Link href="/#gallery">گالری</Link>
          </li>
          <li>
            <Link href="/#about">درباره ما</Link>
          </li>
        </ul>
      </nav>

      {/* Actions */}
      <div className={styles.actions}>
        <LoginButton />
        <Link href="/booking" className={styles.bookingButton}>
          رزرو نوبت
        </Link>
      </div>
    </header>
  );
}

export default Header;
