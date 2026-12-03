import Section from "@/components/section";
import { meritScholarship, sectionIds, socialScholarship } from "@/data/ai-olympiad-lab-en";

export default function SocialScholarshipSection() {
  return (
    <Section id={sectionIds.scholarships} title="Scholarships">
      <div className="space-y-3">
      <details className="group rounded-xl border border-white/10 bg-card p-4 sm:p-5">
        <summary className="cursor-pointer marker:content-none [&::-webkit-details-marker]:hidden">
          <span className="flex items-start justify-between gap-4">
            <span>
              <span className="block text-lg font-medium text-foreground">{socialScholarship.title}</span>
              <span className="mt-1 block text-sm text-muted">{socialScholarship.coverage}</span>
            </span>
            <span className="shrink-0 text-muted transition group-open:rotate-45">+</span>
          </span>
        </summary>
        <div className="mt-4 border-t border-white/10 pt-4">
          <p className="text-sm text-muted">{socialScholarship.purpose}</p>
          <p className="mt-4 text-sm font-medium text-foreground">Awarding principle</p>
          <p className="mt-2 text-sm text-muted">{socialScholarship.principle}</p>
          <p className="mt-4 text-sm font-medium text-foreground">Criteria considered</p>
          <p className="mt-2 text-sm text-muted">{socialScholarship.socioEconomicHeading}</p>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-muted">
            {socialScholarship.criteria.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{socialScholarship.academicHeading}</p>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-muted">
            {socialScholarship.academicCriteria.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{socialScholarship.award}</p>
          <p className="mt-4 text-sm text-muted">{socialScholarship.confidentiality}</p>
        </div>
      </details>

      <details className="group rounded-xl border border-white/10 bg-card p-4 sm:p-5">
        <summary className="cursor-pointer marker:content-none [&::-webkit-details-marker]:hidden">
          <span className="flex items-start justify-between gap-4">
            <span>
              <span className="block text-lg font-medium text-foreground">{meritScholarship.title}</span>
              <span className="mt-1 block text-sm text-muted">{meritScholarship.coverage}</span>
            </span>
            <span className="shrink-0 text-muted transition group-open:rotate-45">+</span>
          </span>
        </summary>
        <div className="mt-4 border-t border-white/10 pt-4">
          <p className="text-sm text-muted">{meritScholarship.principle}</p>
          <p className="mt-4 text-sm font-medium text-foreground">How it works</p>
          <p className="mt-2 text-sm text-muted">{meritScholarship.howItWorks}</p>
          <p className="mt-4 text-sm text-muted">{meritScholarship.award}</p>
        </div>
      </details>
      </div>
    </Section>
  );
}