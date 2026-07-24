import { useLanguage } from '../context/LanguageContext.jsx';

const pill = {
  border: 'none',
  cursor: 'pointer',
  fontFamily: "'Instrument Sans', sans-serif",
  fontWeight: 700,
  fontSize: '13px',
  padding: '5px 12px',
  borderRadius: '999px',
  transition: 'all .2s'
};

export default function LangToggle({ activeBg = '#2dbb54', style }) {
  const { lang, setLang } = useLanguage();

  return (
    <div style={{ display: 'flex', gap: '3px', background: '#eef6f0', borderRadius: '999px', padding: '3px', ...style }}>
      <button
        onClick={() => setLang('hr')}
        style={{ ...pill, background: lang === 'hr' ? activeBg : 'transparent', color: lang === 'hr' ? '#ffffff' : '#3c5346' }}
      >
        HR
      </button>
      <button
        onClick={() => setLang('en')}
        style={{ ...pill, background: lang === 'en' ? activeBg : 'transparent', color: lang === 'en' ? '#ffffff' : '#3c5346' }}
      >
        EN
      </button>
    </div>
  );
}
