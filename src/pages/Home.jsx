import { useLanguage } from '../context/LanguageContext.jsx';
import SEO from '../components/SEO.jsx';
import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import Stats from '../components/Stats.jsx';
import Marquee from '../components/Marquee.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import WhoFor from '../components/WhoFor.jsx';
import Trust from '../components/Trust.jsx';
import Reviews from '../components/Reviews.jsx';
import FAQ from '../components/FAQ.jsx';
import CTA from '../components/CTA.jsx';
import Footer from '../components/Footer.jsx';
import { SITE_URL } from '../lib/seo.js';

export default function Home() {
  const { t } = useLanguage();
  const s = t.home;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Senvia',
      url: SITE_URL,
      logo: `${SITE_URL}/uploads/1024x1024bb.png`,
      sameAs: [
        'https://www.instagram.com/senvia.app/',
        'https://www.facebook.com/people/Senvia-App/61573275304879/',
        'https://www.tiktok.com/@senvia_app',
        'https://www.linkedin.com/company/senviaapp/'
      ],
      email: 'contact@senviaapp.com'
    },
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: 'Senvia',
      operatingSystem: 'iOS, Android',
      applicationCategory: 'TravelApplication',
      description: s.heroSub,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      downloadUrl: [
        'https://apps.apple.com/hr/app/senvia/id6759839112?l=hr',
        'https://play.google.com/store/apps/details?id=com.senviaapp.senvia&hl=hr'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ];

  return (
    <>
      <SEO
        title="Senvia | Paketi putuju s lakoćom"
        description={s.heroSub}
        path="/"
        jsonLd={jsonLd}
      />
      <Header />
      <Hero />
      <Stats />
      <Marquee />
      <HowItWorks />
      <WhoFor />
      <Trust />
      <Reviews />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}
