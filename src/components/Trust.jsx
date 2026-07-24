import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './Trust.module.css';

export default function Trust() {
  const { t } = useLanguage();
  const s = t.home;

  return (
    <section id="zasto" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.kicker}>{s.trustKicker}</div>
          <h2 className={styles.title}>{s.trustTitle}</h2>
        </div>
        <div className={styles.grid}>
          <div className={styles.card}>
            <span className={styles.iconWrap}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#1a9e44" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            </span>
            <h3 className={styles.cardTitle}>{s.f1t}</h3>
            <p className={styles.cardDesc}>{s.f1d}</p>
          </div>
          <div className={styles.card}>
            <span className={styles.iconWrap}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#1a9e44" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
            </span>
            <h3 className={styles.cardTitle}>{s.f2t}</h3>
            <p className={styles.cardDesc}>{s.f2d}</p>
          </div>
          <div className={styles.card}>
            <span className={styles.iconWrap}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#1a9e44" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z"></path></svg>
            </span>
            <h3 className={styles.cardTitle}>{s.f3t}</h3>
            <p className={styles.cardDesc}>{s.f3d}</p>
          </div>
          <div className={styles.card}>
            <span className={styles.iconWrap}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#1a9e44" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
            </span>
            <h3 className={styles.cardTitle}>{s.f4t}</h3>
            <p className={styles.cardDesc}>{s.f4d}</p>
          </div>
        </div>
        <div className={styles.banner}>
          <span className={styles.bannerIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
          </span>
          <span className={styles.bannerText}>
            <span className={styles.bannerTitle}>{s.secTitle}</span>
            <span className={styles.bannerDesc}>{s.secDesc}</span>
          </span>
          <span className={styles.payRow}>
            <span className={styles.payPill}>
              <svg width="15" height="15" viewBox="0 0 384 512" fill="#12261a"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path></svg>
              Pay
            </span>
            <span className={styles.payPill}>
              <svg width="15" height="15" viewBox="0 0 18 18">
                <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"></path>
                <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"></path>
                <path fill="#FBBC05" d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33z"></path>
                <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.9 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"></path>
              </svg>
              Pay
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
