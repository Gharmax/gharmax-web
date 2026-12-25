"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Language = "EN" | "FR" | "AR";

const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61597845338061&rdid=c9aG3l92SZ2kg4VG&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1FJt7J1o5p%2F%3Futm_source%3Dig%26utm_medium%3Dsocial%26utm_content%3Dlink_in_bio";
const INSTAGRAM_URL = "https://www.instagram.com/digita1steps/";

interface Pillar {
  code: string;
  title: string;
  detail: string;
}

interface PageCopy {
  backToGharmax: string;
  badge: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  instagramLabel: string;
  facebookLabel: string;
  briefLabel: string;
  stepPrefix: string;
  languageLabel: string;
  mailSubject: string;
  pillars: Pillar[];
}

const copy: Record<Language, PageCopy> = {
  EN: {
    backToGharmax: "← Back to Gharmax",
    badge: "Digital Media Unit · Active Build",
    eyebrow: "Gharmax / Digital Steps",
    title: "Digital Steps",
    subtitle:
      "Futuristic digital media systems, social channel orchestration, and high-clarity storytelling engineered under Gharmax.",
    instagramLabel: "Instagram · @digita1steps",
    facebookLabel: "Facebook Page",
    briefLabel: "Launch Brief",
    stepPrefix: "STEP",
    languageLabel: "Choose language",
    mailSubject: "Digital Steps Inquiry",
    pillars: [
      {
        code: "01",
        title: "Social Architecture",
        detail:
          "Cross-platform identity systems, profile alignment, and narrative cadence across Instagram, Facebook, and owned web surfaces.",
      },
      {
        code: "02",
        title: "Media Production",
        detail:
          "Short-form vertical cuts, motion-ready visual kits, and aspect-safe assets engineered for feeds, reels, and link previews.",
      },
      {
        code: "03",
        title: "Signal & Distribution",
        detail:
          "Coordinated launch sequencing, audience feedback loops, and structured publishing pipelines built to scale.",
      },
    ],
  },
  FR: {
    backToGharmax: "← Retour à Gharmax",
    badge: "Pôle Médias Numériques · En cours",
    eyebrow: "Gharmax / Digital Steps",
    title: "Digital Steps",
    subtitle:
      "Systèmes médias numériques futuristes, orchestration des canaux sociaux et narration haute clarté conçus chez Gharmax.",
    instagramLabel: "Instagram · @digita1steps",
    facebookLabel: "Page Facebook",
    briefLabel: "Brief de lancement",
    stepPrefix: "ÉTAPE",
    languageLabel: "Choisir la langue",
    mailSubject: "Demande Digital Steps",
    pillars: [
      {
        code: "01",
        title: "Architecture sociale",
        detail:
          "Systèmes d’identité multiplateformes, alignement des profils et rythme éditorial sur Instagram, Facebook et le web.",
      },
      {
        code: "02",
        title: "Production média",
        detail:
          "Formats courts verticaux, kits visuels prêts pour le mouvement et visuels calibrés pour les flux, reels et aperçus.",
      },
      {
        code: "03",
        title: "Diffusion et signal",
        detail:
          "Séquençage de lancement coordonné, boucles de retour d’audience et pipelines de publication évolutifs.",
      },
    ],
  },
  AR: {
    backToGharmax: "العودة إلى قرماكس →",
    badge: "وحدة الإعلام الرقمي · قيد البناء",
    eyebrow: "قرماكس / Digital Steps",
    title: "Digital Steps",
    subtitle:
      "أنظمة إعلام رقمي مستقبلية، وتنسيق القنوات الاجتماعية، وسرد بصري عالي الوضوح تحت مظلة قرماكس.",
    instagramLabel: "إنستغرام · @digita1steps",
    facebookLabel: "صفحة فيسبوك",
    briefLabel: "ملف الإطلاق",
    stepPrefix: "الخطوة",
    languageLabel: "اختر اللغة",
    mailSubject: "استفسار حول Digital Steps",
    pillars: [
      {
        code: "01",
        title: "البنية الاجتماعية",
        detail:
          "أنظمة هوية عابرة للمنصات، وتوحيد الملفات التعريفية، وإيقاع محتوى متناسق عبر إنستغرام وفيسبوك والموقع.",
      },
      {
        code: "02",
        title: "الإنتاج الإعلامي",
        detail:
          "مقاطع رأسية قصيرة، وحزم بصرية جاهزة للحركة، وأصول متوافقة مع الأبعاد للخلاصات والريلز ومعاينات الروابط.",
      },
      {
        code: "03",
        title: "النشر والانتشار",
        detail:
          "جدولة إطلاق منسقة، وحلقات تغذية راجعة للجمهور، ومسارات نشر منظمة قابلة للتوسع.",
      },
    ],
  },
};

