import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { ProductsSection } from './sections/ProductsSection';
import { BrandsSection } from './sections/BrandsSection';
import { ApplicationsSection } from './sections/ApplicationsSection';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { WhyChooseSection } from './sections/WhyChooseSection';
import { QualitySection } from './sections/QualitySection';
import { NewsSection } from './sections/NewsSection';
import { RfqSection } from './sections/RfqSection';
import { ContactSection } from './sections/ContactSection';
import { LOCALES } from './locales';
import type { LanguageCode } from './locales/types';
import { detectRecommendedCurrency, type CurrencyCode } from './config/currency';

const SECTION_IDS = ['home', 'products', 'brands', 'applications', 'capabilities', 'about', 'news', 'contact', 'rfq'];

export function App() {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [currency, setCurrency] = useState<CurrencyCode>(() => detectRecommendedCurrency());
  const [activeSection, setActiveSection] = useState<string>('home');
  const [prefillPartNumber, setPrefillPartNumber] = useState<string>('');
  const [prefillBrand, setPrefillBrand] = useState<string>('');

  const t = LOCALES[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToRfqWithPrefill = (partNumber: string, brand?: string) => {
    setPrefillPartNumber(partNumber);
    if (brand) setPrefillBrand(brand);
    const rfqEl = document.getElementById('rfq');
    if (rfqEl) {
      rfqEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToRfqWithBrand = (brand: string) => {
    setPrefillBrand(brand);
    const rfqEl = document.getElementById('rfq');
    if (rfqEl) {
      rfqEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-shell">
      <Navbar
        t={t}
        lang={lang}
        onChangeLang={setLang}
        currency={currency}
        onChangeCurrency={setCurrency}
        activeSection={activeSection}
      />

      <main>
        <HeroSection t={t} />
        <ProductsSection t={t} onSelectForRfq={scrollToRfqWithPrefill} />
        <BrandsSection t={t} onSelectBrandForRfq={scrollToRfqWithBrand} />
        <ApplicationsSection t={t} />
        <CapabilitiesSection t={t} />
        <WhyChooseSection t={t} />
        <QualitySection t={t} />
        <NewsSection t={t} />
        <RfqSection
          t={t}
          currency={currency}
          prefillPartNumber={prefillPartNumber}
          prefillBrand={prefillBrand}
        />
        <ContactSection t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}

export default App;
