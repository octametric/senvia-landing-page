import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './CTA.module.css';

export default function CTA() {
  const { t } = useLanguage();
  const s = t.home;

  return (
    <section id="preuzmi" className={styles.section}>
      <div className={styles.card}>
        <img src="/uploads/1024x1024bb.png" alt="Senvia" width="64" height="64" className={styles.logo} />
        <h2 className={styles.title}>{s.ctaTitle}</h2>
        <p className={styles.sub}>{s.ctaSub}</p>
        <div className={styles.stores}>
          <a href="https://apps.apple.com/hr/app/senvia/id6759839112?l=hr" target="_blank" rel="noopener" className={`hv-lift ${styles.storeLink}`}>
            <img src="/uploads/Download_on_the_App_Store_Badge.svg.webp" alt="Download on the App Store" height="54" style={{ display: 'block', borderRadius: '10px' }} />
          </a>
          <a href="https://play.google.com/store/apps/details?id=com.senviaapp.senvia&hl=hr" target="_blank" rel="noopener" className={`hv-lift ${styles.storeLink}`}>
            <img src="/assets/google-play-badge.png" alt="Get it on Google Play" height="54" style={{ display: 'block', borderRadius: '10px' }} />
          </a>
        </div>
      </div>
    </section>
  );
}
