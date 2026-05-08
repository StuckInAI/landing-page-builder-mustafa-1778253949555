import { Brain, Zap, Lock, BarChart3, Globe2, HeartHandshake } from 'lucide-react';
import styles from './Features.module.css';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Intelligence',
    description: 'Harness the power of our integrated LLM for real-time insights, automation, and predictive analytics that transform your workflow.',
    gradient: 'linear-gradient(135deg, #dc143c, #ff073a)',
  },
  {
    icon: Zap,
    title: 'Lightning Performance',
    description: 'Built on edge infrastructure with sub-50ms response times. Your users deserve the fastest experience possible.',
    gradient: 'linear-gradient(135deg, #ff4500, #ffd700)',
  },
  {
    icon: Lock,
    title: 'Enterprise Security',
    description: 'SOC2 Type II certified with end-to-end encryption. Your data is protected by military-grade security protocols.',
    gradient: 'linear-gradient(135deg, #be123c, #dc143c)',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Real-time dashboards with AI-driven insights. Understand your metrics at a glance and make data-driven decisions.',
    gradient: 'linear-gradient(135deg, #ff073a, #ff4500)',
  },
  {
    icon: Globe2,
    title: 'Global Scale',
    description: 'Deploy across 120+ countries with automatic CDN routing and regional compliance built right in.',
    gradient: 'linear-gradient(135deg, #ffd700, #ff4500)',
  },
  {
    icon: HeartHandshake,
    title: '24/7 Expert Support',
    description: 'Our world-class support team is always available. Get help from human experts or our AI assistant anytime.',
    gradient: 'linear-gradient(135deg, #dc143c, #be123c)',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>Why NexaVibe</div>
          <h2 className={styles.title}>Everything You Need to
            <span className={styles.highlight}> Dominate</span>
          </h2>
          <p className={styles.subtitle}>
            A complete ecosystem of tools, AI, and community designed to accelerate your success.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title} className={styles.card}>
              <div className={styles.iconWrap} style={{ background: f.gradient }}>
                <f.icon size={24} color="white" />
              </div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.description}</p>
              <div className={styles.cardGlow} style={{ background: f.gradient }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
