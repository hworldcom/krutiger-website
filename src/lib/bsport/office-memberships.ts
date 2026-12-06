import type { Locale } from "@/i18n/config";

export type OfficeMembership = Readonly<{
  durationMonths: 24 | 12 | 6 | 3;
  monthlyPrice: number;
  checkoutUrl?: `https://backoffice.bsport.io/${string}`;
}>;

// Campaign-only prices approved for office outreach. These do not belong in
// the public pricing catalogue. Dedicated bsport URLs supplied by the gym.
export const officeMemberships: readonly OfficeMembership[] = [
  {
    durationMonths: 24,
    monthlyPrice: 69,
    checkoutUrl:
      "https://backoffice.bsport.io/checkout/6720/subscription/56149?force=true",
  },
  {
    durationMonths: 12,
    monthlyPrice: 79,
    checkoutUrl:
      "https://backoffice.bsport.io/checkout/6720/subscription/56148?force=true",
  },
  {
    durationMonths: 6,
    monthlyPrice: 89,
    checkoutUrl:
      "https://backoffice.bsport.io/checkout/6720/subscription/56147?force=true",
  },
  {
    durationMonths: 3,
    monthlyPrice: 99,
    checkoutUrl:
      "https://backoffice.bsport.io/checkout/6720/subscription/56146?force=true",
  },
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
