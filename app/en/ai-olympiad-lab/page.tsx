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
      className={`inline-block rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-black transition hover:opacity-90 sm:py-2 ${className}`}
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
        className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-card px-4 py-8 text-center sm:scroll-mt-32 sm:px-6 sm:py-12 md:px-10"
      >
        <HeroTechVisual />
        <div className="relative z-[1] mx-auto max-w-3xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">AI Olympiad Lab International</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">{hero.title}</h1>
          <p className="text-base text-foreground/90 sm:text-lg">{hero.subtitle}</p>
          <div className="flex flex-col items-stretch gap-2 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            <ApplyButton className="w-full text-center sm:w-auto">Join the international waitlist</ApplyButton>
            <a
              href={`#${sectionIds.programs}`}
              className="inline-block rounded-md border border-white/15 px-4 py-2.5 text-center text-sm font-medium text-foreground transition hover:border-white/30 sm:py-2"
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
          <dl className="mt-3 divide-y divide-white/10 text-sm">
            {studentAchievements.abbreviations.map((item) => (
              <div
                key={item.code}
                className="grid grid-cols-[4.25rem_1fr] items-start gap-x-4 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[5rem_1fr]"
              >
                <dt className="font-medium tabular-nums">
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
                <dd className="m-0 text-pretty leading-snug text-muted">{item.name}</dd>
              </div>
            ))}
          </dl>
        </article>
      </Section>

      <Section id={sectionIds.programs} title={programsSectionTitle}>
        <div className="space-y-6">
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
              <summary className="cursor-pointer text-left text-sm font-medium text-foreground marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-3 sm:items-center sm:gap-4">
                  <span className="min-w-0 flex-1 text-pretty">{item.question}</span>
                  <span className="text-muted transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <section className="rounded-2xl border border-white/10 bg-card px-4 py-8 text-center sm:px-6 sm:py-10 md:px-10">
        <h2 className="text-pretty text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{finalCta.headline}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">{finalCta.body}</p>
        <ul className="mx-auto mt-4 max-w-2xl space-y-1 text-sm text-muted">
          {finalCta.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <div className="mt-6 flex justify-center px-2 sm:px-0">
          <ApplyButton className="w-full max-w-sm sm:w-auto">Join the international waitlist</ApplyButton>
        </div>
      </section>
    </>
  );
}