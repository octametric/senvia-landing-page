import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import LangToggle from './LangToggle.jsx';
import styles from './Header.module.css';

function BurgerIcon({ open }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#12261a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {open ? (
        <>
          <path d="M6 6l12 12"></path>
          <path d="M18 6L6 18"></path>
        </>
      ) : (
        <>
          <path d="M4 7h16"></path>
          <path d="M4 12h16"></path>
          <path d="M4 17h16"></path>
        </>
      )}
    </svg>
  );
}

export default function Header() {
  const { t } = useLanguage();
  const s = t.home;
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#vrh" className={styles.logo} onClick={close}>
          <img src="/uploads/1024x1024bb.png" alt="Senvia logo" width="46" height="46" className={styles.logoMark} />
          <span className={styles.logoText}>Senvia</span>
        </a>
        <nav className={styles.nav}>
          <a href="#kako" className={`hv-nav ${styles.navLink}`}>{s.navHow}</a>
          <a href="#zakoga" className={`hv-nav ${styles.navLink}`}>{s.navWho}</a>
          <a href="#zasto" className={`hv-nav ${styles.navLink}`}>{s.navTrust}</a>
          <a href="#faq" className={`hv-nav ${styles.navLink}`}>FAQ</a>
        </nav>
        <div className={styles.desktopLang}>
          <LangToggle activeBg="#2dbb54" />
        </div>
        <a href="#preuzmi" className={`hv-cta ${styles.cta} ${styles.desktopCta}`}>{s.navCta}</a>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? 'Zatvori izbornik' : 'Otvori izbornik'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <BurgerIcon open={open} />
        </button>
      </div>

      <div className={`${styles.mobilePanel} ${open ? styles.open : ''}`}>
        <div className={styles.mobilePanelInner}>
          <nav className={styles.mobileNav}>
            <a href="#kako" className={styles.mobileNavLink} onClick={close}>{s.navHow}</a>
            <a href="#zakoga" className={styles.mobileNavLink} onClick={close}>{s.navWho}</a>
            <a href="#zasto" className={styles.mobileNavLink} onClick={close}>{s.navTrust}</a>
            <a href="#faq" className={styles.mobileNavLink} onClick={close}>FAQ</a>
          </nav>
          <LangToggle activeBg="#2dbb54" />
          <a href="#preuzmi" className={styles.mobileCta} onClick={close}>{s.navCta}</a>
        </div>
      </div>
    </header>
  );
}
