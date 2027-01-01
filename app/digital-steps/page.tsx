"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Language = "EN" | "FR" | "AR";

const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61597845338061&rdid=c9aG3l92SZ2kg4VG&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1FJt7J1o5p%2F%3Futm_source%3Dig%26utm_medium%3Dsocial%26utm_content%3Dlink_in_bio";
const INSTAGRAM_URL = "https://www.instagram.com/digita1steps/";
const WHATSAPP_URL = "https://wa.me/218942676049";
const LINKEDIN_URL = FACEBOOK_URL;
const YOUTUBE_URL = FACEBOOK_URL;
const TIKTOK_URL = FACEBOOK_URL;

const BANNER_IMAGE = "/images/digital-steps-banner.jpeg";

interface ServiceItem {
  image: string;
  imageAlt: string;
  title: string;
  detail: string;
}

interface PageCopy {
  backToGharmax: string;
  languageLabel: string;
  bannerAlt: string;
  bannerEyebrow: string;
  bannerCaption: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutEyebrow: string;
  aboutParagraphs: string[];
  whyTitle: string;
  whyBody: string;
  servicesEyebrow: string;
  servicesTitle: string;
  services: ServiceItem[];
  contactHeading: string;
  emailLabel: string;
  instagramLabel: string;
  facebookLabel: string;
  whatsappLabel: string;
  linkedinLabel: string;
  youtubeLabel: string;
  tiktokLabel: string;
  mailSubject: string;
  copyright: string;
  hostedBy: string;
}

