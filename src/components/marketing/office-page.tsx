import Image from "next/image";
import Link from "next/link";

import { getOfficeContent } from "@/content/office";
import type { Locale } from "@/i18n/config";
import { getLocalizedPath } from "@/i18n/routing";
import {
  getOfficeEnquiryHref,
  type OfficeMembership,
} from "@/lib/bsport/office-memberships";
import { getOfficePath } from "@/lib/office-routing";

import styles from "./office-page.module.css";

type IconKind = "pin" | "target" | "mobility" | "weights" | "clock" | "check";

function OfficeIcon({ kind }: Readonly<{ kind: IconKind }>) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {kind === "pin" ? (
        <>
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      ) : null}
      {kind === "target" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1" />
        </>
      ) : null}
      {kind === "mobility" ? (
        <>
          <circle cx="12" cy="4" r="2" />
          <path d="M4 9h16m-8 0v6m0 0-5 7m5-7 5 7" />
        </>
      ) : null}
      {kind === "weights" ? (
        <path d="M2 10v4m3-7v10m3-9v8m0-4h8m0-4v8m3-9v10m3-7v4" />
      ) : null}
      {kind === "clock" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6v6l4 2" />
        </>
      ) : null}
      {kind === "check" ? <path d="m5 12 4 4L19 6" /> : null}
    </svg>
  );
}

type OfficePageProps = Readonly<{
  locale: Locale;
  contactEmail: string;
  memberships: readonly OfficeMembership[];
}>;

