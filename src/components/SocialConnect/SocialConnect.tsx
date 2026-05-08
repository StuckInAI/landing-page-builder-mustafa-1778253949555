import styles from './SocialConnect.module.css';

type SocialPlatform = {
  name: string;
  icon: string;
  color: string;
  bg: string;
  followers: string;
  url: string;
  cta: string;
};

const socials: SocialPlatform[] = [
  {
    name: 'Twitter / X',
    icon: '𝕏',
    color: '#ffffff',
    bg: 'linear-gradient(135deg, #1a1a1a, #333)',
    followers: '48K followers',
    url: 'https://twitter.com',
    cta: 'Follow',
  },
  {
    name: 'LinkedIn',
    icon: 'in',
    color: '#ffffff',
    bg: 'linear-gradient(135deg, #0077b5, #00a0dc)',
    followers: '32K connections',
    url: 'https://linkedin.com',
    cta: 'Connect',
  },
  {
    name: 'Instagram',
    icon: '📸',
    color: '#ffffff',
    bg: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)',
    followers: '91K followers',
    url: 'https://instagram.com',
    cta: 'Follow',
  },
  {
    name: 'YouTube',
    icon: '▶',
    color: '#ffffff',
    bg: 'linear-gradient(135deg, #ff0000, #cc0000)',
    followers: '125K subscribers',
    url: 'https://youtube.com',
    cta: 'Subscribe',
  },
  {
    name: 'TikTok',
    icon: '♪',
    color: '#ffffff',
    bg: 'linear-gradient(135deg, #010101, #69c9d0)',
    followers: '200K followers',
    url: 'https://tiktok.com',
    cta: 'Follow',
  },
  {
    name: 'Discord',
    icon: '💬',
    color: '#ffffff',
    bg: 'linear-gradient(135deg, #5865f2, #7289da)',
    followers: '15K members',
    url: 'https://discord.com',
    cta: 'Join',
  },
  {
    name: 'GitHub',
    icon: '⌥',
    color: '#ffffff',
    bg: 'linear-gradient(135deg, #24292e, #444)',
    followers: '8K stars',
    url: 'https://github.com',
    cta: 'Star',
  },
  {
    name: 'Facebook',
    icon: 'f',
    color: '#ffffff',
    bg: 'linear-gradient(135deg, #1877f2, #42a5f5)',
    followers: '62K likes',
    url: 'https://facebook.com',
    cta: 'Like',
  },
];

export default function SocialConnect() {
  return (
    <section id="social" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>Community</div>
          <h2 className={styles.title}>Join Our <span className={styles.highlight}>Vibrant</span> Community</h2>
          <p className={styles.subtitle}>Connect with 500,000+ innovators across every platform. We\'re everywhere you are.</p>
        </div>

        <div className={styles.grid}>
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <div className={styles.iconWrap} style={{ background: s.bg }}>
                <span className={styles.icon}>{s.icon}</span>
              </div>
              <div className={styles.info}>
                <div className={styles.name}>{s.name}</div>
                <div className={styles.followers}>{s.followers}</div>
              </div>
              <div className={styles.cta}>{s.cta} →</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
