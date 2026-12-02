"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Language = "EN" | "FR" | "AR";

const copy = {
  EN: {
    about: "About us", programs: "Programs", quote: "Get a Quote", contact: "Contact us", eyebrow: "A house of brands, built around care", title: "Better care,\nbetter connected.", intro: "We build thoughtful software for the people and systems that keep healthcare moving.", explore: "Explore our programs", contactCta: "Start a conversation", promise: "Designed for connected care", aboutTag: "Who we are", aboutTitle: "Technology with people at its center.", aboutText: "Gharmax is a software studio creating focused digital products for healthcare logistics and coordination. Each brand solves a real-world challenge with clarity, care, and a deep understanding of the people it serves.", programTag: "Published programs", programTitle: "Independent products.\nOne shared purpose.", programText: "A growing family of applications designed to make healthcare journeys simpler, safer, and more connected.", featured: "Featured program", carthage: "Care beyond borders.", carthageText: "Cross-border clinic and emergency coordination, made easier for patients and care teams.", learn: "Discover Carthage Care", coming: "In development", future: "Something thoughtful is on its way.", quoteTitle: "Have a challenge in mind?", quoteText: "Tell us what better coordination could look like for your team.", contactTitle: "Let’s make care move forward.", contactText: "Partnerships, questions, or a good idea — we’d love to hear from you.", footer: "Built around care.", home: "Gharmax home", mark: "GHARMAX" },
  FR: {
    about: "À propos", programs: "Programmes", quote: "Demander un devis", contact: "Contact", eyebrow: "Une maison de marques, au service du soin", title: "Mieux soigner,\nmieux connecter.", intro: "Nous créons des logiciels utiles pour les personnes et les systèmes qui font avancer la santé.", explore: "Découvrir nos programmes", contactCta: "Parlons-en", promise: "Pensé pour des soins coordonnés", aboutTag: "Qui sommes-nous", aboutTitle: "La technologie au service des personnes.", aboutText: "Gharmax est un studio logiciel qui crée des produits numériques dédiés à la logistique et à la coordination des soins. Chaque marque répond à un besoin concret, avec clarté et attention pour les personnes concernées.", programTag: "Programmes publiés", programTitle: "Des produits indépendants.\nUne même ambition.", programText: "Une famille d’applications en expansion pour rendre les parcours de santé plus simples, sûrs et connectés.", featured: "Programme phare", carthage: "Le soin sans frontières.", carthageText: "La coordination des cliniques et urgences transfrontalières, simplifiée pour les patients et les équipes de soins.", learn: "Découvrir Carthage Care", coming: "En développement", future: "Une belle idée est en préparation.", quoteTitle: "Un défi à relever ?", quoteText: "Parlons de ce qui pourrait améliorer la coordination de vos équipes.", contactTitle: "Faisons avancer les soins.", contactText: "Partenariats, questions ou idées — nous serions ravis d’échanger.", footer: "La coordination au cœur du soin.", home: "Accueil Gharmax", mark: "GHARMAX" },
  AR: {
    about: "من نحن", programs: "برامجنا", quote: "طلب عرض سعر", contact: "اتصل بنا", eyebrow: "منظومة علامات تجارية تتمحور حول الرعاية", title: "رعاية أفضل،\nوترابط أقوى.", intro: "نطوّر برمجيات مدروسة للأشخاص والأنظمة التي تحرّك قطاع الرعاية الصحية.", explore: "اكتشف برامجنا", contactCta: "ابدأ حواراً", promise: "مصمم لرعاية صحية مترابطة", aboutTag: "من نحن", aboutTitle: "تقنية تضع الإنسان في المقام الأول.", aboutText: "قرماكس استوديو برمجيات يبتكر منتجات رقمية متخصصة في الخدمات اللوجستية والتنسيق الصحي. كل علامة تجارية تعالج تحدياً واقعياً بوضوح واهتمام ووفقاً لاحتياجات مستخدميها.", programTag: "البرامج المنشورة", programTitle: "منتجات مستقلة.\nهدف مشترك.", programText: "عائلة متنامية من التطبيقات المصممة لجعل رحلات الرعاية الصحية أبسط وأكثر أماناً وترابطاً.", featured: "البرنامج الرئيسي", carthage: "رعاية تتجاوز الحدود.", carthageText: "تنسيق العيادات والطوارئ عبر الحدود، بسهولة أكبر للمرضى وفرق الرعاية.", learn: "اكتشف قرطاج كير", coming: "قيد التطوير", future: "نحضّر لكم شيئاً مميزاً.", quoteTitle: "هل لديك تحدٍ؟", quoteText: "أخبرنا كيف يمكن تحسين التنسيق لفريقك.", contactTitle: "لنجعل الرعاية تتقدم.", contactText: "شراكات أو أسئلة أو فكرة جيدة — يسعدنا التواصل معك.", footer: "التنسيق في صميم الرعاية.", home: "الرئيسية", mark: "قرماكس" },
};

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("EN");
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    document.documentElement.dir = language === "AR" ? "rtl" : "ltr";
  }, [language]);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label={t.home}><Image src="/images/gharmax-full-logo.png" alt="" width={810} height={220} sizes="(max-width: 360px) 112px, (max-width: 640px) 136px, 174px" priority className="wordmark-full-logo" /></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">{t.about}</a><a href="#programs">{t.programs}</a><a href="#quote">{t.quote}</a><a href="#contact">{t.contact}</a>
        </nav>
        <div className="header-actions">
          <div className="language-switch" role="group" aria-label="Choose language">
            {(["EN", "FR", "AR"] as Language[]).map((item) => <button key={item} type="button" aria-pressed={language === item} onClick={() => setLanguage(item)}>{item}</button>)}
          </div>
          <a className="header-cta" href="#contact">{t.contactCta}<span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-links"><a className="button button-dark" href="#programs">{t.explore}<span aria-hidden="true">↗</span></a><a className="text-link" href="#contact">{t.contactCta}<span aria-hidden="true">→</span></a></div>
          <p className="hero-promise"><span className="location-dot" />{t.promise}</p>
        </div>
        <div className="hero-art" aria-label="Abstract connected care network illustration" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-center"><span className="art-plus">+</span><span>care<br />in motion</span></div>
          <div className="orbit-node node-one"><span className="node-icon">✳</span><span>People</span></div><div className="orbit-node node-two"><span className="node-icon">↗</span><span>Places</span></div><div className="orbit-node node-three"><span className="node-icon">＋</span><span>Possibility</span></div>
          <span className="art-caption">01 — CONNECTED BY CARE</span>
        </div>
        <div className="hero-index"><span>01</span><span className="index-line" /><span>03</span></div>
      </section>

      <section className="about-section section-wrap" id="about">
        <div className="section-kicker"><span>01 /</span> {t.aboutTag}</div>
        <div className="about-content"><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p></div>
        
      </section>

      <section className="programs-section" id="programs">
        <div className="section-wrap programs-heading"><div><div className="section-kicker"><span>02 /</span> {t.programTag}</div><h2>{t.programTitle}</h2></div><p>{t.programText}</p></div>
        <div className="program-grid">
          <a className="program-card carthage-card" href="https://carthage-care.vercel.app" aria-label="Carthage Care — cross-border clinic and emergency coordination">
            <div className="program-card-top"><span className="program-label">{t.featured}</span><span className="card-arrow" aria-hidden="true">↗</span></div>
            <img className="carthage-logo-image" src="/images/carthage-care-logo.jpg" alt="Carthage Care logo" />
            <div className="program-card-bottom"><div><h3>{t.carthage}</h3><p>{t.carthageText}</p></div><span className="learn-link">{t.learn} <span aria-hidden="true">→</span></span></div>
            <div className="card-ribbon">GHARMAX PROGRAM / 01</div>
          </a>
          <div className="program-card future-card"><div className="program-card-top"><span className="program-label">GHARMAX PROGRAM / 02</span><span className="coming-pill">{t.coming}</span></div><div className="future-symbol">g<span>+</span></div><div className="program-card-bottom"><div><h3>{t.future}</h3><p>GHARMAX / NEXT</p></div><span className="future-plus">+</span></div></div>
          <div className="program-card future-card future-card-third"><div className="program-card-top"><span className="program-label">GHARMAX PROGRAM / 03</span><span className="coming-pill">{t.coming}</span></div><div className="future-symbol future-symbol-three">✳</div><div className="program-card-bottom"><div><h3>{t.future}</h3><p>GHARMAX / NEXT</p></div><span className="future-plus">+</span></div></div>
        </div>
      </section>

      <section className="quote-section section-wrap" id="quote"><div className="quote-number">03</div><div className="quote-copy"><div className="section-kicker">{t.quote}</div><h2>{t.quoteTitle}</h2><p>{t.quoteText}</p></div><a className="round-link" href="mailto:info@gharmax.com?subject=Get%20a%20quote" aria-label="Get a quote by email"><span aria-hidden="true">↗</span></a></section>
      <footer className="site-footer" id="contact"><a className="footer-brand" href="#home">g.</a><div className="footer-main"><p className="footer-title">{t.contactTitle}</p><p className="footer-copy">{t.contactText}</p><a className="footer-email" href="mailto:info@gharmax.com">info@gharmax.com <span aria-hidden="true">↗</span></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} GHARMAX</span><span>{t.footer}</span><a href="#home">GHARMAX / CARE IN MOTION ↑</a></div></footer>
    </main>
  );
}
