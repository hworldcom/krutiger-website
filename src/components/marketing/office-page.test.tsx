/** @vitest-environment jsdom */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { getOfficeContent } from "@/content/office";
import type { Locale } from "@/i18n/config";
import { officeMemberships } from "@/lib/bsport/office-memberships";

import { OfficePage } from "./office-page";

function renderOffice(locale: Locale, configured = false) {
  return new DOMParser().parseFromString(
    renderToStaticMarkup(
      <OfficePage
        contactEmail="office@example.com"
        locale={locale}
        memberships={officeMemberships.map((plan) => ({
          ...plan,
          ...(configured
            ? {
                checkoutUrl:
                  `https://backoffice.bsport.io/checkout/6720/subscription/${900000 + plan.durationMonths}?force=true` as const,
              }
            : {}),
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
      const document = renderOffice(locale);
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

  it("uses each verified checkout URL when configured, with no enquiry fallback", () => {
    const document = renderOffice("en", true);
    for (const plan of officeMemberships) {
      expect(
        document.querySelector(
          `a[href="https://backoffice.bsport.io/checkout/6720/subscription/${900000 + plan.durationMonths}?force=true"]`,
        )?.textContent,
      ).toBe("Become a member");
    }
    expect(document.querySelector("#office-enquiry-note")).toBeNull();
    expect(document.querySelector('article a[href^="mailto:"]')).toBeNull();
  });
});
