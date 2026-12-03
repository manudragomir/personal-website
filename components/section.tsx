import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  title: string;
  titleClassName?: string;
  children: ReactNode;
};

export default function Section({ id, title, titleClassName = "", children }: SectionProps) {
  return (
    <section id={id} className={`space-y-4 sm:space-y-6 ${id ? "scroll-mt-24 sm:scroll-mt-32" : ""}`}>
      <h2
        className={`text-pretty text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl ${titleClassName}`}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
