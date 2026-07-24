import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './FAQ.module.css';

export default function FAQ() {
  const { t } = useLanguage();
  const s = t.home;
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.head}>
        <div className={styles.kicker}>FAQ</div>
        <h2 className={styles.title}>{s.faqTitle}</h2>
      </div>
      <div className={styles.list}>
        {s.faqs.map((f, i) => {
          const open = openFaq === i;
          return (
            <div key={i} className={styles.item}>
              <div className={styles.question} onClick={() => setOpenFaq((v) => (v === i ? -1 : i))}>
                <span className={styles.questionText}>{f.q}</span>
                <svg
                  width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a9e44" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
                  className={styles.chevron}
                  style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                >
                  <path d="M6 9l6 6 6-6"></path>
                </svg>
              </div>
              {open && <p className={styles.answer}>{f.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
