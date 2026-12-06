/** @vitest-environment jsdom */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { getOfficeContent } from "@/content/office";
import type { Locale } from "@/i18n/config";
import { officeMemberships } from "@/lib/bsport/office-memberships";

import { OfficePage } from "./office-page";

function renderOffice(locale: Locale, configured = true) {
  return new DOMParser().parseFromString(
    renderToStaticMarkup(
      <OfficePage
        contactEmail="office@example.com"
        locale={locale}
        memberships={officeMemberships.map((plan) => ({
          ...plan,
          checkoutUrl: configured ? plan.checkoutUrl : undefined,
        }))}
      />,
    ),
    "text/html",
  );
}

describe("office campaign", () => {
  it.each(["de", "en"] as const)(
    "offers a term-specific enquiry for all four %s plans until bsport URLs arrive",
    (locale) => {
      const document = renderOffice(locale, false);
      const copy = getOfficeContent(locale);
      const cards = [...document.querySelectorAll("article")];
      expect(cards).toHaveLength(4);

      for (const [index, card] of cards.entries()) {
        const plan = officeMemberships[index];
        expect(card.textContent).toContain(String(plan.monthlyPrice));
        expect(card.querySelector("h3")?.textContent).toContain(
          String(plan.durationMonths),
        );
        const link = card.querySelector("a");
        const href = new URL(link!.getAttribute("href")!);
        expect(href.protocol).toBe("mailto:");
        expect(href.pathname).toBe("office@example.com");
        expect(href.searchParams.get("subject")).toContain(
          `Early Bird Unlimited – ${plan.durationMonths}`,
        );
        expect(link?.textContent).toBe(copy.enquire);
      }

      expect(
        document.querySelector('a[href*="backoffice.bsport.io"]'),
      ).toBeNull();
      expect(document.body.textContent).not.toMatch(
        /Vorschau|Preview|Designentwurf|Design draft/,
      );
      expect(
        document.querySelector(`a[href="/${locale}/trial"]`),
      ).not.toBeNull();
      expect(
        document.querySelector(`a[href="/${locale}/schedule"]`),
      ).not.toBeNull();
      expect(document.querySelector('a[href="/office"]')).not.toBeNull();
      expect(document.querySelector('a[href="/office/en"]')).not.toBeNull();
      expect(document.querySelectorAll("h1")).toHaveLength(1);
      expect(document.querySelectorAll("main")).toHaveLength(1);
    },
  );

  it.each(["de", "en"] as const)(
    "connects each %s contract length to the gym's matching bsport product",
    (locale) => {
      const document = renderOffice(locale);
      const copy = getOfficeContent(locale);
      const expectedProducts: Record<number, number> = {
        24: 56149,
        12: 56148,
        6: 56147,
        3: 56146,
      };
      const cards = [...document.querySelectorAll("article")];
      expect(cards).toHaveLength(4);
      for (const card of cards) {
        const duration = Number(
          card.querySelector("h3")!.textContent!.match(/^\d+/)![0],
        );
        const link = card.querySelector("a");
        expect(link?.getAttribute("href")).toBe(
          `https://backoffice.bsport.io/checkout/6720/subscription/${expectedProducts[duration]}?force=true`,
        );
        expect(link?.textContent).toBe(copy.checkout);
      }
      expect(document.querySelector("#office-enquiry-note")).toBeNull();
      expect(document.querySelector('article a[href^="mailto:"]')).toBeNull();
    },
  );
});
