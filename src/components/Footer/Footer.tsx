import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <Zap size={24} className={styles.logoIcon} />
              <span>NexaVibe</span>
            </Link>
            <p className={styles.tagline}>
              The future of digital innovation. Powered by AI, driven by community, defined by results.
            </p>
            <div className={styles.contact}>
              <div className={styles.contactItem}>
                <Mail size={14} />
                <span>hello@nexavibe.io</span>
              </div>
              <div className={styles.contactItem}>
                <Phone size={14} />
                <span>+1 (888) 639-2842</span>
              </div>
              <div className={styles.contactItem}>
                <MapPin size={14} />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          <div className={styles.links}>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Product</h4>
              <ul>
                <li><a href="/#features" className={styles.link}>Features</a></li>
                <li><a href="/#pricing" className={styles.link}>Pricing</a></li>
                <li><a href="/#" className={styles.link}>Changelog</a></li>
                <li><a href="/#" className={styles.link}>Roadmap</a></li>
              </ul>
            </div>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Company</h4>
              <ul>
                <li><Link to="/leadership" className={styles.link}>Leadership</Link></li>
                <li><a href="/#" className={styles.link}>About Us</a></li>
                <li><a href="/#" className={styles.link}>Blog</a></li>
                <li><a href="/#" className={styles.link}>Careers</a></li>
              </ul>
            </div>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Legal</h4>
              <ul>
                <li><a href="/#" className={styles.link}>Privacy Policy</a></li>
                <li><a href="/#" className={styles.link}>Terms of Service</a></li>
                <li><a href="/#" className={styles.link}>Cookie Policy</a></li>
                <li><a href="/#" className={styles.link}>GDPR</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© 2025 NexaVibe. All rights reserved.</p>
          <p className={styles.copy}>Built with ❤️ and 🔴 passion</p>
        </div>
      </div>
    </footer>
  );
}
