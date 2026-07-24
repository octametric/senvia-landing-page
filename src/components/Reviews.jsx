import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './Reviews.module.css';

// Review content is sourced from real store reviews and intentionally kept in the
// original language regardless of the selected site language, matching the source.
const REVIEWS = [
  { name: 'Denis Loparić', title: null, text: 'Vrhunska aplikacija, svakako preporučam 👍', platform: 'google' },
  { name: 'Bella Frida', title: 'Preporuke', text: 'Ovo sam baš trebala, super iskustvo', platform: 'apple' },
  { name: 'Leon Jakopović', title: null, text: 'Odlična aplikacija, intuitivno koristenje. Slanje paketa brzo i pouzdano.', platform: 'google' },
  { name: 'Jficjcicivi', title: 'Top aplikacija', text: 'Odlična aplikacija, pogotovo ako ste stalno na putu', platform: 'apple' },
  { name: 'Domagoj Lovković', title: null, text: 'Odlično, lakše je poslati paket', platform: 'google' },
  { name: 'Nenobell', title: '10/10', text: 'Konacno jako korisna i jednostavna aplikacija koja omogucuje slanje paketa na brz i efikasan nacin', platform: 'apple' }
];

function GooglePlayBadge({ className }) {
  return (
    <span className={className}>
      <svg width="11" height="11" viewBox="0 0 512 512">
        <path fill="#34A853" d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1z"></path>
        <path fill="#00C4FF" d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z"></path>
        <path fill="#FFCE00" d="M472.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8z"></path>
        <path fill="#FF3A44" d="M104.6 499l280.8-161.2-60.1-60.1L104.6 499z"></path>
      </svg>
      Google Play
    </span>
  );
}

function AppStoreBadge({ className }) {
  return (
    <span className={className}>
      <svg width="12" height="12" viewBox="0 0 384 512" fill="#0d96f6">
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path>
      </svg>
      App Store
    </span>
  );
}

export default function Reviews() {
  const { t } = useLanguage();
  const s = t.home;

  return (
    <section id="recenzije" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.kicker}>{s.revKicker}</div>
          <h2 className={styles.title}>{s.revTitle}</h2>
        </div>
        <div className="senvia-reviews-scroll">
          {REVIEWS.map((r, i) => (
            <div key={i} className={styles.card}>
              <span className={styles.stars}>★★★★★</span>
              {r.title && <div className={styles.cardHeading}>{r.title}</div>}
              <p className={styles.text}>{r.text}</p>
              <div className={styles.person}>
                <span className={styles.avatar}>{r.name.charAt(0)}</span>
                <span className={styles.name}>{r.name}</span>
                {r.platform === 'google' ? <GooglePlayBadge className={styles.platform} /> : <AppStoreBadge className={styles.platform} />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
