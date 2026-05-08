import { Users, Star, Globe } from 'lucide-react';
import styles from './LeadershipHero.module.css';

export default function LeadershipHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.grid} />
      </div>
      <div className={styles.container}>
        <div className={styles.badge}>
          <Users size={14} />
          <span>World-Class Team</span>
        </div>
        <h1 className={styles.title}>
          Meet the <span className={styles.highlight}>Visionaries</span>
          <br />Behind NexaVibe
        </h1>
        <p className={styles.sub}>
          Our leadership team brings together decades of experience from the world\'s most
          innovative companies. Together, we\'re building the future of digital excellence.
        </p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <Star size={20} className={styles.statIcon} />
            <span className={styles.statVal}>150+</span>
            <span className={styles.statLabel}>Years Combined Exp.</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <Globe size={20} className={styles.statIcon} />
            <span className={styles.statVal}>40+</span>
            <span className={styles.statLabel}>Countries Represented</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <Users size={20} className={styles.statIcon} />
            <span className={styles.statVal}>$2B+</span>
            <span className={styles.statLabel}>Value Created</span>
          </div>
        </div>
      </div>
    </section>
  );
}