const copy: Record<Language, PageCopy> = {
  EN: {
    backToGharmax: "← Back to Gharmax",
    languageLabel: "Choose language",
    bannerAlt: "Digital Steps for Business — Your partner in digital presence and growth",
    bannerEyebrow: "Gharmax Media Unit",
    bannerCaption:
      "Content · Social Media · Local Visibility · Websites · Campaigns",
    heroTitle: "Digital Steps",
    heroSubtitle:
      "Digital Steps provides integrated digital media solutions: content, social media, visibility, websites, and campaigns.",
    aboutEyebrow: "About Digital Steps",
    aboutParagraphs: [
      "Welcome to the official page of Digital Steps | خطوات رقمية!",
      "We support businesses, projects, and institutions in building and strengthening their digital media presence and reaching their target audience professionally, through clear, practical steps focused on sustainable growth and full transparency.",
    ],
    whyTitle: "Why Digital Steps?",
    whyBody:
      "We operate strictly through delegated access, meaning you retain full ownership of your accounts, primary numbers, and recovery credentials at every stage.",
    servicesEyebrow: "What Digital Steps Does",
    servicesTitle: "Our core services.",
    services: [
      {
        image: "/images/service-quick-map.jpeg",
        imageAlt: "Quick Map — Digital Steps",
        title: "Quick Map & WhatsApp Connection",
        detail:
          "Setting up your business pin on Google Maps with a direct WhatsApp contact link.",
      },
      {
        image: "/images/service-local-presence.jpeg",
        imageAlt: "Local Presence — Digital Steps",
        title: "Local Visibility",
        detail:
          "Comprehensive optimization of your digital business profile to help nearby customers find and trust you.",
      },
      {
        image: "/images/service-monthly-care.jpeg",
        imageAlt: "Monthly Care — Digital Steps",
        title: "Monthly Care",
        detail:
          "Content creation and management, ongoing profile updates, photos, and active presence maintenance.",
      },
      {
        image: "/images/service-mini-website.jpeg",
        imageAlt: "Mini-Website — Digital Steps",
        title: "Mini-Website",
        detail:
          "A clean, responsive digital storefront to showcase your services and receive inquiries.",
      },
    ],
    contactHeading: "Contact and Follow us",
    emailLabel: "Send email",
    instagramLabel: "Instagram",
    facebookLabel: "Facebook",
    whatsappLabel: "WhatsApp",
    linkedinLabel: "LinkedIn",
    youtubeLabel: "YouTube",
    tiktokLabel: "TikTok",
    mailSubject: "Digital Steps Inquiry",
    copyright: "© 2027 Digital Steps. All rights reserved.",
    hostedBy: "Hosted & operated by",
  },
  FR: {
    backToGharmax: "← Retour à Gharmax",
    languageLabel: "Choisir la langue",
    bannerAlt: "Digital Steps pour les entreprises — Votre partenaire de présence et de croissance numérique",
    bannerEyebrow: "Pôle Médias Gharmax",
    bannerCaption:
      "Contenu · Réseaux sociaux · Visibilité locale · Sites web · Campagnes",
    heroTitle: "Digital Steps",
    heroSubtitle:
      "Solutions médias numériques intégrées : contenu, réseaux sociaux, visibilité, sites web et campagnes.",
    aboutEyebrow: "À propos de Digital Steps",
    aboutParagraphs: [
      "Bienvenue sur la page officielle de Digital Steps | خطوات رقمية !",
      "Nous accompagnons les entreprises, projets et institutions pour bâtir et renforcer leur présence dans les médias numériques et atteindre leur public cible avec professionnalisme, grâce à des étapes claires axées sur la croissance durable et la transparence totale.",
    ],
    whyTitle: "Pourquoi Digital Steps ?",
    whyBody:
      "Nous travaillons strictement par accès délégué : vous conservez l’entière propriété de vos comptes, numéros principaux et accès de récupération à chaque étape.",
    servicesEyebrow: "Ce que fait Digital Steps",
    servicesTitle: "Nos services essentiels.",
    services: [
      {
        image: "/images/service-quick-map.jpeg",
        imageAlt: "Carte rapide — Digital Steps",
        title: "Carte rapide & lien WhatsApp",
        detail:
          "Création et positionnement de votre fiche sur Google Maps avec un lien de contact WhatsApp direct.",
      },
      {
        image: "/images/service-local-presence.jpeg",
        imageAlt: "Visibilité locale — Digital Steps",
        title: "Visibilité locale",
        detail:
          "Optimisation complète de votre profil numérique pour aider les clients proches à vous trouver et vous faire confiance.",
      },
      {
        image: "/images/service-monthly-care.jpeg",
        imageAlt: "Suivi mensuel — Digital Steps",
        title: "Suivi mensuel",
        detail:
          "Création et gestion de contenu, mises à jour régulières du profil, photos et maintien d’une présence active.",
      },
      {
        image: "/images/service-mini-website.jpeg",
        imageAlt: "Mini-site web — Digital Steps",
        title: "Mini-site web",
        detail:
          "Une vitrine numérique épurée et réactive pour présenter vos services et recevoir les demandes.",
      },
    ],
    contactHeading: "Contact et réseaux sociaux",
    emailLabel: "Envoyer un e-mail",
    instagramLabel: "Instagram",
    facebookLabel: "Facebook",
    whatsappLabel: "WhatsApp",
    linkedinLabel: "LinkedIn",
    youtubeLabel: "YouTube",
    tiktokLabel: "TikTok",
    mailSubject: "Demande Digital Steps",
    copyright: "© 2027 Digital Steps. Tous droits réservés.",
    hostedBy: "Hébergé et géré par",
  },
  AR: {
    backToGharmax: "العودة إلى قرماكس →",
    languageLabel: "اختر اللغة",
    bannerAlt: "خطوات رقمية للأعمال — شريكك في التواجد والنمو الرقمي",
    bannerEyebrow: "وحدة الإعلام · قرماكس",
    bannerCaption:
      "محتوى · تواصل اجتماعي · ظهور محلي · مواقع · حملات",
    heroTitle: "خطوات رقمية",
    heroSubtitle:
      "نقدّم في خطوات رقمية حلولاً رقمية متكاملة: محتوى، تواصل اجتماعي، ظهور محلي، مواقع، وحملات.",
    aboutEyebrow: "عن خطوات رقمية",
    aboutParagraphs: [
      "مرحباً بكم في الصفحة الرسمية لـ خطوات رقمية!",
      "ندعم الشركات والمشاريع والمؤسسات لبناء وتقوية حضورها في الإعلام الرقمي والوصول إلى جمهورها المستهدف باحترافية، عبر خطوات عملية واضحة تركز على النمو المستدام والشفافية الكاملة.",
    ],
    whyTitle: "لماذا خطوات رقمية؟",
    whyBody:
      "نعمل وفق مبدأ الوصول المفوّض؛ حيث يحتفظ العميل بالملكية الكاملة لحساباته وأرقامه وصلاحيات الاسترداد في جميع المراحل.",
    servicesEyebrow: "ماذا تقدّم خطوات رقمية",
    servicesTitle: "خدماتنا الأساسية.",
    services: [
      {
        image: "/images/service-quick-map.jpeg",
        imageAlt: "الخريطة السريعة — خطوات رقمية",
        title: "الخريطة السريعة وربط الواتساب (Quick Map)",
        detail:
          "إعداد وتثبيت موقع نشاطك على خرائط قوقل مع رابط تواصل مباشر.",
      },
      {
        image: "/images/service-local-presence.jpeg",
        imageAlt: "الظهور المحلي — خطوات رقمية",
        title: "الظهور المحلي (Local Visibility)",
        detail:
          "تحسين شامل لملف نشاطك الرقمي لتسهيل وصول الزبائن إليك وبناء الثقة.",
      },
      {
        image: "/images/service-monthly-care.jpeg",
        imageAlt: "المتابعة الشهرية — خطوات رقمية",
        title: "المتابعة الشهرية (Monthly Care)",
        detail:
          "إدارة وصناعة المحتوى، تحديث البيانات والصور، والحفاظ على نشاط حساباتك.",
      },
      {
        image: "/images/service-mini-website.jpeg",
        imageAlt: "الموقع المصغّر — خطوات رقمية",
        title: "الموقع المصغّر (Mini-Website)",
        detail:
          "واجهة رقمية احترافية ومتجاوبة لعرض خدماتك واستقبال الطلبات.",
      },
    ],
    contactHeading: "تواصل وتابعنا",
    emailLabel: "إرسال بريد إلكتروني",
    instagramLabel: "إنستغرام",
    facebookLabel: "فيسبوك",
    whatsappLabel: "واتساب",
    linkedinLabel: "لينكدإن",
    youtubeLabel: "يوتيوب",
    tiktokLabel: "تيك توك",
    mailSubject: "استفسار حول خطوات رقمية",
    copyright: "© 2027 خطوات رقمية. جميع الحقوق محفوظة.",
    hostedBy: "مستضاف ومُدار بواسطة",
  },
};

