import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './Hero.module.css';

function CheckIcon({ size = 14, strokeWidth = 2.5 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2dbb54" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5"></path>
    </svg>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  const s = t.home;

  return (
    <section id="vrh" className={styles.hero}>
      <div>
        <div className={styles.badge}>
          <CheckIcon />
          {s.heroBadge}
        </div>
        <h1 className={styles.title}>{s.heroTitle}</h1>
        <p className={styles.sub}>{s.heroSub}</p>
        <div className={styles.stores}>
          <a href="https://apps.apple.com/hr/app/senvia/id6759839112?l=hr" target="_blank" rel="noopener" className={`hv-lift ${styles.storeLink}`}>
            <img src="/uploads/Download_on_the_App_Store_Badge.svg.webp" alt="Download on the App Store" height="52" style={{ display: 'block', borderRadius: '10px' }} />
          </a>
          <a href="https://play.google.com/store/apps/details?id=com.senviaapp.senvia&hl=hr" target="_blank" rel="noopener" className={`hv-lift ${styles.storeLink}`}>
            <img src="/assets/google-play-badge.png" alt="Get it on Google Play" height="52" style={{ display: 'block', borderRadius: '10px' }} />
          </a>
        </div>
        <div className={styles.notes}>
          <span className={styles.note}><CheckIcon strokeWidth={3} />{s.note1}</span>
          <span className={styles.note}><CheckIcon strokeWidth={3} />{s.note2}</span>
          <span className={styles.note}><CheckIcon strokeWidth={3} />{s.note3}</span>
        </div>
      </div>

      <div className={styles.mockupWrap}>
        <div className={styles.mockupBlob}></div>
        <div className={styles.mockupPhone}>
          <div className={styles.mockupScreen}>
            <img src="/assets/app-home.png" alt="Senvia aplikacija, predložene vožnje" style={{ display: 'block', width: '100%' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
