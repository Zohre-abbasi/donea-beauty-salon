import Link from "next/link";
import { FiUser } from "react-icons/fi";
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
        <button type="button" className={styles.loginButton}>
          <FiUser className={styles.loginIcon} />
          <span>ورود</span>
        </button>
        <Link href="/booking" className={styles.bookingButton}>
          رزرو نوبت
        </Link>
      </div>
    </header>
  );
}

export default Header;
