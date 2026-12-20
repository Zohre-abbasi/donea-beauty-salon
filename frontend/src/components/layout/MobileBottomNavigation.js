import Link from "next/link";
import { FiHome, FiGrid, FiUsers, FiImage, FiInfo } from "react-icons/fi";
import styles from "./MobileBottomNavigation.module.css";

function MobileBottomNavigation() {
  return (
    <nav className={styles.mobileNavigation}>
      <div className={styles.container}>
        <Link href="/" className={styles.navItem}>
          <FiHome className={styles.icon} />
          <span>خانه</span>
        </Link>

        <Link href="/#services" className={styles.navItem}>
          <FiGrid className={styles.icon} />
          <span>خدمات</span>
        </Link>

        <Link href="/#stylists" className={styles.navItem}>
          <FiUsers className={styles.icon} />
          <span>متخصصان</span>
        </Link>

        <Link href="/#gallery" className={styles.navItem}>
          <FiImage className={styles.icon} />
          <span>گالری</span>
        </Link>

        <Link href="/#about" className={styles.navItem}>
          <FiInfo className={styles.icon} />
          <span>درباره ما</span>
        </Link>
      </div>
    </nav>
  );
}

export default MobileBottomNavigation;

