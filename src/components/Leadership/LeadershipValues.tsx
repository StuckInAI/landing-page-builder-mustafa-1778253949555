import { Heart, Lightbulb, Globe2, Rocket, Shield, Users } from 'lucide-react';
import styles from './LeadershipValues.module.css';

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'We challenge every assumption and embrace radical thinking. The status quo is our starting point, not our ceiling.',
  },
  {
    icon: Heart,
    title: 'People-Centric',
    description: 'Every decision begins and ends with our community. Technology serves people — not the other way around.',
  },
  {
    icon: Shield,
    title: 'Integrity Always',
    description: 'We operate with radical transparency. Our commitments are ironclad — to users, partners, and each other.',
  },
  {
    icon: Globe2,
    title: 'Global Impact',
    description: 'We build for everyone, everywhere. Inclusive design and global accessibility are non-negotiable standards.',
  },
  {
    icon: Rocket,
    title: 'Move Fast',
    description: 'We ship, iterate, and learn in real-time. Speed with intention creates the breakthroughs that matter most.',
  },
  {
    icon: Users,
    title: 'Community Power',
    description: 'Our greatest asset is our community. We grow together, celebrate together, and tackle every challenge together.',
  },
];

export default function LeadershipValues() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>Our Values</div>
          <h2 className={styles.title}>What <span className={styles.highlight}>Drives</span> Us</h2>
          <p className={styles.subtitle}>
            The principles that shape every product decision, every hire, and every interaction at NexaVibe.
          </p>
        </div>
        <div className={styles.grid}>
          {values.map((v) => (
            <div key={v.title} className={styles.card}>
              <div className={styles.iconWrap}>
                <v.icon size={22} />
              </div>
              <h3 className={styles.cardTitle}>{v.title}</h3>
              <p className={styles.cardDesc}>{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
