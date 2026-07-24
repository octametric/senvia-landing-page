import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './Footer.module.css';

export default function Footer() {
  const { t } = useLanguage();
  const s = t.home;

  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <a href="#vrh" className={styles.brandLink}>
            <img src="/uploads/1024x1024bb.png" alt="Senvia logo" width="42" height="42" style={{ borderRadius: '11px', display: 'block' }} />
            <span className={styles.brandName}>Senvia</span>
          </a>
          <p className={styles.tagline}>{s.footTag}</p>
          <div className={styles.socials}>
            <a href="https://www.instagram.com/senvia.app/" target="_blank" rel="noopener" aria-label="Instagram" className={`hv-social ${styles.socialIcon}`}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#167a38" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"></rect><circle cx="12" cy="12" r="4.2"></circle><circle cx="17.6" cy="6.4" r="1.15" fill="#167a38" stroke="none"></circle></svg>
            </a>
            <a href="https://www.facebook.com/people/Senvia-App/61573275304879/" target="_blank" rel="noopener" aria-label="Facebook" className={`hv-social ${styles.socialIcon}`}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#167a38"><path d="M13.5 21v-7h2.6l.4-3h-3V9.1c0-.9.3-1.5 1.6-1.5h1.5V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8v3h2.7v7h2.8z"></path></svg>
            </a>
            <a href="https://www.tiktok.com/@senvia_app" target="_blank" rel="noopener" aria-label="TikTok" className={`hv-social ${styles.socialIcon}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#167a38"><path d="M16.6 3c.4 2.1 1.8 3.6 3.9 3.9v3c-1.5 0-2.8-.5-3.9-1.3v6.1c0 3.6-2.6 5.8-5.7 5.8-3 0-5.4-2.3-5.4-5.3 0-3.2 2.9-5.6 6.2-5.1v3.1c-1.6-.5-3.1.6-3.1 2 0 1.3 1 2.3 2.4 2.3 1.5 0 2.5-1.1 2.5-2.8V3h3.1z"></path></svg>
            </a>
            <a href="https://www.linkedin.com/company/senviaapp/" target="_blank" rel="noopener" aria-label="LinkedIn" className={`hv-social ${styles.socialIcon}`}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#167a38"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4v16h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-8.5c0-2.03-.04-4.64-2.83-4.64-2.83 0-3.27 2.2-3.27 4.48V24h-4V8z"></path></svg>
            </a>
          </div>
        </div>
        <div>
          <div className={styles.heading}>{s.footApp}</div>
          <div className={styles.links}>
            <a href="#kako" className={`hv-nav ${styles.link}`}>{s.navHow}</a>
            <a href="#zakoga" className={`hv-nav ${styles.link}`}>{s.navWho}</a>
            <a href="#zasto" className={`hv-nav ${styles.link}`}>{s.navTrust}</a>
            <a href="#faq" className={`hv-nav ${styles.link}`}>FAQ</a>
          </div>
        </div>
        <div>
          <div className={styles.heading}>{s.footGet}</div>
          <div className={styles.links}>
            <a href="https://apps.apple.com/hr/app/senvia/id6759839112?l=hr" target="_blank" rel="noopener" className={`hv-nav ${styles.link}`}>App Store</a>
            <a href="https://play.google.com/store/apps/details?id=com.senviaapp.senvia&hl=hr" target="_blank" rel="noopener" className={`hv-nav ${styles.link}`}>Google Play</a>
          </div>
        </div>
        <div>
          <div className={styles.heading}>{s.footLegal}</div>
          <div className={styles.links}>
            <a href="https://www.senviaapp.com/terms-and-conditions" target="_blank" rel="noopener" className={`hv-nav ${styles.link}`}>{s.footTerms}</a>
            <a href="https://www.senviaapp.com/terms-and-conditions" target="_blank" rel="noopener" className={`hv-nav ${styles.link}`}>{s.footPrivacy}</a>
            <Link to="/account-deletion" className={`hv-nav ${styles.link}`}>{s.footDelete}</Link>
            <a href="mailto:contact@senviaapp.com" className={`hv-nav ${styles.link}`}>contact@senviaapp.com</a>
          </div>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div className={styles.bottomInner}>
          <span>© 2026 Riddo Digital. {s.footRights}</span>
          <span>senviaapp.com</span>
        </div>
      </div>
    </footer>
  );
}
