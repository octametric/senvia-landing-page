import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import SEO from '../components/SEO.jsx';
import LangToggle from '../components/LangToggle.jsx';
import styles from './AccountDeletion.module.css';

export default function AccountDeletion() {
  const { t } = useLanguage();
  const s = t.account;

  return (
    <>
      <SEO
        title="Senvia — Brisanje računa"
        description={s.intro}
        path="/account-deletion"
      />
      <div className={styles.page}>
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Link to="/" className={styles.brandLink}>
              <img src="/uploads/1024x1024bb.png" alt="Senvia logo" width="46" height="46" style={{ borderRadius: '12px', display: 'block', boxShadow: '0 2px 8px rgba(18,38,26,0.14)' }} />
              <span className={styles.brandName}>Senvia</span>
            </Link>
            <div className={styles.langToggle}>
              <LangToggle activeBg="#12261a" />
            </div>
            <Link to="/" className={`hv-nav ${styles.backLink}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"></path><path d="M12 19l-7-7 7-7"></path></svg>
              <span>{s.back}</span>
            </Link>
          </div>
        </header>

        <main className={styles.main}>
          <div className={styles.kicker}>{s.kicker}</div>
          <h1 className={styles.title}>{s.title}</h1>
          <p className={styles.intro}>{s.intro}</p>

          <div className={styles.panel}>
            <h2 className={styles.panelTitle}>{s.inAppTitle}</h2>
            <div className={styles.stepList}>
              <div className={styles.stepRow}>
                <span className={styles.stepNum}>1</span>
                <p className={styles.stepText}>{s.step1}</p>
              </div>
              <div className={styles.stepRow}>
                <span className={styles.stepNum}>2</span>
                <p className={styles.stepText}>{s.step2}</p>
              </div>
              <div className={styles.stepRow}>
                <span className={styles.stepNum}>3</span>
                <p className={styles.stepText}>{s.step3}</p>
              </div>
            </div>
          </div>

          <div className={styles.warning}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c97b2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}>
              <path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path>
              <path d="M12 9v4"></path>
              <path d="M12 17h.01"></path>
            </svg>
            <p className={styles.warningText}>{s.warning}</p>
          </div>

          <div className={styles.card}>
            <h2 className={styles.cardTitle}>{s.noAccessTitle}</h2>
            <p className={styles.cardDesc}>{s.noAccessDesc}</p>
            <a href="mailto:contact@senviaapp.com" className={`hv-cta ${styles.emailBtn}`}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"></rect><path d="M22 7l-10 7L2 7"></path></svg>
              contact@senviaapp.com
            </a>
          </div>
        </main>

        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <Link to="/" className={styles.footerBrand}>
              <img src="/uploads/1024x1024bb.png" alt="Senvia logo" width="28" height="28" style={{ borderRadius: '8px', display: 'block' }} />
              <span className={styles.footerBrandName}>Senvia</span>
            </Link>
            <span className={styles.rights}>© 2026 Riddo Digital. {s.rights}</span>
          </div>
        </footer>
      </div>
    </>
  );
}
