import { Twitter, Linkedin, Github } from 'lucide-react';
import styles from './LeadershipGrid.module.css';
import { Leader } from '@/types';

const leaders: Leader[] = [
  {
    id: 1,
    name: 'Alexandra Rivera',
    title: 'Chief Executive Officer',
    bio: 'Former VP at Google and founding partner at TechVentures. Alex brings 20 years of scaling global tech platforms and has led three successful unicorn exits. She is passionate about AI democratization and inclusive innovation.',
    image: 'AR',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 2,
    name: 'Dr. James Okafor',
    title: 'Chief Technology Officer',
    bio: 'PhD in Machine Learning from MIT. Previously led AI research at OpenAI and Meta. James is the architect of NexaVibe\'s AI engine and holds 14 patents in natural language processing and distributed systems.',
    image: 'JO',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
  },
  {
    id: 3,
    name: 'Yuki Tanaka',
    title: 'Chief Product Officer',
    bio: 'Former Head of Product at Stripe and Figma. Yuki has shipped products used by 500M+ users globally. Her human-centered design philosophy is at the heart of every NexaVibe feature and user experience.',
    image: 'YT',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 4,
    name: 'Marcus Thompson',
    title: 'Chief Revenue Officer',
    bio: 'Built and led sales organizations at Salesforce, HubSpot, and Twilio. Marcus drove $800M in ARR growth across his career. He specializes in PLG strategies and enterprise go-to-market for SaaS platforms.',
    image: 'MT',
    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
  {
    id: 5,
    name: 'Priya Krishnamurthy',
    title: 'Chief Marketing Officer',
    bio: 'Award-winning CMO with stints at Shopify, Canva, and Notion. Priya orchestrated campaigns that generated 10M+ organic users. She leads brand strategy, growth marketing, and global community building.',
    image: 'PK',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 6,
    name: 'Elias Kowalski',
    title: 'VP of Engineering',
    bio: 'Former Principal Engineer at Amazon AWS and Netflix. Elias architected systems serving 1B+ requests per day. He leads NexaVibe\'s engineering culture, infrastructure reliability, and developer experience.',
    image: 'EK',
    social: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
    },
  },
];

const gradients = [
  'linear-gradient(135deg, #dc143c, #ff073a)',
  'linear-gradient(135deg, #be123c, #ff4500)',
  'linear-gradient(135deg, #ff073a, #ffd700)',
  'linear-gradient(135deg, #ff4500, #dc143c)',
  'linear-gradient(135deg, #9f1239, #dc143c)',
  'linear-gradient(135deg, #dc143c, #be123c)',
];

export default function LeadershipGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {leaders.map((leader, i) => (
            <div key={leader.id} className={styles.card}>
              <div className={styles.avatarWrap}>
                <div
                  className={styles.avatar}
                  style={{ background: gradients[i % gradients.length] }}
                >
                  {leader.image}
                </div>
                <div className={styles.avatarRing} style={{ background: gradients[i % gradients.length] }} />
              </div>

              <div className={styles.info}>
                <h3 className={styles.name}>{leader.name}</h3>
                <div className={styles.title}>{leader.title}</div>
                <p className={styles.bio}>{leader.bio}</p>

                <div className={styles.socials}>
                  {leader.social.twitter && (
                    <a href={leader.social.twitter} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Twitter">
                      <Twitter size={16} />
                    </a>
                  )}
                  {leader.social.linkedin && (
                    <a href={leader.social.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
                      <Linkedin size={16} />
                    </a>
                  )}
                  {leader.social.github && (
                    <a href={leader.social.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
                      <Github size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
