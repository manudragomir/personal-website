import Section from "@/components/section";
import { sectionIds, teachingPhilosophy, type TeachingPillarIcon } from "@/data/ai-olympiad-lab-en";

const iconClass = "h-6 w-6 shrink-0 text-accent";

function PillarIcon({ name }: { name: TeachingPillarIcon }) {
  switch (name) {
    case "math":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 18 L8 6 L12 14 L16 10 L20 16"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M4 20 L20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "code":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M8 8 L4 12 L8 16 M16 8 L20 12 L16 16"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M13 6 L11 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "practical":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden>
          <ellipse cx="12" cy="5" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 5 V16 C5 17.7 8.1 19 12 19 S19 17.7 19 16 V5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 11 C5 12.7 8.1 14 12 14 S19 12.7 19 11" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "competition":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 4 V2 M12 22 V20 M4 12 H2 M22 12 H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export default function TeachingPhilosophySection() {
  return (
    <Section id={sectionIds.philosophy} title={teachingPhilosophy.headline}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        <article className="rounded-xl border border-white/10 bg-card p-4 text-center sm:col-span-2 sm:p-5">
          <h3 className="text-base font-medium text-foreground">{teachingPhilosophy.introTitle}</h3>
          <p className="mx-auto mt-2 max-w-3xl text-left text-sm text-muted sm:text-justify">{teachingPhilosophy.intro}</p>
        </article>
        {teachingPhilosophy.pillars.map((pillar) => (
          <article key={pillar.title} className="rounded-xl border border-white/10 bg-card p-4 sm:p-5">
            <div className="flex gap-3">
              <PillarIcon name={pillar.icon} />
              <div>
                <h3 className="text-base font-medium text-foreground">{pillar.title}</h3>
                <p className="mt-2 text-sm text-muted">{pillar.body}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}