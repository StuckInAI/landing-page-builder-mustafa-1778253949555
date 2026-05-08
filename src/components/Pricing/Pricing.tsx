import { Check, Zap, Crown, Rocket } from 'lucide-react';
import styles from './Pricing.module.css';
import { Plan } from '@/types';

const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'Perfect for individuals and small projects',
    features: [
      'Up to 5 projects',
      'AI Chat (100 msgs/day)',
      'Basic analytics',
      'Community support',
      '1GB storage',
    ],
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$49',
    period: '/month',
    description: 'For growing teams and serious builders',
    features: [
      'Unlimited projects',
      'AI Chat (unlimited)',
      'Advanced analytics',
      'Priority support',
      '100GB storage',
      'Custom integrations',
      'API access',
    ],
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '$199',
    period: '/month',
    description: 'For large organizations with full control',
    features: [
      'Everything in Pro',
      'Dedicated AI models',
      'Custom SLAs',
      '24/7 phone support',
      'Unlimited storage',
      'SSO & SAML',
      'Compliance tools',
      'Custom contracts',
    ],
    highlighted: false,
  },
];

const icons = { starter: Rocket, pro: Zap, enterprise: Crown };

export default function Pricing() {
  function handlePayment(planId: string) {
    const msgs: Record<string, string> = {
      starter: 'Starting your free plan!',
      pro: 'Redirecting to Pro checkout (Stripe)...',
      enterprise: 'Connecting you with our sales team...',
    };
    alert(msgs[planId] || 'Processing...');
  }

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>Pricing</div>
          <h2 className={styles.title}>Simple, <span className={styles.highlight}>Transparent</span> Pricing</h2>
          <p className={styles.subtitle}>Choose the plan that fits your ambition. Upgrade anytime, no lock-in.</p>
        </div>

        <div className={styles.paymentBadges}>
          <span className={styles.payBadge}>💳 Stripe</span>
          <span className={styles.payBadge}>🅿️ PayPal</span>
          <span className={styles.payBadge}>₿ Crypto</span>
          <span className={styles.payBadge}>🏦 Bank Transfer</span>
          <span className={styles.payBadge}>📱 Apple Pay</span>
          <span className={styles.payBadge}>G Google Pay</span>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => {
            const Icon = icons[plan.id as keyof typeof icons];
            return (
              <div key={plan.id} className={plan.highlighted ? `${styles.card} ${styles.cardHighlighted}` : styles.card}>
                {plan.badge && <div className={styles.popularBadge}>{plan.badge}</div>}
                <div className={styles.planIcon}>
                  <Icon size={24} color="white" />
                </div>
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planDesc}>{plan.description}</p>
                <div className={styles.priceRow}>
                  <span className={styles.price}>{plan.price}</span>
                  <span className={styles.period}>{plan.period}</span>
                </div>
                <ul className={styles.features}>
                  {plan.features.map((f) => (
                    <li key={f} className={styles.feature}>
                      <Check size={16} className={styles.checkIcon} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={plan.highlighted ? `${styles.btn} ${styles.btnHighlighted}` : styles.btn}
                  onClick={() => handlePayment(plan.id)}
                >
                  {plan.id === 'starter' ? 'Get Started Free' : plan.id === 'enterprise' ? 'Contact Sales' : 'Start Pro Trial'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
