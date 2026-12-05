import { describe, expect, it, vi } from "vitest";

import sitemap from "@/app/sitemap";
import { getOfficeLocale, getOfficePath } from "@/lib/office-routing";
import { footerRoutes, siteRoutes } from "@/lib/routes";

vi.mock("@/lib/sanity/content", () => ({}));

import { generateMetadata } from "./page";

describe("standalone office route", () => {
  it("only accepts the German base URL and the English campaign URL", () => {
    expect(getOfficeLocale()).toBe("de");
    expect(getOfficeLocale([])).toBe("de");
    expect(getOfficeLocale(["en"])).toBe("en");
    expect(getOfficeLocale(["unknown"])).toBeNull();
    expect(getOfficeLocale(["en", "extra"])).toBeNull();
  });

  it.each(["de", "en"] as const)(
    "keeps %s unlisted, noindex and on its own URL",
    async (locale) => {
      const metadata = await generateMetadata({
        params: Promise.resolve({ language: locale === "de" ? [] : ["en"] }),
      });
      expect(metadata.robots).toEqual({ index: false, follow: false });
      expect(metadata.alternates?.canonical).toBe(getOfficePath(locale));
      expect(metadata.alternates?.languages).toEqual({
        de: "/office",
        en: "/office/en",
        "x-default": "/office",
      });
      expect((metadata.openGraph?.images as { url: string }[])[0].url).toBe(
        "/images/office/gym.jpg",
      );
      expect(siteRoutes.some(({ path }) => path.includes("office"))).toBe(
        false,
      );
      expect(footerRoutes.some(({ path }) => path.includes("office"))).toBe(
        false,
      );
      expect(sitemap().some(({ url }) => url.includes("/office"))).toBe(false);
    },
  );
});
