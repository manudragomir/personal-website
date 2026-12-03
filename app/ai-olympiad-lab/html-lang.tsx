"use client";

import { useEffect } from "react";

type HtmlLangProps = {
  lang?: string;
};

export default function HtmlLang({ lang = "ro" }: HtmlLangProps) {
  useEffect(() => {
    const html = document.documentElement;
    const previous = html.lang;
    html.lang = lang;
    return () => {
      html.lang = previous || "en";
    };
  }, [lang]);

  return null;
}
