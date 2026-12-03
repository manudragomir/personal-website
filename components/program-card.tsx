import {
  formatLiveInstruction,
  formatTuitionEur,
  type ProgramDefinition
} from "@/data/ai-olympiad-lab-en";

type ProgramCardProps = {
  program: ProgramDefinition;
  applyHref: string;
};

function applyLinkProps(href: string) {
  if (href.startsWith("http")) {
    return { target: "_blank" as const, rel: "noreferrer noopener" };
  }
  return {};
}

export default function ProgramCard({ program, applyHref }: ProgramCardProps) {
  const linkProps = applyLinkProps(applyHref);

  return (
    <article
      id={`program-level-${program.level}`}
      className="scroll-mt-24 rounded-xl border border-white/10 bg-card p-4 sm:scroll-mt-32 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            {program.step} · {program.difficulty}
          </p>
          <h3 className="text-lg font-medium text-foreground sm:text-xl">{program.title}</h3>
        </div>
        <span className="rounded-full border border-teal-400/35 bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
          Waitlist open
        </span>
      </div>

      <p className="mt-4 text-sm text-muted">{program.description}</p>

      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-wide text-muted">Duration</dt>
          <dd className="text-foreground">{program.durationWeeks} weeks</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-muted">Live instruction</dt>
          <dd className="break-words text-foreground">
            {formatLiveInstruction(program.durationWeeks, program.liveHours)}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-muted">Tuition</dt>
          <dd className="text-foreground">{formatTuitionEur(program.tuitionEur)}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs uppercase tracking-wide text-muted">Prerequisites</dt>
          <dd className="text-muted">{program.prerequisites}</dd>
        </div>
      </dl>

      <div className="mt-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">Learning outcomes</p>
        <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted">
          {program.learningOutcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
      </div>

      <details className="group mt-5">
        <summary className="cursor-pointer text-sm font-medium text-accent marker:content-none [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2">
            Weekly curriculum
            <span className="text-muted transition group-open:rotate-45">+</span>
          </span>
        </summary>
        <ol className="mt-3 space-y-4 border-t border-white/10 pt-3 text-sm text-muted">
          {program.curriculum.map((week) => (
            <li key={week.week}>
              <div className="flex gap-3">
                <span className="shrink-0 tabular-nums text-foreground/70">Wk {week.week}</span>
                <span>{week.title}</span>
              </div>
              {week.details && week.details.length > 0 ? (
                <ul className="mt-1.5 list-inside list-disc space-y-0.5 pl-9 text-xs text-muted/90">
                  {week.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </details>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
        <a
          href={applyHref}
          {...linkProps}
          className="rounded-md bg-accent px-4 py-2.5 text-center text-sm font-medium text-black transition hover:opacity-90 sm:py-2"
        >
          Join waitlist — Level {program.level}
        </a>
        {program.publicPdf ? (
          <a
            href={program.publicPdf.href}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-md border border-white/15 px-4 py-2.5 text-center text-sm text-foreground transition hover:border-white/30 sm:py-2"
          >
            {program.publicPdf.label}
          </a>
        ) : null}
      </div>
    </article>
  );
}