export default function DigitalStepsPage() {
  const [language, setLanguage] = useState<Language>("EN");
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    document.documentElement.dir = language === "AR" ? "rtl" : "ltr";
  }, [language]);

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 85% 10%, rgba(18, 168, 196, 0.16), transparent 42%), linear-gradient(180deg, #07131f 0%, #0b1d2e 55%, #07131f 100%)",
        color: "#eef6fa",
        padding: "clamp(2rem, 5vw, 4.5rem) clamp(1.25rem, 4vw, 3.5rem)",
      }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <Link
            href="/#products"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "#5ce1e6",
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.04em",
              textDecoration: "none",
            }}
          >
            {t.backToGharmax}
          </Link>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                padding: "6px 12px",
                border: "1px solid rgba(92, 225, 230, 0.35)",
                borderRadius: 999,
                background: "rgba(18, 109, 139, 0.2)",
                color: "#9beff2",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {t.badge}
            </span>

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
                      border: active
                        ? "1px solid #5ce1e6"
                        : "1px solid rgba(133, 206, 224, 0.25)",
                      background: active
                        ? "rgba(92, 225, 230, 0.16)"
                        : "transparent",
                      color: active ? "#eef6fa" : "#9bc0d3",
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
          </div>
        </div>

        <section
          style={{
            marginTop: 28,
            padding: "clamp(1.75rem, 4vw, 3.25rem)",
            border: "1px solid rgba(133, 206, 224, 0.22)",
            background: "rgba(9, 24, 38, 0.78)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 24px 80px rgba(0, 0, 0, 0.35)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 32,
              alignItems: "center",
            }}
          >
            <div>
              <p
                style={{
                  margin: "0 0 12px",
                  color: "#5ce1e6",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                {t.eyebrow}
              </p>

              <h1
                style={{
                  margin: 0,
                  fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
                  fontWeight: 600,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.05,
                }}
              >
                {t.title}
              </h1>

              <p
                style={{
                  margin: "18px 0 0",
                  maxWidth: "56ch",
                  color: "#b7cedb",
                  fontSize: "1.08rem",
                  lineHeight: 1.7,
                }}
              >
                {t.subtitle}
              </p>

              <div
                style={{
                  marginTop: 28,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 46,
                    padding: "0.7rem 1.35rem",
                    border: "1px solid #5ce1e6",
                    background: "rgba(92, 225, 230, 0.12)",
                    color: "#eef6fa",
                    fontSize: 14,
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  {t.instagramLabel}
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 46,
                    padding: "0.7rem 1.35rem",
                    border: "1px solid rgba(133, 206, 224, 0.35)",
                    color: "#cbe2ee",
                    fontSize: 14,
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  {t.facebookLabel}
                </a>

                <a
                  href={`mailto:info@gharmax.com?subject=${encodeURIComponent(
                    t.mailSubject
                  )}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 46,
                    padding: "0.7rem 1.35rem",
                    border: "1px solid rgba(133, 206, 224, 0.22)",
                    color: "#9bc0d3",
                    fontSize: 14,
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  {t.briefLabel}
                </a>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                placeItems: "center",
                padding: 28,
                border: "1px solid rgba(92, 225, 230, 0.25)",
                background: "#f6f7f6",
              }}
            >
              <img
                src="/images/digital-steps-logo.svg"
                alt="Digital Steps"
                style={{
                  width: "min(100%, 240px)",
                  height: "auto",
                  display: "block",
                }}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: 36,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {t.pillars.map((pillar) => (
              <article
                key={pillar.code}
                style={{
                  padding: 22,
                  border: "1px solid rgba(133, 206, 224, 0.18)",
                  background: "rgba(6, 17, 28, 0.72)",
                }}
              >
                <div
                  style={{
                    color: "#5ce1e6",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                  }}
                >
                  {t.stepPrefix} {pillar.code}
                </div>
                <h2
                  style={{
                    margin: "10px 0 8px",
                    fontSize: "1.15rem",
                    fontWeight: 600,
                  }}
                >
                  {pillar.title}
                </h2>
                <p
                  style={{
                    margin: 0,
                    color: "#9cb7c7",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                  }}
                >
                  {pillar.detail}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}