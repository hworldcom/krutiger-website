import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { getOfficeContent } from "@/content/office";
import { getOfficeLocale, type OfficeRouteParams } from "@/lib/office-routing";
import { siteConfig } from "@/lib/site";
import { headingFont } from "@/styles/fonts";

import "../../globals.css";

const officeBodyFont = Roboto({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  robots: { index: false, follow: false },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#0a0a0a",
};

// A separate root layout keeps campaign visitors out of the public site's
// navigation, footer, promotions and CMS page registry.
export default async function OfficeLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<OfficeRouteParams>;
}>) {
  const locale = getOfficeLocale((await params).language);
  if (!locale) notFound();
  const { isEnabled: isDraftPreview } = await draftMode();

  return (
    <html
      className={`${officeBodyFont.variable} ${headingFont.variable}`}
      data-scroll-behavior="smooth"
      lang={locale}
    >
      <body>
        <a
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-control bg-brand px-4 py-3 font-bold text-brand-ink focus:translate-y-0"
          href="#main-content"
        >
          {getOfficeContent(locale).skip}
        </a>
        {children}
        {!isDraftPreview ? <Analytics /> : null}
      </body>
    </html>
  );
}
