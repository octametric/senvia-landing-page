import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './Stats.module.css';

const RIDES_COUNT = 182;
const USERS_COUNT = 521;
const LAUNCH_DATE = new Date('2026-07-23').getTime();

export default function Stats() {
  const { t } = useLanguage();
  const s = t.home;
  const ref = useRef(null);
  const [statP, setStatP] = useState(0);
  const started = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const runAnimation = () => {
      if (started.current) return;
      started.current = true;
      const t0 = Date.now();
      timerRef.current = setInterval(() => {
        const p = Math.min(1, (Date.now() - t0) / 2000);
        setStatP(p);
        if (p >= 1) clearInterval(timerRef.current);
      }, 40);
    };

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      runAnimation();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        runAnimation();
      }
    }, { threshold: 0.4 });

    observer.observe(node);

    return () => {
      observer.disconnect();
      clearInterval(timerRef.current);
    };
  }, []);

  const ease = 1 - Math.pow(1 - statP, 3);
  const weeks = Math.max(0, Math.floor((Date.now() - LAUNCH_DATE) / 604800000));
  const stat1 = Math.round((RIDES_COUNT + weeks * 4) * ease);
  const stat2 = Math.round((USERS_COUNT + weeks * 10) * ease);

  return (
    <section className={styles.wrap}>
      <div ref={ref} className={styles.grid}>
        <div className={styles.cell}>
          <div className={styles.num}>{stat1}</div>
          <div className={styles.label}>{s.stat1l}</div>
        </div>
        <div className={styles.cellMid}>
          <div className={styles.num}>{stat2}</div>
          <div className={styles.label}>{s.stat2l}</div>
        </div>
        <div className={styles.cell}>
          <div className={styles.num}>24/7</div>
          <div className={styles.label}>{s.stat3l}</div>
        </div>
      </div>
    </section>
  );
}
