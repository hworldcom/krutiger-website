import type { Locale } from "@/i18n/config";

export type OfficeMembership = Readonly<{
  durationMonths: 24 | 12 | 6 | 3;
  monthlyPrice: number;
  checkoutUrl?: `https://backoffice.bsport.io/${string}`;
}>;

// Campaign-only prices approved for office outreach. These do not belong in
// the public pricing catalogue. Add the verified bsport URLs here when supplied.
export const officeMemberships: readonly OfficeMembership[] = [
  { durationMonths: 24, monthlyPrice: 69 },
  { durationMonths: 12, monthlyPrice: 79 },
  { durationMonths: 6, monthlyPrice: 89 },
  { durationMonths: 3, monthlyPrice: 99 },
];

export function getOfficeEnquiryHref(
  locale: Locale,
  durationMonths: number,
  email: string,
) {
  const subject =
    locale === "de"
      ? `Early Bird Unlimited – ${durationMonths} Monate`
      : `Early Bird Unlimited – ${durationMonths} months`;

  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
