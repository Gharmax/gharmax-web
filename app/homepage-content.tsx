"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./homepage.module.css";

type Language = "EN" | "FR" | "AR";

type PageCopy = {
  aboutEyebrow: string;
  aboutTitle: string;
  aboutBody: string[];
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
    aboutTitle: "Reliable solutions, Built to serve",
    aboutBody: [
      "At Gharmax, we build software that works as hard as the people who use it. As a technology company dedicated to developing custom applications and scalable software solutions, we bridge the gap between complex engineering and intuitive design. Whether we are architecting backend systems for growing enterprises or crafting seamless digital experiences for individual consumers, our goal remains the same: turning bold ideas into reliable, high-performing products.",
      "We operate across both the B2B and B2C landscapes because we believe great software should solve real problems at every level. For businesses, we deliver tailored platforms that streamline operations, automate workflows, and unlock new growth opportunities. For consumers, we create engaging, user-centric applications that simplify daily life and stand out in a crowded market. By working across both worlds, our team brings consumer-grade usability to enterprise tools and enterprise-grade reliability to everyday apps.",
      "What sets Gharmax apart is our commitment to building reliable solutions that are built to last for the long term. We don’t just write code; we partner with our clients and listen to our users to ensure every solution is adaptable, secure, and ready to scale as technology evolves. Driven by curiosity and grounded in practical execution, Gharmax stands by a simple promise: reliable solutions, built to serve.",
    ],
    productsEyebrow: "Products & services",
    productsTitle: "Applications run by Gharmax.",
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
    aboutBody: ["Gharmax crée des logiciels réfléchis pour la logistique et la coordination des soins, conçus autour des personnes qui en dépendent."],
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
    aboutBody: ["تطوّر قرماكس برمجيات مدروسة للخدمات اللوجستية والتنسيق الصحي، تتمحور حول الأشخاص الذين يعتمدون عليها."],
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

  useEffect(() => {
    const logo = document.querySelector<HTMLElement>(`.${styles.heroLink}`);
    if (!logo) return;

    let frame = 0;
    let progress = 0;
    let target = 0;

    const updateTarget = () => {
      target = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.82)));
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    const animate = () => {
      progress += (target - progress) * 0.085;
      if (Math.abs(target - progress) < 0.001) progress = target;
      const startWidth = Math.min(window.innerWidth * 0.84, 1080);
      const endWidth = window.innerWidth <= 640 ? 142 : 164;
      logo.style.width = `${startWidth + (endWidth - startWidth) * progress}px`;
      logo.style.top = `${window.innerHeight / 2 + (38 - window.innerHeight / 2) * progress}px`;
      if (progress !== target) {
        frame = window.requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };

    updateTarget();
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget);

    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
      window.cancelAnimationFrame(frame);
    };
  }, []);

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
          <div className={styles.aboutBody}>
            {t.aboutBody.map((paragraph) => (
              <p className={styles.sectionBody} key={paragraph}>{paragraph}</p>
            ))}
          </div>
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
        <div className={styles.contactRow}>
          <div className={styles.contactContent}>
            <p className={styles.eyebrow}>{t.contactEyebrow}</p>
            <h2 className={styles.sectionTitle} id="contact-title">{t.contactTitle}</h2>
            <p className={styles.sectionBody}>{t.contactBody}</p>
            <a className={styles.contactLink} href="mailto:info@gharmax.com?subject=Hello%20Gharmax">{t.contactLink}</a>
          </div>
          <div className={styles.languageSwitch} role="group" aria-label={t.languageLabel}>
            {(["EN", "FR", "AR"] as Language[]).map((item) => (
              <button key={item} type="button" aria-pressed={language === item} onClick={() => setLanguage(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <footer className={styles.footer}>
          <p className={styles.copyright}>© 2026 GHARMAX . All rights reserved.</p>
          <p className={styles.footerSlogan}>Reliable Solutions, Built to Serve</p>
        </footer>
      </section>
    </main>
  );
}
