import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { OfficePage } from "@/components/marketing/office-page";
import { getOfficeContent } from "@/content/office";
import { createSiteSettingsFallback } from "@/content/page-fallbacks";
import { getDictionary } from "@/i18n/dictionaries";
import { officeMemberships } from "@/lib/bsport/office-memberships";
import {
  getOfficeLocale,
  getOfficePath,
  type OfficeRouteParams,
} from "@/lib/office-routing";
import { getSiteSettingsContent } from "@/lib/sanity/content";
import { resolveContent } from "@/lib/sanity/resolve-content";

type OfficeRouteProps = Readonly<{ params: Promise<OfficeRouteParams> }>;

export function generateStaticParams() {
  if (process.env.NODE_ENV === "development") return [];
  return [{ language: [] }, { language: ["en"] }];
}

export async function generateMetadata({
  params,
}: OfficeRouteProps): Promise<Metadata> {
  const locale = getOfficeLocale((await params).language);
  if (!locale) return {};
  const copy = getOfficeContent(locale);
  const image = {
    url: "/images/office/gym.jpg",
    width: 1456,
    height: 1088,
    alt: copy.imageAlt,
  };

  return {
    title: `${copy.metadataTitle} | KRUTIGER`,
    description: copy.metadataDescription,
    robots: { index: false, follow: false },
    alternates: {
      canonical: getOfficePath(locale),
      languages: { de: "/office", en: "/office/en", "x-default": "/office" },
    },
    openGraph: {
      type: "website",
      title: copy.metadataTitle,
      description: copy.metadataDescription,
      url: getOfficePath(locale),
      siteName: "KRUTIGER",
      locale: locale === "de" ? "de_DE" : "en_GB",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metadataTitle,
      description: copy.metadataDescription,
      images: [image],
    },
  };
}

export default async function OfficeRoute({ params }: OfficeRouteProps) {
  const locale = getOfficeLocale((await params).language);
  if (!locale) notFound();
  const dictionary = await getDictionary(locale);
  const settings = resolveContent(
    await getSiteSettingsContent(locale),
    createSiteSettingsFallback(dictionary, locale),
  );

  return (
    <OfficePage
      contactEmail={settings.value.contact.email.displayValue}
      locale={locale}
      memberships={officeMemberships}
    />
  );
}
