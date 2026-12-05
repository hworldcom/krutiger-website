import type { Locale } from "@/i18n/config";

const officeContent = {
  de: {
    eyebrow: "Für die Büros in unserer Nachbarschaft",
    intro:
      "Dein Ausgleich zum Arbeitsalltag: Muay Thai, Strength & Mobility, Strength & Conditioning und freies Training im Open Gym. Mit Early Bird Unlimited trainierst du Montag bis Freitag bis 16 Uhr – direkt um die Ecke von deinem Büro.",
    trialCta: "Jetzt Probetraining buchen",
    scheduleCta: "Kursplan ansehen",
    ribbonOffer: "Early Bird Unlimited · Mo–Fr bis 16 Uhr",
    ribbonClasses: "Kurse & Open Gym",
    ribbonLocation: "Direkt am Alexanderplatz",
    trainingEyebrow: "Dein Gym in der Nachbarschaft",
    trainingTitle: "Kopf aus. Bewegung an.",
    trainingIntro:
      "Eine Pause vom Bildschirm, eine neue Routine – und ein Ort, an dem du in deinem Tempo trainierst. Allein oder mit deinen Kolleginnen und Kollegen.",
    muayThaiBody:
      "Technik, Koordination und Ausdauer an Pratzen und Sandsack. Keine Vorkenntnisse nötig, kein Sparring-Zwang – du bestimmst die Intensität.",
    mobilityBody:
      "Kraft aufbauen, beweglicher werden, Verspannungen vom langen Sitzen lösen. Der ideale Ausgleich zum Schreibtisch.",
    conditioningBody:
      "Kraft und Ausdauer in abwechslungsreichen Einheiten. Fordernd, aber für jedes Level anpassbar.",
    openGymBody:
      "Freies Training ohne Kursplan – am Sandsack oder mit Hanteln und Geräten, ganz nach deinem eigenen Plan.",
    openEyebrow: "Trainieren, wann es dir passt",
    openTitle: "Open Gym:\nDein Training, dein Plan.",
    openIntro:
      "Im Open Gym steht dir das Gym für freies Training offen. Arbeite am Sandsack an deiner Technik oder nutze Hanteln und Geräte für dein eigenes Fitnesstraining – ohne festen Kursplan.",
    bagTitle: "Freies Sandsacktraining",
    bagBody: "Kombinationen üben, Technik vertiefen, Kopf freibekommen.",
    fitnessTitle: "Freies Fitnesstraining",
    fitnessBody:
      "Hanteln und Geräte für dein eigenes Kraft- und Ausdauerprogramm.",
    membershipEyebrow: "Ein Angebot für unsere Büro-Nachbarn",
    membershipTitle: "Dein nächster Termin:\nDu selbst.",
    membershipIntro:
      "Early Bird Unlimited ist unser Angebot für alle, die rund um KRUTIGER arbeiten. Du nutzt das gesamte Angebot – alle Kurse und das Open Gym – Montag bis Freitag bis 16 Uhr. Ob Kurs oder freies Training: Du entscheidest, was dir guttut. Wähle die Laufzeit, die zu dir passt.",
    includedTitle: "In jeder Laufzeit enthalten",
    includedHours: "Das gesamte Angebot Montag bis Freitag bis 16 Uhr",
    includedClasses:
      "Kurse: Muay Thai, Strength & Mobility, Strength & Conditioning",
    includedOpen: "Open Gym: freies Sandsack- und Fitnesstraining",
    includedLevels: "Für Einsteiger & Fortgeschrittene",
    includedBsport: "Anmeldung und Buchung über bsport",
    term24: "24 Monate",
    termSubtitle: "Laufzeit · Mo–Fr bis 16 Uhr",
    perMonth: "pro Monat",
    term12: "12 Monate",
    term6: "6 Monate",
    term3: "3 Monate",
    regularTitle: "Lieber abends oder am Wochenende?",
    regularBody:
      "Du möchtest lieber abends und am Wochenende trainieren? Dann sieh dir unsere regulären Mitgliedschaften an.",
    regularCta: "Reguläre Mitgliedschaften ansehen",
    contactTitle: "Dein Büro ist um die Ecke?",
    contactBody:
      "Komm vorbei und probier es aus – wir freuen uns auf dich und dein Team.",
    imprint: "Impressum",
    privacy: "Datenschutz",
    headlinePrimary: "Weniger\nSchreibtisch.",
    headlineAccent: "Mehr Bewegung.",
    enquire: "Mitgliedschaft anfragen",
    enquiryNotice:
      "Du möchtest mit Early Bird Unlimited starten? Frag deine Mitgliedschaft direkt bei uns an.",
    checkout: "Mitglied werden",
    skip: "Zum Inhalt springen",
    languageLabel: "Sprache wählen",
    imageAlt: "Sandsäcke und Trainingsfläche im KRUTIGER Gym",
    metadataTitle:
      "Early Bird Unlimited für die Büros in unserer Nachbarschaft",
    metadataDescription:
      "Muay Thai, Strength & Mobility, Strength & Conditioning und Open Gym bei KRUTIGER Berlin. Montag bis Freitag bis 16 Uhr. Early Bird Unlimited ab 69 € im Monat.",
  },
  en: {
    eyebrow: "For the offices in our neighbourhood",
    intro:
      "Your balance to the working day: Muay Thai, Strength & Mobility, Strength & Conditioning and free training in the Open Gym. With Early Bird Unlimited you train Monday to Friday until 4 pm – right around the corner from your office.",
    trialCta: "Book your trial class",
    scheduleCta: "View class schedule",
    ribbonOffer: "Early Bird Unlimited · Mon–Fri until 4 pm",
    ribbonClasses: "Classes & Open Gym",
    ribbonLocation: "Right by Alexanderplatz",
    trainingEyebrow: "Your gym in the neighbourhood",
    trainingTitle: "Mind off. Move on.",
    trainingIntro:
      "A break from the screen, a new routine – and a place where you train at your own pace. On your own or with your colleagues.",
    muayThaiBody:
      "Technique, coordination and stamina on pads and bags. No experience needed, no pressure to spar – you set the intensity.",
    mobilityBody:
      "Build strength, move better and release the tension from long hours of sitting. The perfect balance to desk work.",
    conditioningBody:
      "Strength and endurance in varied sessions. Challenging, but adaptable to every level.",
    openGymBody:
      "Free training without a class schedule – on the bag or with weights and equipment, exactly to your own plan.",
    openEyebrow: "Train when it suits you",
    openTitle: "Open Gym:\nYour training, your plan.",
    openIntro:
      "In the Open Gym, the gym is yours for free training. Work on your technique on the bag or use weights and equipment for your own fitness workout – no fixed class schedule.",
    bagTitle: "Free bag training",
    bagBody: "Practise combinations, refine your technique, clear your head.",
    fitnessTitle: "Free fitness training",
    fitnessBody:
      "Weights and equipment for your own strength and conditioning programme.",
    membershipEyebrow: "An offer for our office neighbours",
    membershipTitle: "Your next appointment:\nYourself.",
    membershipIntro:
      "Early Bird Unlimited is our offer for everyone who works around KRUTIGER. You get the full programme – all classes and the Open Gym – Monday to Friday until 4 pm. Class or free training: you decide what feels good. Choose the term that suits you.",
    includedTitle: "Included in every term",
    includedHours: "The full programme Monday to Friday until 4 pm",
    includedClasses:
      "Classes: Muay Thai, Strength & Mobility, Strength & Conditioning",
    includedOpen: "Open Gym: free bag and fitness training",
    includedLevels: "For beginners & advanced",
    includedBsport: "Sign-up and booking via bsport",
    term24: "24 months",
    termSubtitle: "Term · Mon–Fri until 4 pm",
    perMonth: "per month",
    term12: "12 months",
    term6: "6 months",
    term3: "3 months",
    regularTitle: "Prefer evenings or weekends?",
    regularBody:
      "Would you rather train in the evenings and at weekends? Then take a look at our regular memberships.",
    regularCta: "View regular memberships",
    contactTitle: "Is your office around the corner?",
    contactBody:
      "Come by and try it out – we look forward to meeting you and your team.",
    imprint: "Legal notice",
    privacy: "Privacy",
    headlinePrimary: "Less desk.",
    headlineAccent: "More movement.",
    enquire: "Enquire about membership",
    enquiryNotice:
      "Ready to start with Early Bird Unlimited? Contact us to arrange your membership.",
    checkout: "Become a member",
    skip: "Skip to content",
    languageLabel: "Choose language",
    imageAlt: "Punching bags and training space in the KRUTIGER gym",
    metadataTitle: "Early Bird Unlimited for our office neighbours",
    metadataDescription:
      "Muay Thai, Strength & Mobility, Strength & Conditioning and Open Gym at KRUTIGER Berlin. Monday to Friday until 4 pm. Early Bird Unlimited from €69 per month.",
  },
} as const;

export function getOfficeContent(locale: Locale) {
  return officeContent[locale];
}
