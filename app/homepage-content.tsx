"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./homepage.module.css";

type Language = "EN" | "FR" | "AR";

interface PageCopy {
  aboutEyebrow: string;
  aboutTitle: string;
  aboutBody: string[];
  productsEyebrow: string;
  productsTitle: string;
  featured: string;
  inDevelopment: string;
  carthageTitle: string;
  carthageBody: string;
  rsdTitle: string;
  rsdBody: string;
  digitalStepsTitle: string;
  digitalStepsBody: string;
  theStoreTitle: string;
  theStoreBody: string;
  nextProduct: string;
  nextProductBody: string;
  contactLink: string;
  slogan: string;
  rightsReserved: string;
  continueToAbout: string;
  homeHeading: string;
  languageLabel: string;
}

const copy: Record<Language, PageCopy> = {
  EN: {
    aboutEyebrow: "About Gharmax",
    aboutTitle: "Reliable Solutions, Built to Serve.",
    aboutBody: [
      "At Gharmax, we build software that works as hard as the people who use it. As a technology company dedicated to developing custom applications and scalable software solutions, we bridge the gap between complex engineering and intuitive design. Whether we are architecting backend systems for growing enterprises or crafting seamless digital experiences for individual consumers, our goal remains the same: turning bold ideas into reliable, high-performing products.",
      "We operate across both the B2B and B2C landscapes because we believe great software should solve real problems at every level. For businesses, we deliver tailored platforms that streamline operations, automate workflows, and unlock new growth opportunities. For consumers, we create engaging, user-centric applications that simplify daily life and stand out in a crowded market. By working across both worlds, our team brings consumer-grade usability to enterprise tools and enterprise-grade reliability to everyday apps.",
      "What sets Gharmax apart is our commitment to building reliable solutions that are built to last for the long term. We don’t just write code; we partner with our clients and listen to our users to ensure every solution is adaptable, secure, and ready to scale as technology evolves. Driven by curiosity and grounded in practical execution, Gharmax stands by a simple promise: Reliable Solutions, Built to Serve.",
    ],
    productsEyebrow: "Products & services",
    productsTitle: "Applications run by Gharmax.",
    featured: "Available",
    inDevelopment: "In development",
    carthageTitle: "Wiqa",
    carthageBody: "Cross-border clinic and emergency coordination for patients and care teams.",
    rsdTitle: "RSD",
    rsdBody: "Rashid for Social Development — community programs, outreach, and public initiatives.",
    digitalStepsTitle: "Digital Steps",
    digitalStepsBody: "Structured digital transformation, guided workflows, and connected operational milestones.",
    theStoreTitle: "TheStore",
    theStoreBody: "Local business directory and map discovery for verified services, ratings, and directions.",
    nextProduct: "Coming soon",
    nextProductBody: "More connected-care tools are on the way.",
    contactLink: "Get in touch",
    slogan: "Care, connected.",
    rightsReserved: "All rights reserved.",
    continueToAbout: "Continue to About Gharmax",
    homeHeading: "GHARMAX — Reliable Solutions, Built to Serve.",
    languageLabel: "Choose language",
  },
  FR: {
    aboutEyebrow: "À propos de Gharmax",
    aboutTitle: "Des solutions fiables, conçues pour servir.",
    aboutBody: [
      "Chez Gharmax, nous créons des logiciels qui travaillent aussi dur que celles et ceux qui les utilisent. En tant qu’entreprise technologique dédiée au développement d’applications sur mesure et de solutions logicielles évolutives, nous faisons le lien entre une ingénierie complexe et un design intuitif. Qu’il s’agisse de concevoir l’architecture back-end d’entreprises en croissance ou d’imaginer des expériences numériques fluides pour le grand public, notre objectif reste le même : transformer des idées ambitieuses en produits fiables et performants.",
      "Nous intervenons aussi bien sur le marché B2B que B2C parce que nous sommes convaincus qu’un grand logiciel doit résoudre de vrais problèmes à chaque niveau. Pour les entreprises, nous livrons des plateformes sur mesure qui fluidifient les opérations, automatisent les flux de travail et ouvrent de nouvelles perspectives de croissance. Pour les particuliers, nous concevons des applications engageantes et centrées sur l’humain qui simplifient le quotidien et se démarquent sur un marché concurrentiel. En évoluant dans ces deux univers, notre équipe apporte la simplicité d’usage grand public aux outils professionnels et la fiabilité professionnelle aux applications du quotidien.",
      "Ce qui distingue Gharmax, c’est notre engagement à bâtir des solutions fiables et durables. Nous ne nous contentons pas d’écrire du code : nous collaborons étroitement avec nos clients et écoutons nos utilisateurs afin de garantir que chaque solution reste adaptable, sécurisée et prête à évoluer avec la technologie. Animée par la curiosité et ancrée dans l’exécution concrète, Gharmax tient une promesse simple : des solutions fiables, conçues pour servir.",
    ],
    productsEyebrow: "Produits et services",
    productsTitle: "Applications gérées par Gharmax.",
    featured: "Disponible",
    inDevelopment: "En développement",
    carthageTitle: "Wiqa",
    carthageBody: "Coordination transfrontalière des cliniques et des urgences pour les patients et les équipes de soins.",
    rsdTitle: "RSD",
    rsdBody: "Rashid for Social Development — programmes communautaires, sensibilisation et initiatives publiques.",
    digitalStepsTitle: "Digital Steps",
    digitalStepsBody: "Transformation numérique structurée, parcours guidés et étapes opérationnelles connectées.",
    theStoreTitle: "TheStore",
    theStoreBody: "Annuaire local d’entreprises et découverte sur carte avec services vérifiés, avis et itinéraires.",
    nextProduct: "Bientôt disponible",
    nextProductBody: "D’autres outils de soins connectés arrivent prochainement.",
    contactLink: "Nous contacter",
    slogan: "Le soin, mieux connecté.",
    rightsReserved: "Tous droits réservés.",
    continueToAbout: "Continuer vers À propos de Gharmax",
    homeHeading: "GHARMAX — Des solutions fiables, conçues pour servir.",
    languageLabel: "Choisir la langue",
  },
  AR: {
    aboutEyebrow: "عن قرماكس",
    aboutTitle: "حلول موثوقة، بُنيت لخدمتك.",
    aboutBody: [
      "في قرماكس، نبني برمجيات تعمل بجدّية توازي جهد الأشخاص الذين يعتمدون عليها. وبصفتنا شركة تقنية متخصصة في تطوير التطبيقات المخصصة والحلول البرمجية القابلة للتوسع، نربط بين الهندسة المتقدمة والتصميم السلس والبديهي. وسواء كنا نصمّم الأنظمة الخلفية للشركات النامية أو نبتكر تجارب رقمية متكاملة للأفراد، يظل هدفنا واحداً: تحويل الأفكار الطموحة إلى منتجات موثوقة وعالية الأداء.",
      "نعمل في قطاعي الأعمال (B2B) والأفراد (B2C) لأننا نؤمن بأن البرمجيات المتميزة ينبغي أن تحل مشكلات حقيقية على كل المستويات. فبالنسبة للشركات، نقدّم منصات مصممة خصيصاً لتبسيط العمليات وأتمتة المهام وفتح آفاق جديدة للنمو. وبالنسبة للأفراد، نطوّر تطبيقات تفاعلية تركز على المستخدم لتسهيل الحياة اليومية والتميّز في سوق مزدحم. ومن خلال الجمع بين المجالين، يقدّم فريقنا سهولة الاستخدام التي يتوقعها الأفراد في أدوات الشركات، والموثوقية المؤسسية في التطبيقات اليومية.",
      "ما يميّز قرماكس هو التزامنا ببناء حلول موثوقة تدوم على المدى الطويل. فنحن لا نكتب الأكواد البرمجية فحسب؛ بل نشرك عملاءنا ونصغي إلى مستخدمينا لضمان أن يظل كل حل قابلاً للتكيف وآمناً وجاهزاً للتوسع مع تطور التقنية. وبشغف الاستكشاف وتنفيذ عملي راسخ، تلتزم قرماكس بوعد واضح: حلول موثوقة، بُنيت لخدمتك.",
    ],
    productsEyebrow: "المنتجات والخدمات",
    productsTitle: "تطبيقات تديرها قرماكس.",
    featured: "متاح",
    inDevelopment: "قيد التطوير",
    carthageTitle: "Wiqa",
    carthageBody: "تنسيق العيادات والطوارئ عبر الحدود للمرضى وفرق الرعاية.",
    rsdTitle: "RSD",
    rsdBody: "مؤسسة راشد للتنمية الاجتماعية — برامج مجتمعية ومبادرات عامة.",
    digitalStepsTitle: "Digital Steps",
    digitalStepsBody: "تحول رقمي منظم ومسارات عمل متدرجة تربط المراحل التشغيلية بوضوح.",
    theStoreTitle: "TheStore",
    theStoreBody: "دليل محلي للأعمال واكتشاف الخرائط للخدمات الموثقة والتقييمات والاتجاهات.",
    nextProduct: "قريباً",
    nextProductBody: "المزيد من أدوات الرعاية المترابطة في الطريق.",
    contactLink: "تواصل معنا",
    slogan: "رعاية مترابطة.",
    rightsReserved: "جميع الحقوق محفوظة.",
    continueToAbout: "الانتقال إلى نبذة عن قرماكس",
    homeHeading: "قرماكس — حلول موثوقة، بُنيت لخدمتك.",
    languageLabel: "اختر اللغة",
  },
};

