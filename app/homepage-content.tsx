"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./homepage.module.css";

type Language = "EN" | "FR" | "AR";

type PageCopy = {
  aboutEyebrow: string;
  aboutTitle: string;
  aboutBody: string;
  productsEyebrow: string;
  productsTitle: string;
  featured: string;
  inDevelopment: string;
  carthageTitle: string;
  carthageBody: string;
  nextProduct: string;
  nextProductBody: string;
  contactEyebrow: string;
  contactTitle: string;
  contactBody: string;
  contactLink: string;
  slogan: string;
  rightsReserved: string;
  continueToAbout: string;
  homeHeading: string;
  languageLabel: string;
};

const copy: Record<Language, PageCopy> = {
  EN: {
    aboutEyebrow: "About Gharmax",
    aboutTitle: "Healthcare, connected with care.",
    aboutBody: "Gharmax builds thoughtful software for healthcare logistics and coordination, designed around the people who rely on it.",
    productsEyebrow: "Products & services",
    productsTitle: "Tools that bring care closer.",
    featured: "Available",
    inDevelopment: "In development",
    carthageTitle: "Carthage Care",
    carthageBody: "Cross-border clinic and emergency coordination for patients and care teams.",
    nextProduct: "Coming soon",
    nextProductBody: "More connected-care tools are on the way.",
    contactEyebrow: "Contact us",
    contactTitle: "Let’s make care move forward.",
    contactBody: "Have a partnership, question, or idea to discuss? We’d love to hear from you.",
    contactLink: "Get in touch",
    slogan: "Care, connected.",
    rightsReserved: "All rights reserved.",
    continueToAbout: "Continue to About Gharmax",
    homeHeading: "GHARMAX — Care, connected.",
    languageLabel: "Choose language",
  },
  FR: {
    aboutEyebrow: "À propos de Gharmax",
    aboutTitle: "Des soins mieux connectés, avec attention.",
    aboutBody: "Gharmax crée des logiciels réfléchis pour la logistique et la coordination des soins, conçus autour des personnes qui en dépendent.",
    productsEyebrow: "Produits et services",
    productsTitle: "Des outils pour rapprocher les soins.",
    featured: "Disponible",
    inDevelopment: "En développement",
    carthageTitle: "Carthage Care",
    carthageBody: "Coordination transfrontalière des cliniques et des urgences pour les patients et les équipes de soins.",
    nextProduct: "Bientôt disponible",
    nextProductBody: "D’autres outils pour des soins connectés arrivent bientôt.",
    contactEyebrow: "Contactez-nous",
    contactTitle: "Faisons avancer les soins.",
    contactBody: "Un partenariat, une question ou une idée à partager ? Écrivez-nous.",
    contactLink: "Nous contacter",
    slogan: "Le soin, mieux connecté.",
    rightsReserved: "Tous droits réservés.",
    continueToAbout: "Continuer vers À propos de Gharmax",
    homeHeading: "GHARMAX — Le soin, mieux connecté.",
    languageLabel: "Choisir la langue",
  },
  AR: {
    aboutEyebrow: "عن قرماكس",
    aboutTitle: "رعاية صحية مترابطة، باهتمام.",
    aboutBody: "تطوّر قرماكس برمجيات مدروسة للخدمات اللوجستية والتنسيق الصحي، تتمحور حول الأشخاص الذين يعتمدون عليها.",
    productsEyebrow: "المنتجات والخدمات",
    productsTitle: "أدوات تقرّب الرعاية.",
    featured: "متاح",
    inDevelopment: "قيد التطوير",
    carthageTitle: "Carthage Care",
    carthageBody: "تنسيق العيادات والطوارئ عبر الحدود للمرضى وفرق الرعاية.",
    nextProduct: "قريباً",
    nextProductBody: "المزيد من أدوات الرعاية المترابطة قريباً.",
    contactEyebrow: "تواصل معنا",
    contactTitle: "لنجعل الرعاية تتقدم.",
    contactBody: "لديك شراكة أو سؤال أو فكرة؟ يسعدنا أن نسمع منك.",
    contactLink: "ابدأ التواصل",
    slogan: "رعاية مترابطة.",
    rightsReserved: "جميع الحقوق محفوظة.",
    continueToAbout: "تابع إلى نبذة عن قرماكس",
    homeHeading: "قرماكس — رعاية مترابطة.",
    languageLabel: "اختر اللغة",
  },
};

