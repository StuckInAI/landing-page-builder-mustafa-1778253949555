import { Link } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, Shield, Cpu } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
        <div className={styles.grid} />
      </div>

      <div className={styles.container}>
        <div className={styles.badge}>
          <Sparkles size={14} />
          <span>Powered by Next-Gen AI</span>
        </div>

        <h1 className={styles.headline}>
          The Future of
          <span className={styles.highlight}> Digital Vibe</span>
          <br />Starts Here
        </h1>

        <p className={styles.sub}>
          NexaVibe combines cutting-edge AI, world-class leadership, and vibrant community
          to supercharge your digital presence. Join 50,000+ innovators already thriving.
        </p>

        <div className={styles.ctas}>
          <Link to="/#pricing" className={styles.primaryBtn}>
            Start Free Trial
            <ArrowRight size={18} />
          </Link>
          <button className={styles.secondaryBtn}>
            <Play size={16} />
            Watch Demo
          </button>
        </div>

        <div className={styles.trustBar}>
          <div className={styles.trustItem}>
            <Shield size={16} className={styles.trustIcon} />
            <span>SOC2 Certified</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.trustItem}>
            <Cpu size={16} className={styles.trustIcon} />
            <span>99.9% Uptime</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.trustItem}>
            <Sparkles size={16} className={styles.trustIcon} />
            <span>AI-First Platform</span>
          </div>
        </div>

        <div className={styles.floatingCards}>
          <div className={styles.card1}>
            <div className={styles.cardDot} />
            <div>
              <div className={styles.cardTitle}>AI Revenue</div>
              <div className={styles.cardValue}>+247%</div>
            </div>
          </div>
          <div className={styles.card2}>
            <div className={styles.cardDot} />
            <div>
              <div className={styles.cardTitle}>Users Online</div>
              <div className={styles.cardValue}>52,891</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
