import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './Marquee.module.css';

export default function Marquee() {
  const { t } = useLanguage();
  const routes = t.home.routes;
  const doubled = [...routes, ...routes];

  return (
    <div className={styles.wrap}>
      <div className="senvia-marquee-track">
        {doubled.map((r, i) => (
          <span key={i} className={styles.pill}>
            {r.a}
            <svg width="26" height="10" viewBox="0 0 26 10" fill="none" stroke="#2dbb54" strokeWidth="1.8" strokeLinecap="round">
              <path d="M1 5h20" strokeDasharray="2.5 3.5"></path>
              <path d="M17 1l5 4-5 4"></path>
            </svg>
            {r.b}
          </span>
        ))}
      </div>
    </div>
  );
}