const futurePrograms = ["future-one", "future-two", "future-three", "future-four"];

export default function HomepageContent() {
  const [language, setLanguage] = useState<Language>("EN");
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    document.documentElement.dir = language === "AR" ? "rtl" : "ltr";
  }, [language]);

  return (
    <main className={styles.site}>
      <section className={styles.hero} id="home" aria-label="GHARMAX">
        <h1 className={styles.visuallyHidden}>{t.homeHeading}</h1>
        <a className={styles.heroLink} href="#about" aria-label={t.continueToAbout}>
          <Image
            className={styles.heroLogo}
            src="/images/gharmax-attached-logo.png"
            alt="GHARMAX logo"
            width={1093}
            height={264}
            priority
          />
        </a>
      </section>

      <section className={styles.aboutSection} id="about" aria-labelledby="about-title">
        <div className={styles.sectionContent}>
          <p className={styles.eyebrow}>{t.aboutEyebrow}</p>
          <h2 className={styles.sectionTitle} id="about-title">{t.aboutTitle}</h2>
          <p className={styles.sectionBody}>{t.aboutBody}</p>
        </div>
      </section>

      <section className={styles.productsSection} id="products" aria-labelledby="products-title">
        <div className={styles.productsHeading}>
          <p className={styles.eyebrow}>{t.productsEyebrow}</p>
          <h2 className={styles.sectionTitle} id="products-title">{t.productsTitle}</h2>
        </div>
        <div className={styles.productGrid}>
          <a className={`${styles.productCard} ${styles.featuredCard}`} href="https://carthage-care.vercel.app" aria-label={`${t.carthageTitle}: ${t.carthageBody}`}>
            <span className={styles.cardStatus}>{t.featured}</span>
            <Image className={styles.carthageLogo} src="/images/carthage-care-logo.jpg" alt="Carthage Care logo" width={212} height={290} />
            <div className={styles.cardCopy}>
              <h3>{t.carthageTitle}</h3>
              <p>{t.carthageBody}</p>
            </div>
          </a>
          {futurePrograms.map((program) => (
            <article className={`${styles.productCard} ${styles.futureCard}`} key={program}>
              <span className={styles.cardStatus}>{t.inDevelopment}</span>
              <div className={styles.futureCopy}>
                <h3>{t.nextProduct}</h3>
                <p>{t.nextProductBody}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.contactSection} id="contact" aria-labelledby="contact-title">
        <div className={styles.contactContent}>
          <p className={styles.eyebrow}>{t.contactEyebrow}</p>
          <h2 className={styles.sectionTitle} id="contact-title">{t.contactTitle}</h2>
          <p className={styles.sectionBody}>{t.contactBody}</p>
          <a className={styles.contactLink} href="mailto:info@gharmax.com?subject=Hello%20Gharmax">{t.contactLink}</a>
        </div>
        <footer className={styles.footer}>
          <p className={styles.copyright}>© 2026 GHARMAX — {t.slogan} {t.rightsReserved}</p>
          <div className={styles.languageSwitch} role="group" aria-label={t.languageLabel}>
            {(["EN", "FR", "AR"] as Language[]).map((item) => (
              <button key={item} type="button" aria-pressed={language === item} onClick={() => setLanguage(item)}>
                {item}
              </button>
            ))}
          </div>
        </footer>
      </section>
    </main>
  );
}
