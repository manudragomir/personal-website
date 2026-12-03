import type { Metadata } from "next";
import { siteOrigin, labRoutes } from "@/data/ai-olympiad-lab-shared";

const roUrl = `${siteOrigin}${labRoutes.ro}`;
const enUrl = `${siteOrigin}${labRoutes.en}`;

export function labAlternateLanguages(): Metadata["alternates"] {
  return {
    canonical: enUrl,
    languages: {
      ro: roUrl,
      en: enUrl,
      "x-default": enUrl
    }
  };
}

export function labMetadataRo(): Pick<Metadata, "alternates" | "openGraph"> {
  return {
    alternates: {
      canonical: roUrl,
      languages: {
        ro: roUrl,
        en: enUrl,
        "x-default": enUrl
      }
    },
    openGraph: {
      locale: "ro_RO",
      alternateLocale: ["en_US"]
    }
  };
}

export function labMetadataEn(): Pick<Metadata, "alternates" | "openGraph"> {
  return {
    alternates: {
      canonical: enUrl,
      languages: {
        ro: roUrl,
        en: enUrl,
        "x-default": enUrl
      }
    },
    openGraph: {
      locale: "en_US",
      alternateLocale: ["ro_RO"]
    }
  };
}