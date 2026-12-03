import type { StudentItem } from "@/data/ai-olympiad-lab";

type StudentAchievementsGridProps = {
  students: StudentItem[];
};

export default function StudentAchievementsGrid({ students }: StudentAchievementsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 md:grid-cols-3">
      {students.map((student) => (
        <article key={student.label} className="rounded-xl border border-white/10 bg-card p-3 sm:p-4">
          {student.href ? (
            <a
              href={student.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm font-medium text-accent underline-offset-2 hover:underline"
            >
              {student.label}
            </a>
          ) : (
            <p className="text-sm font-medium text-foreground">{student.label}</p>
          )}
          {student.results && student.results.length > 0 ? (
            <ul className="mt-2 list-disc space-y-0.5 pl-4 text-xs text-muted">
              {student.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}