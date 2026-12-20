import Image from "next/image";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section className={styles.hero}>
      <Image
        src="/images/banner/hero-banner1.webp"
        alt="فضای لوکس و آرام سالن زیبایی DONÉA"
        width={1672}
        height={941}
        priority
        sizes="100vw"
        className={styles.backgroundImage}
      />

      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <div className={styles.brand}>
          <span className={styles.eyebrow}>DONÉA</span>
          <span className={styles.brandSubtitle}>BEAUTY SALON</span>
        </div>

        <h1 className={styles.title}>
          زیبایی،
          <br />
          به سبک <span>تو</span>
        </h1>

        <p className={styles.description}>
          اینجا زیبایی با آرامش، ظرافت و توجه به جزئیات معنا پیدا می‌کند؛
          تجربه‌ای متفاوت برای درخشیدن به سبک خودت.
        </p>
      </div>
    </section>
  );
}

export default Hero;
