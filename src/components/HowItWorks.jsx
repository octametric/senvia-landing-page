import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './HowItWorks.module.css';

const SCREENS = [
  { src: '/assets/app-home.png', alt: 'Senvia, pronađi vožnju' },
  { src: '/assets/app-share.png', alt: 'Senvia, objavi zahtjev' },
  { src: '/assets/app-profile.png', alt: 'Senvia, profil korisnika' },
  { src: '/assets/app-chat.png', alt: 'Senvia chat' },
  { src: '/assets/app-review.png', alt: 'Senvia, ocijeni iskustvo' }
];

export default function HowItWorks() {
  const { t } = useLanguage();
  const s = t.home;
  const [step, setStep] = useState(0);
  const timerRef = useRef(null);

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setStep((v) => (v + 1) % 5), 4200);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const selectStep = (i) => {
    setStep(i);
    startTimer();
  };

  return (
    <section id="kako" className={styles.section}>
      <div>
        <div className={styles.kicker}>{s.howKicker}</div>
        <h2 className={styles.title}>{s.howTitle}</h2>
        <div className={styles.steps}>
          {s.steps.map((st, i) => {
            const active = step === i;
            return (
              <div
                key={i}
                onClick={() => selectStep(i)}
                className={`${styles.step} ${active ? styles.stepActive : ''}`}
              >
                <span className={`${styles.stepNum} ${active ? styles.stepNumActive : ''}`}>
                  {'0' + (i + 1)}
                </span>
                <span style={{ flex: 1 }}>
                  <span className={styles.stepTitle}>{st.title}</span>
                  <span className={styles.stepDesc}>{st.desc}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.mockupWrap}>
        <div className={styles.mockupBlob}></div>
        <div className={styles.mockupPhone}>
          <div className={styles.mockupScreen}>
            <div className={styles.screenStack}>
              {SCREENS.map((scr, i) => {
                const screenClass = `${styles.screen}`;
                const screenStyle = {
                  opacity: step === i ? 1 : 0,
                  transform: step === i ? 'translateY(0)' : 'translateY(12px)',
                  pointerEvents: step === i ? 'auto' : 'none'
                };
                if (i === 4) {
                  return (
                    <div key={i} className={screenClass} style={screenStyle}>
                      <div className={styles.reviewScreen}>
                        <img src={scr.src} alt={scr.alt} style={{ width: '100%', borderRadius: '18px', boxShadow: '0 18px 40px rgba(18,38,26,0.18)' }} />
                      </div>
                    </div>
                  );
                }
                return (
                  <div key={i} className={screenClass} style={screenStyle}>
                    <img src={scr.src} alt={scr.alt} style={{ display: 'block', width: '100%' }} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
