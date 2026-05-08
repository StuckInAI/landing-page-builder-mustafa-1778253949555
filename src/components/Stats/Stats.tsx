import { TrendingUp, Users, Globe, Award } from 'lucide-react';
import styles from './Stats.module.css';

const stats = [
  { icon: Users, value: '50,000+', label: 'Active Users', color: '#dc143c' },
  { icon: Globe, value: '120+', label: 'Countries', color: '#ff4500' },
  { icon: TrendingUp, value: '247%', label: 'Avg. Growth', color: '#ffd700' },
  { icon: Award, value: '99.9%', label: 'Uptime SLA', color: '#ff073a' },
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {stats.map((s) => (
          <div key={s.label} className={styles.card}>
            <div className={styles.iconWrap} style={{ '--icon-color': s.color } as React.CSSProperties}>
              <s.icon size={28} />
            </div>
            <div className={styles.value}>{s.value}</div>
            <div className={styles.label}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