const socialButtonStyle = {
  width: 52,
  height: 46,
  borderRadius: 12,
  border: "1px solid rgba(148, 163, 184, 0.24)",
  background: "#eef2f6",
  color: "#152238",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  textDecoration: "none",
  flexShrink: 0,
};

export default function DigitalStepsPage() {
  const [language, setLanguage] = useState<Language>("EN");
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    document.documentElement.dir = language === "AR" ? "rtl" : "ltr";
  }, [language]);

  const mailHref = `mailto:info@gharmax.com?subject=${encodeURIComponent(
    t.mailSubject
  )}`;

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at 18% 0%, rgba(56, 189, 248, 0.12), transparent 48%), radial-gradient(ellipse at 86% 18%, rgba(129, 140, 248, 0.11), transparent 46%), linear-gradient(180deg, #0f172a 0%, #172236 52%, #111927 100%)",
        color: "#e6edf5",
        padding: "clamp(1.5rem, 4vw, 3rem) clamp(1.25rem, 4vw, 3.5rem)",
      }}
    >
      <style>{`
        .ds-services-grid {
          margin-top: 24px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }
        .ds-service-card {
          min-width: 0;
          overflow: hidden;
          border-radius: 14px;
          border: 1px solid rgba(148, 163, 184, 0.2);
          background: rgba(23, 36, 56, 0.88);
          box-shadow: 0 12px 32px rgba(2, 6, 23, 0.28);
          display: flex;
          flex-direction: column;
        }
        .ds-service-body {
          padding: 18px;
          overflow-wrap: anywhere;
        }
        @media (max-width: 900px) {
          .ds-services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }
        }
        @media (max-width: 640px) {
          .ds-services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
          .ds-service-body {
            padding: 12px;
          }
        }
      `}</style>

      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        {/* Clean header: logo + back link + language switcher only */}
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            paddingBottom: 24,
            borderBottom: "1px solid rgba(148, 163, 184, 0.18)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "#eef2f6",
                border: "1px solid rgba(148, 163, 184, 0.35)",
                display: "grid",
                placeItems: "center",
                padding: 6,
                boxShadow: "0 10px 28px rgba(2, 6, 23, 0.3)",
                flexShrink: 0,
              }}
            >
              <img
                src="/images/digital-steps-logo.svg"
                alt={t.heroTitle}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>

            <div>
              <Link
                href="/#products"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  color: "#67d4e8",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  textDecoration: "none",
                }}
              >
                {t.backToGharmax}
              </Link>
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "#f1f5f9",
                }}
              >
                {t.heroTitle}
              </div>
            </div>
          </div>

          <div
            role="group"
            aria-label={t.languageLabel}
            style={{ display: "flex", alignItems: "center", gap: 6 }}
          >
            {(["EN", "FR", "AR"] as const).map((lang) => {
              const active = language === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLanguage(lang)}
                  style={{
                    minWidth: 42,
                    minHeight: 36,
                    padding: "0 10px",
                    borderRadius: 8,
                    border: active
                      ? "1px solid #67d4e8"
                      : "1px solid rgba(148, 163, 184, 0.25)",
                    background: active
                      ? "rgba(103, 212, 232, 0.16)"
                      : "rgba(30, 41, 59, 0.45)",
                    color: active ? "#f8fafc" : "#9fb0c5",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  {lang}
                </button>
              );
            })}
          </div>
        </header>

        {/* Cover / Banner */}
        <figure
          style={{
            margin: "24px 0 0",
            position: "relative",
            overflow: "hidden",
            borderRadius: 16,
            border: "1px solid rgba(148, 163, 184, 0.24)",
            background: "#162136",
            boxShadow: "0 20px 56px rgba(2, 6, 23, 0.36)",
          }}
        >
          <img
            src={BANNER_IMAGE}
            alt={t.bannerAlt}
            style={{
              display: "block",
              width: "100%",
              height: "clamp(220px, 36vw, 420px)",
              objectFit: "cover",
            }}
          />
          <figcaption
            style={{
              padding: "14px 20px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              background: "rgba(20, 31, 49, 0.94)",
              borderTop: "1px solid rgba(148, 163, 184, 0.16)",
              fontSize: 13,
              color: "#cbd5e1",
            }}
          >
            <span
              style={{
                color: "#67d4e8",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              {t.bannerEyebrow}
            </span>
            <span>{t.bannerCaption}</span>
          </figcaption>
        </figure>

        {/* 1. About Digital Steps */}
        <section
          aria-labelledby="about-digital-steps"
          style={{
            marginTop: 28,
            borderRadius: 16,
            padding: "clamp(1.75rem, 4vw, 3rem)",
            border: "1px solid rgba(148, 163, 184, 0.2)",
            background: "rgba(23, 36, 56, 0.84)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 18px 48px rgba(2, 6, 23, 0.28)",
          }}
        >
          <p
            style={{
              margin: "0 0 10px",
              color: "#67d4e8",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            {t.aboutEyebrow}
          </p>

          <h1
            id="about-digital-steps"
            style={{
              margin: 0,
              fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#f8fafc",
            }}
          >
            {t.heroTitle}
          </h1>

          <p
            style={{
              margin: "14px 0 0",
              maxWidth: "65ch",
              color: "#d4dee9",
              fontSize: "1.12rem",
              fontWeight: 500,
              lineHeight: 1.6,
            }}
          >
            {t.heroSubtitle}
          </p>

          <div
            style={{
              marginTop: 22,
              paddingTop: 22,
              borderTop: "1px solid rgba(148, 163, 184, 0.16)",
              display: "grid",
              gap: 12,
              maxWidth: "68ch",
              color: "#b7c5d4",
              fontSize: "1.02rem",
              lineHeight: 1.7,
            }}
          >
            {t.aboutParagraphs.map((paragraph, index) => (
              <p key={index} style={{ margin: 0 }}>
                {paragraph}
              </p>
            ))}
          </div>

          <div
            style={{
              marginTop: 24,
              borderRadius: 12,
              padding: "18px 20px",
              border: "1px solid rgba(103, 212, 232, 0.28)",
              background: "rgba(30, 58, 84, 0.45)",
            }}
          >
            <h2
              style={{
                margin: "0 0 6px",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#7dd8e8",
              }}
            >
              {t.whyTitle}
            </h2>
            <p
              style={{
                margin: 0,
                color: "#dbe5ef",
                fontSize: "0.96rem",
                lineHeight: 1.6,
              }}
            >
              {t.whyBody}
            </p>
          </div>
        </section>

        {/* 2. What Digital Steps Does */}
        <section
          aria-labelledby="services-title"
          style={{
            marginTop: 28,
            borderRadius: 16,
            padding: "clamp(1.75rem, 4vw, 3rem)",
            border: "1px solid rgba(148, 163, 184, 0.2)",
            background: "rgba(21, 33, 52, 0.82)",
          }}
        >
          <p
            style={{
              margin: "0 0 10px",
              color: "#67d4e8",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            {t.servicesEyebrow}
          </p>

          <h2
            id="services-title"
            style={{
              margin: 0,
              fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
              fontWeight: 600,
              letterSpacing: "-0.025em",
              color: "#f8fafc",
            }}
          >
            {t.servicesTitle}
          </h2>

          <div className="ds-services-grid">
            {t.services.map((service) => (
              <article key={service.title} className="ds-service-card">
                <div
                  style={{
                    aspectRatio: "1 / 1",
                    background: "#131e30",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div className="ds-service-body">
                  <h3
                    style={{
                      margin: "0 0 8px",
                      fontSize: "clamp(0.95rem, 1.2vw, 1.08rem)",
                      fontWeight: 600,
                      color: "#f1f5f9",
                      lineHeight: 1.35,
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      color: "#a8b8ca",
                      fontSize: "clamp(0.82rem, 1vw, 0.94rem)",
                      lineHeight: 1.55,
                    }}
                  >
                    {service.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Centered Contact and Follow us bar */}
        <section
          aria-labelledby="contact-title"
          style={{
            marginTop: 28,
            borderRadius: 16,
            padding: "clamp(1.75rem, 4vw, 2.75rem)",
            border: "1px solid rgba(148, 163, 184, 0.2)",
            background: "rgba(23, 36, 56, 0.84)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <h2
            id="contact-title"
            style={{
              margin: 0,
              fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
              fontWeight: 700,
              color: "#f8fafc",
            }}
          >
            {t.contactHeading}
          </h2>

          <div
            style={{
              marginTop: 20,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            <a
              href={mailHref}
              aria-label={t.emailLabel}
              title={t.emailLabel}
              style={{
                width: 64,
                height: 46,
                borderRadius: 12,
                border: "1px solid rgba(103, 212, 232, 0.55)",
                background: "linear-gradient(135deg, #1d5b7a 0%, #2b599e 100%)",
                color: "#f8fafc",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                flexShrink: 0,
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={t.facebookLabel}
              title={t.facebookLabel}
              style={socialButtonStyle}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7v3.2h2.7V22h3.8Z" />
              </svg>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={t.instagramLabel}
              title={t.instagramLabel}
              style={socialButtonStyle}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect width="18" height="18" x="3" y="3" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={t.whatsappLabel}
              title={t.whatsappLabel}
              style={socialButtonStyle}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.82 14.01c-.25.7-1.43 1.34-1.99 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.08.12.08.7-.17 1.4Z" />
              </svg>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={t.linkedinLabel}
              title={t.linkedinLabel}
              style={socialButtonStyle}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.9 8.5H3.6V20h3.3V8.5ZM5.2 4a1.9 1.9 0 1 0 0 3.8A1.9 1.9 0 0 0 5.2 4ZM20.4 13.1c0-3.2-1.7-4.9-4.1-4.9-1.9 0-2.7 1-3.2 1.8V8.5H9.8c0 .9 0 11.5 0 11.5h3.3v-6.4c0-.3 0-.7.1-.9.3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.7V20h3.3v-6.9Z" />
              </svg>
            </a>

            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={t.youtubeLabel}
              title={t.youtubeLabel}
              style={socialButtonStyle}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 2 12a30 30 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 22 12a30 30 0 0 0-.4-4.8ZM10 15.1V8.9l5.4 3.1-5.4 3.1Z" />
              </svg>
            </a>

            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={t.tiktokLabel}
              title={t.tiktokLabel}
              style={socialButtonStyle}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.6 6.8a4.8 4.8 0 0 1-3.1-1.1 4.8 4.8 0 0 1-1.5-3.2h-3.1v13.2a2.9 2.9 0 1 1-2-2.8V9.5a6 6 0 1 0 5.1 5.9V9.6a7.8 7.8 0 0 0 4.6 1.5V8a4.8 4.8 0 0 1-1.9-1.2Z" />
              </svg>
            </a>
          </div>
        </section>

        {/* 4. Footer */}
        <footer
          style={{
            marginTop: 32,
            paddingTop: 24,
            borderTop: "1px solid rgba(148, 163, 184, 0.18)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            textAlign: "center",
            color: "#9fb0c5",
            fontSize: 14,
            lineHeight: 1.6,
          }}
        >
          <p style={{ margin: 0 }}>{t.copyright}</p>
          <p style={{ margin: 0 }}>
            {t.hostedBy}{" "}
            <Link
              href="/"
              style={{
                color: "#67d4e8",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Gharmax.com
            </Link>
          </p>
        </footer>
      </div>
    </main>
  );
}