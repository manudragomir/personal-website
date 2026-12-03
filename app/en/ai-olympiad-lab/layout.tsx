import type { ReactNode } from "react";
import HtmlLang from "@/app/ai-olympiad-lab/html-lang";

export default function InternationalAiOlympiadLabLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="en" className="flex flex-col gap-10 sm:gap-16">
      <HtmlLang lang="en" />
      {children}
    </div>
  );
}