export default function HomepageContent() {
  const [language, setLanguage] = useState<Language>("EN");
  const [scrollProgress, setScrollProgress] = useState(0);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    document.documentElement.dir = language === "AR" ? "rtl" : "ltr";
  }, [language]);

  useEffect(() => {
    let frameId = 0;

    const updateScrollProgress = () => {
      frameId = 0;
      const transitionDistance = Math.max(window.innerHeight * 0.65, 320);
      const nextProgress = Math.min(Math.max(window.scrollY / transitionDistance, 0), 1);
      setScrollProgress(nextProgress);
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateScrollProgress);
      }
    };

    updateScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  const logoStyle = {
    "--logo-top": `calc(50% * ${1 - scrollProgress} + 38px * ${scrollProgress})`,
    "--logo-width": `calc(min(84vw, 1080px) * ${1 - scrollProgress} + min(220px, 42vw) * ${scrollProgress})`,
  } as CSSProperties;

  return (
    <div className={styles.site}>
      <h1 className={styles.visuallyHidden}>{t.homeHeading}</h1>

      <section className={styles.hero} aria-label="GHARMAX">
        <a
          href="#about"
          className={styles.heroLink}
          style={logoStyle}
          aria-label={t.continueToAbout}
        >
          <img
            src="/images/gharmax-full-logo.svg"
            alt="GHARMAX"
            className={styles.heroLogo}
          />
        </a>
      </section>

      <section id="about" className={styles.aboutSection} aria-labelledby="about-title">
        <div className={styles.sectionContent}>
          <p className={styles.eyebrow}>{t.aboutEyebrow}</p>
          <h2 id="about-title" className={styles.sectionTitle}>
            {t.aboutTitle}
          </h2>
          <div className={styles.aboutBody}>
            {t.aboutBody.map((paragraph, index) => (
              <p key={index} className={styles.sectionBody}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section
        id="products"
        className={styles.productsSection}
        aria-labelledby="products-title"
      >
        <div className={styles.productsHeading}>
          <p className={styles.eyebrow}>{t.productsEyebrow}</p>
          <h2 id="products-title" className={styles.sectionTitle}>
            {t.productsTitle}
          </h2>
        </div>

        <div className={styles.productGrid}>
          <a
            href="https://carthage-care.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className={`${styles.productCard} ${styles.featuredCard}`}
          >
            <span className={styles.cardStatus}>{t.featured}</span>
            <img
              src="/images/Wiqa-logo.svg"
              alt={t.carthageTitle}
              className={styles.carthageLogo}
            />
            <div className={styles.cardCopy}>
              <h3>{t.carthageTitle}</h3>
              <p>{t.carthageBody}</p>
            </div>
          </a>

          <a
            href="https://www.rsd.org.ly/"
            target="_blank"
            rel="noreferrer"
            className={`${styles.productCard} ${styles.featuredCard}`}
          >
            <span className={styles.cardStatus}>{t.featured}</span>
            <img
              src="/images/rsd-logo.svg"
              alt={t.rsdTitle}
              className={styles.carthageLogo}
            />
            <div className={styles.cardCopy}>
              <h3>{t.rsdTitle}</h3>
              <p>{t.rsdBody}</p>
            </div>
          </a>

          <Link
            href="/digital-steps"
            className={`${styles.productCard} ${styles.featuredCard}`}
          >
            <span className={styles.cardStatus}>{t.inDevelopment}</span>
            <img
              src="/images/digital-steps-logo.svg"
              alt={t.digitalStepsTitle}
              className={styles.carthageLogo}
            />
            <div className={styles.cardCopy}>
              <h3>{t.digitalStepsTitle}</h3>
              <p>{t.digitalStepsBody}</p>
            </div>
          </Link>

          <a
            href="https://thestore-silk.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className={`${styles.productCard} ${styles.featuredCard}`}
          >
            <span className={styles.cardStatus}>{t.featured}</span>
            <img
              src="/images/the-store-logo.svg"
              alt={t.theStoreTitle}
              className={styles.carthageLogo}
            />
            <div className={styles.cardCopy}>
              <h3>{t.theStoreTitle}</h3>
              <p>{t.theStoreBody}</p>
            </div>
          </a>

          <div className={styles.productCard}>
            <span className={styles.cardStatus}>{t.inDevelopment}</span>
            <div className={styles.futureCopy}>
              <h3>{t.nextProduct}</h3>
              <p>{t.nextProductBody}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className={styles.contactSection} aria-label={t.contactLink}>
        <div className={styles.contactRow}>
          <div className={styles.contactContent}>
            <a href="mailto:info@gharmax.com" className={styles.contactLink}>
              {t.contactLink}
            </a>
          </div>

          <div
            className={styles.languageSwitch}
            role="group"
            aria-label={t.languageLabel}
          >
            {(["EN", "FR", "AR"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={language === lang}
                onClick={() => setLanguage(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <footer className={styles.footer}>
          <p className={styles.copyright}>
            © 2026 GHARMAX. {t.rightsReserved}
          </p>
          <p className={styles.footerSlogan}>{t.aboutTitle}</p>
        </footer>
      </section>
    </div>
  );
}