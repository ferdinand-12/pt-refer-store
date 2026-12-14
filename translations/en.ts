import type { Translations } from "@/types/language";

export const en: Translations = {
  nav: {
    home: "Home",
    packages: "Packages",
    about: "About Us",
    cta: "Get in Touch",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    eyebrow: "Websites · Apps · Design · Networking",
    title: "Ready-to-order digital solutions, from websites to office networks.",
    description:
      "Pick a package or tell us about your custom needs. Clear pricing, a transparent process, and support until it all works.",
    ctaPackages: "View Packages",
    ctaWhatsapp: "Chat on WhatsApp",
    points: ["Clear starting prices", "Fully customizable", "Support after launch"],
  },
  categories: {
    eyebrow: "What We Sell",
    title: "Four services, one partner.",
    description:
      "Need one or all of them? We can deliver them separately or as one integrated solution.",
    viewPackages: "View packages",
  },
  preview: {
    eyebrow: "Popular Packages",
    title: "Start with what most clients choose.",
    viewAll: "View All Packages",
  },
  packages: {
    eyebrow: "Packages & Pricing",
    title: "Choose a package, or design your own.",
    description:
      "Prices shown are starting prices. The final price follows the scope we agree on together.",
    tabsAria: "Package categories",
    startingFrom: "Starting from",
    priceOnRequest: "Contact us for pricing",
    popular: "Most popular",
    duration: "Estimate",
    includes: "Includes",
    order: "Order via WhatsApp",
    custom: "Custom",
    customCardTitle: "Need something else?",
    customCardText:
      "Different scope, features or budget? We’ll put together a custom quote.",
    customCardCta: "Request Custom",
    disclaimer:
      "Prices exclude tax and third-party costs (domain, hosting, hardware, store accounts) unless stated.",
  },
  custom: {
    eyebrow: "Custom Package",
    title: "Tell us what you need, we’ll prepare a quote.",
    description:
      "Fill in this short form. We’ll open WhatsApp with the message already written, you just hit send.",
    name: "Name",
    namePlaceholder: "Your name / business",
    service: "Type of need",
    budget: "Estimated budget",
    deadline: "Target completion",
    deadlinePlaceholder: "e.g. in 2 months",
    details: "Describe your needs",
    detailsPlaceholder:
      "What do you want built, who will use it, and what problem should it solve?",
    serviceOptions: {
      web: "Website development",
      mobile: "Mobile app",
      design: "UI/UX design",
      network: "Networking",
      other: "Combination / not sure yet",
    },
    budgetOptions: [
      "Not sure yet",
      "Under IDR 5 million",
      "IDR 5 – 15 million",
      "IDR 15 – 50 million",
      "Over IDR 50 million",
    ],
    submit: "Send via WhatsApp",
    orEmail: "Prefer email?",
    emailLink: "Send by email",
    required: "Required",
  },
  process: {
    eyebrow: "How to Order",
    title: "From the first chat to a working solution.",
    steps: [
      { title: "Consultation", desc: "Tell us what you need. The first consultation is free." },
      { title: "Quote", desc: "We send a clear written scope, timeline and price." },
      { title: "Approval & deposit", desc: "Once agreed, work starts with a down payment." },
      { title: "Development", desc: "You get regular updates and can give feedback." },
      { title: "Handover", desc: "Launch, documentation and support afterwards." },
    ],
  },
  why: {
    eyebrow: "Why Pt.ReFer",
    title: "Buying tech services shouldn’t be confusing.",
    items: [
      { title: "Clear starting prices", desc: "You know the starting point before you even talk to us." },
      { title: "Customizable", desc: "Packages are just a starting point. We handle special needs." },
      { title: "One partner for everything", desc: "Websites, apps, design and networking without switching vendors." },
      { title: "We stay after launch", desc: "We don’t disappear once the project is done." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions.",
    items: [
      {
        q: "Are the prices on this site final?",
        a: "Package prices are starting prices. The final price depends on scope, number of features and complexity. You always get a written quote before paying.",
      },
      {
        q: "How does payment work?",
        a: "Usually in two stages: a deposit when we start and the balance at handover. Larger projects can use a different schedule.",
      },
      {
        q: "How long does it take?",
        a: "Each package lists an estimate. The exact timeline is set in your quote and depends on how quickly you provide content and feedback.",
      },
      {
        q: "Are revisions included?",
        a: "Yes, the number of revisions is listed in each package. Additional revisions can be discussed as extra work.",
      },
      {
        q: "Can I combine services, like design plus an app?",
        a: "Yes. Choose Custom and tell us what you need, and we’ll put together an integrated package.",
      },
      {
        q: "Is there support after the project ends?",
        a: "Yes. The support period is listed in each package, and ongoing maintenance can be agreed separately.",
      },
    ],
  },
  cta: {
    title: "Ready to start, or still have questions?",
    description: "The first consultation is free. Tell us what you need and we’ll help you pick the right fit.",
    whatsapp: "Chat on WhatsApp",
    email: "Send an Email",
  },
  about: {
    eyebrow: "About Us",
    title: "A technology team that works like a partner, not just a vendor.",
    description:
      "Pt.ReFer is a technology development company helping businesses move forward through websites, mobile apps, UI/UX design and network infrastructure.",
    paragraphs: [
      "We believe technology should adapt to how your business works, not the other way around. That’s why every project starts by understanding how your business actually runs.",
      "We serve individuals up to growing businesses, with clear packages as a starting point and custom options for more specific needs.",
    ],
    valuesTitle: "How we work",
    values: [
      { title: "Honest about scope & price", desc: "What’s included and what isn’t, we write it down clearly." },
      { title: "Communicative", desc: "You always know where your project stands." },
      { title: "Accountable", desc: "We deliver what we promise." },
    ],
    companyLink: "View company profile",
    contactTitle: "Contact",
  },
  philosophy: {
    eyebrow: "Our Philosophy",
    title: "ReFer",
    subtitle: "Refer to God",
    description:
      "Our name reflects the principle behind everything we do: working with integrity, pursuing excellence, and treating every project as if we were doing it for God.",
    highlights: ["Integrity", "Excellence", "Purpose"],
  },
  footer: {
    tagline: "Your Technology Partner",
    pages: "Pages",
    whatWeSell: "Services",
    connect: "Let’s Connect",
    motto: "Refer to God.",
  },
  messages: {
    order:
      "Hello Pt.ReFer, I’m interested in the {package} package ({category}). Could you share more details?",
    generalInquiry: "Hello Pt.ReFer, I’d like to discuss my technology needs.",
    customHeader: "Hello Pt.ReFer, I’d like to request a custom package.",
    labels: {
      name: "Name",
      service: "Need",
      budget: "Budget",
      deadline: "Target completion",
      details: "Details",
    },
    emailSubject: "Custom package request",
  },
  whatsappFloatAria: "Chat on WhatsApp",
};
