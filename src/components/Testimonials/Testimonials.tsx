import { Star, Quote } from 'lucide-react';
import styles from './Testimonials.module.css';
import { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    title: 'CTO @ TechFlow',
    avatar: 'SC',
    quote: 'NexaVibe transformed our entire workflow. The AI capabilities alone saved us 40 hours per week. Absolutely game-changing platform.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Williams',
    title: 'Founder @ Launchpad',
    avatar: 'MW',
    quote: 'I\'ve tried every platform out there. Nothing comes close to NexaVibe\'s combination of power, simplicity, and community support.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Priya Patel',
    title: 'VP Marketing @ Nexus',
    avatar: 'PP',
    quote: 'Our conversion rates went up 180% in the first month. The AI-driven insights are incredibly accurate and actionable.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>Testimonials</div>
          <h2 className={styles.title}>Loved by <span className={styles.highlight}>Thousands</span></h2>
          <p className={styles.subtitle}>Real results from real people powering their success with NexaVibe.</p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.id} className={styles.card}>
              <Quote size={32} className={styles.quoteIcon} />
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.stars}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" className={styles.star} />
                ))}
              </div>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorTitle}>{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
