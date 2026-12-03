import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import HeroFacts from "@/components/hero-facts";
import HeroTechVisual from "@/components/hero-tech-visual";
import ProgramCard from "@/components/program-card";
import Section from "@/components/section";
import SocialScholarshipSection from "@/components/social-scholarship-section";
import StudentAchievementsGrid from "@/components/student-achievements-grid";
import TeachingPhilosophySection from "@/components/teaching-philosophy-section";
import {
  credibility,
  faq,
  finalCta,
  hero,
  heroFacts,
  internationalApplicationFormUrl,
  learningExperience,
  programs,
  programsFreeLessonNote,
  programsSectionTitle,
  sectionIds,
  studentAchievements,
} from "@/data/ai-olympiad-lab-en";
import { coachedStudentAchievements, labRoutes, siteOrigin } from "@/data/ai-olympiad-lab-shared";
import { labMetadataEn } from "@/lib/lab-metadata";

const applyHref = internationalApplicationFormUrl;
const enMeta = labMetadataEn();
const pageUrl = `${siteOrigin}${labRoutes.en}`;

const pageDescription =
  "Learn machine learning, deep learning and competitive AI through rigorous live online classes for high school students worldwide. Small groups, mathematical foundations and personalized mentorship.";

export const metadata: Metadata = {
  title: "AI Olympiad Lab International — Machine Learning & AI Courses for High School Students",
  description: pageDescription,
  keywords: [
    "AI courses for high school students",
    "machine learning for teenagers",
    "AI Olympiad preparation",
    "international AI Olympiad training",
    "deep learning for high school students",
    "online machine learning classes",
    "pre-university artificial intelligence",
    "competitive AI training"
  ],
  alternates: enMeta.alternates,
  openGraph: {
    title: "AI Olympiad Lab International",
    description:
      "Learn machine learning, deep learning and competitive AI through rigorous live online classes for high school students worldwide.",
    url: pageUrl,
    locale: "en_US",
    alternateLocale: enMeta.openGraph?.alternateLocale,
    type: "website"
  }
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      name: "AI Olympiad Lab International",
      url: pageUrl,
      description: pageDescription,
      inLanguage: "en"
    },
  ...programs.map((program) => ({
      "@type": "Course",
      name: program.title,
      description: program.description,
      provider: { "@type": "Organization", name: "AI Olympiad Lab International" },
      educationalLevel: "High school",
      timeRequired: `P${program.durationWeeks}W`,
      offers: {
        "@type": "Offer",
        price: program.tuitionEur,
        priceCurrency: "EUR"
      }
    }))
  ]
};

function ApplyButton({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href={applyHref}
      target="_blank"
      rel="noreferrer noopener"
      className={`inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-black transition hover:opacity-90 ${className}`}
    >
      {children}
    </a>
  );
}

export default function InternationalAiOlympiadLabPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section
        id="top"
        className="relative scroll-mt-32 overflow-hidden rounded-2xl border border-white/10 bg-card px-6 py-12 text-center md:px-10"
      >
        <HeroTechVisual />
        <div className="relative z-[1] mx-auto max-w-3xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">AI Olympiad Lab International</p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">{hero.title}</h1>
          <p className="text-lg text-foreground/90">{hero.subtitle}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <ApplyButton>Join the international waitlist</ApplyButton>
            <a
              href={`#${sectionIds.programs}`}
              className="inline-block rounded-md border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:border-white/30"
            >
              Explore the Curriculum
            </a>
          </div>
          <HeroFacts facts={heroFacts} />
        </div>
      </section>

      <TeachingPhilosophySection />

      <Section id={sectionIds.credibility} title={credibility.headline}>
        <article className="rounded-xl border border-white/10 bg-card p-5">
          <p className="text-sm text-muted">
            {credibility.intro}{" "}
            <Link
              href={credibility.profileLink.href}
              className="text-accent underline-offset-2 hover:underline"
            >
              {credibility.profileLink.label}
            </Link>
          </p>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-muted">
            {credibility.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      </Section>

      <Section id={sectionIds.experience} title={studentAchievements.headline}>
        <p className="text-sm text-muted">{studentAchievements.intro}</p>
        <div className="mt-4">
          <StudentAchievementsGrid students={coachedStudentAchievements} />
        </div>
        <article className="mt-4 rounded-xl border border-white/10 bg-card p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            {studentAchievements.abbreviationsHeading}
          </p>
          <dl className="mt-3 space-y-2 text-sm">
            {studentAchievements.abbreviations.map((item) => (
              <div key={item.code} className="flex flex-wrap gap-x-2 gap-y-0.5">
                <dt className="font-medium">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-accent underline-offset-2 hover:underline"
                    >
                      {item.code}
                    </a>
                  ) : (
                    <span className="text-accent">{item.code}</span>
                  )}
                </dt>
                <dd className="text-muted">— {item.name}</dd>
              </div>
            ))}
          </dl>
        </article>
      </Section>

      <Section id={sectionIds.programs} title={programsSectionTitle}>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {programs.map((program, index) => (
            <span key={program.level} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden className="text-muted">→</span> : null}
              <a
                href={`#program-level-${program.level}`}
                className="rounded border border-white/10 px-2 py-1 text-muted transition hover:border-white/25 hover:text-foreground"
              >
                {program.step} — {program.shortTitle}
              </a>
            </span>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">{programsFreeLessonNote}</p>
        <div className="mt-8 space-y-6">
          {programs.map((program) => (
            <ProgramCard key={program.level} program={program} applyHref={applyHref} />
          ))}
        </div>

      </Section>

      <Section id={sectionIds.learningExperience} title={learningExperience.headline}>
        <article className="rounded-xl border border-white/10 bg-card p-5">
          <p className="text-sm text-muted">{learningExperience.intro}</p>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-muted">
            {learningExperience.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </Section>

      <SocialScholarshipSection />

      <Section id={sectionIds.faq} title="Frequently asked questions">
        <div className="space-y-3">
          {faq.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-white/10 bg-card p-5"
            >
              <summary className="cursor-pointer text-sm font-medium text-foreground marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {item.question}
                  <span className="text-muted transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <section className="rounded-2xl border border-white/10 bg-card px-6 py-10 text-center md:px-10">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">{finalCta.headline}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">{finalCta.body}</p>
        <ul className="mx-auto mt-4 max-w-2xl space-y-1 text-sm text-muted">
          {finalCta.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <div className="mt-6 flex justify-center">
          <ApplyButton>Join the international waitlist</ApplyButton>
        </div>
      </section>
    </>
  );
}