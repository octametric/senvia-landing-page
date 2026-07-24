import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './WhoFor.module.css';

function Check({ color = '#2dbb54' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}>
      <path d="M20 6L9 17l-5-5"></path>
    </svg>
  );
}

export default function WhoFor() {
  const { t } = useLanguage();
  const s = t.home;

  return (
    <section id="zakoga" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.kicker}>{s.whoKicker}</div>
          <h2 className={styles.title}>{s.whoTitle}</h2>
        </div>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.badge}>{s.sBadge}</div>
            <h3 className={styles.cardTitle}>{s.sTitle}</h3>
            <p className={styles.cardDesc}>{s.sDesc}</p>
            <div className={styles.bullets}>
              <div className={styles.bullet}><Check />{s.sB1}</div>
              <div className={styles.bullet}><Check />{s.sB2}</div>
              <div className={styles.bullet}><Check />{s.sB3}</div>
            </div>
          </div>
          <div className={styles.cardGreen}>
            <div className={styles.badgeGreen}>{s.tBadge}</div>
            <h3 className={styles.cardTitle}>{s.tTitle}</h3>
            <p className={styles.cardDescGreen}>{s.tDesc}</p>
            <div className={styles.bullets}>
              <div className={styles.bulletGreen}><Check color="#ffffff" />{s.tB1}</div>
              <div className={styles.bulletGreen}><Check color="#ffffff" />{s.tB2}</div>
              <div className={styles.bulletGreen}><Check color="#ffffff" />{s.tB3}</div>
              <div className={styles.bulletGreen}><Check color="#ffffff" />{s.tB4}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