export function OfficePage({
  locale,
  contactEmail,
  memberships,
}: OfficePageProps) {
  const copy = getOfficeContent(locale);
  const trialHref = getLocalizedPath(locale, "/trial");
  const enquiryOnly = memberships.some((plan) => !plan.checkoutUrl);
  const training = [
    { title: "Muay Thai", description: copy.muayThaiBody, icon: "target" },
    {
      title: "Strength & Mobility",
      description: copy.mobilityBody,
      icon: "mobility",
    },
    {
      title: "Strength & Conditioning",
      description: copy.conditioningBody,
      icon: "weights",
    },
    { title: "Open Gym", description: copy.openGymBody, icon: "clock" },
  ] as const;
  const benefits = [
    copy.includedHours,
    copy.includedClasses,
    copy.includedOpen,
    copy.includedLevels,
    copy.includedBsport,
  ];
  const terms = {
    24: copy.term24,
    12: copy.term12,
    6: copy.term6,
    3: copy.term3,
  };

  return (
    <div className={styles.page}>
      <div className={styles.canvas}>
        <header className={styles.header}>
          <div className={styles.logo}>
            <Image
              alt="KRUTIGER"
              height={54}
              src="/brand/krutiger-badge.png"
              width={54}
            />
            <div className={styles.wordmark}>
              KRUTIGER<small>MUAY THAI · BERLIN</small>
            </div>
          </div>
          <nav aria-label={copy.languageLabel} className={styles.languages}>
            <a
              aria-current={locale === "de" ? "page" : undefined}
              href={getOfficePath("de")}
              hrefLang="de"
              lang="de"
            >
              DE
            </a>
            <span aria-hidden="true">/</span>
            <a
              aria-current={locale === "en" ? "page" : undefined}
              href={getOfficePath("en")}
              hrefLang="en"
              lang="en"
            >
              EN
            </a>
          </nav>
        </header>

        <main id="main-content" tabIndex={-1}>
          <section aria-labelledby="office-title" className={styles.hero}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{copy.eyebrow}</p>
              <h1 id="office-title">
                {copy.headlinePrimary}
                <em>{copy.headlineAccent}</em>
              </h1>
              <p className={styles.lead}>{copy.intro}</p>
              <div className={styles.actions}>
                <Link className={styles.button} href={trialHref}>
                  {copy.trialCta}
                </Link>
                <Link
                  className={`${styles.button} ${styles.secondary}`}
                  href={getLocalizedPath(locale, "/schedule")}
                >
                  {copy.scheduleCta}
                </Link>
              </div>
              <p className={styles.location}>
                <OfficeIcon kind="pin" />
                <span>Karl-Marx-Allee 3 · Berlin-Mitte</span>
              </p>
            </div>
            <div className={styles.heroMedia}>
              <Image
                alt={copy.imageAlt}
                fill
                preload
                sizes="(min-width: 681px) 900px, 100vw"
                src="/images/office/gym.jpg"
              />
              <div className={styles.caption}>
                KRUTIGER MUAY THAI<small>THAI ROOTS. BERLIN SPIRIT.</small>
              </div>
            </div>
          </section>
          <div className={styles.ribbon}>
            <strong>{copy.ribbonOffer}</strong>
            <span>{copy.ribbonClasses}</span>
            <span>{copy.ribbonLocation}</span>
          </div>

          <section
            aria-labelledby="office-training-title"
            className={styles.section}
          >
            <div className={styles.introGrid}>
              <div>
                <p className={styles.eyebrow}>{copy.trainingEyebrow}</p>
                <h2 id="office-training-title">{copy.trainingTitle}</h2>
              </div>
              <p className={styles.body}>{copy.trainingIntro}</p>
            </div>
            <div className={styles.trainingGrid}>
              {training.map((item) => (
                <div key={item.title}>
                  <OfficeIcon kind={item.icon} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="office-open-gym-title"
            className={`${styles.section} ${styles.openGym}`}
          >
            <div>
              <p className={styles.eyebrow}>{copy.openEyebrow}</p>
              <h2 id="office-open-gym-title">{copy.openTitle}</h2>
              <p className={styles.body}>{copy.openIntro}</p>
            </div>
            <div className={styles.openCards}>
              <div className={styles.openCard}>
                <h3>{copy.bagTitle}</h3>
                <p>{copy.bagBody}</p>
              </div>
              <div className={styles.openCard}>
                <h3>{copy.fitnessTitle}</h3>
                <p>{copy.fitnessBody}</p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="office-membership-title"
            className={`${styles.section} ${styles.membership}`}
          >
            <div className={styles.introGrid}>
              <div>
                <p className={styles.eyebrow}>{copy.membershipEyebrow}</p>
                <h2 id="office-membership-title">{copy.membershipTitle}</h2>
                <p className={styles.body}>{copy.membershipIntro}</p>
              </div>
              <div className={styles.included}>
                <p className={styles.eyebrow}>{copy.includedTitle}</p>
                <ul>
                  {benefits.map((benefit, index) => (
                    <li key={benefit}>
                      <OfficeIcon kind="check" />
                      {index === 0 ? (
                        <strong>{benefit}</strong>
                      ) : (
                        <span>{benefit}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={styles.pricingGrid}>
              {memberships.map((plan) => {
                const label = plan.checkoutUrl ? copy.checkout : copy.enquire;
                return (
                  <article className={styles.plan} key={plan.durationMonths}>
                    <p className={styles.eyebrow}>Early Bird Unlimited</p>
                    <h3>{terms[plan.durationMonths]}</h3>
                    <p className={styles.planSubtitle}>{copy.termSubtitle}</p>
                    <div className={styles.price}>
                      <strong>
                        {locale === "de"
                          ? `${plan.monthlyPrice} €`
                          : `€${plan.monthlyPrice}`}
                      </strong>
                      <span>{copy.perMonth}</span>
                    </div>
                    <a
                      aria-describedby={
                        enquiryOnly ? "office-enquiry-note" : undefined
                      }
                      aria-label={`${label}: ${terms[plan.durationMonths]}`}
                      className={styles.button}
                      href={
                        plan.checkoutUrl ??
                        getOfficeEnquiryHref(
                          locale,
                          plan.durationMonths,
                          contactEmail,
                        )
                      }
                    >
                      {label}
                    </a>
                  </article>
                );
              })}
            </div>
            {enquiryOnly ? (
              <p className={styles.checkoutNote} id="office-enquiry-note">
                {copy.enquiryNotice}
              </p>
            ) : null}
            <div className={styles.regular}>
              <div>
                <h3>{copy.regularTitle}</h3>
                <p>{copy.regularBody}</p>
              </div>
              <Link
                className={`${styles.button} ${styles.secondary}`}
                href={getLocalizedPath(locale, "/prices")}
              >
                {copy.regularCta}
              </Link>
            </div>
          </section>

          <section
            aria-labelledby="office-contact-title"
            className={styles.contact}
          >
            <div>
              <h3 id="office-contact-title">{copy.contactTitle}</h3>
              <p>{copy.contactBody}</p>
            </div>
            <div className={styles.contactActions}>
              <a className={styles.email} href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
              <Link className={styles.button} href={trialHref}>
                {copy.trialCta}
              </Link>
            </div>
          </section>
        </main>
        <footer className={styles.footer}>
          <span>© KRUTIGER Muay Thai Berlin</span>
          <div className={styles.legal}>
            <Link href={getLocalizedPath(locale, "/impressum")}>
              {copy.imprint}
            </Link>
            <Link href={getLocalizedPath(locale, "/datenschutz")}>
              {copy.privacy}
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
