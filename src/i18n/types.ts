import type { LayerId, NavId, ProjectKind } from "@/data/profile";

export type Locale = "vi" | "en";

export type LayerItem = {
  id: LayerId;
  code: string;
  name: string;
  tech: string;
  usedIn: string[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type ProjectItem = {
  id: string;
  name: string;
  url?: string;
  role: string;
  timeline?: string;
  status: string;
  kind: ProjectKind;
  summary: string;
  points: string[];
  stack: string[];
  image?: { src: string; alt: string };
};

export type CertificationItem = {
  code: string;
  name: string;
  issuer: string;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogLocale: string;
  };
  brand: {
    handle: string;
    domain: string;
    fullName: string;
    role: string;
  };
  cv: {
    href: string;
    filename: string;
    shortLabel: string;
    downloadCta: string;
    cardNote: string;
  };
  nav: {
    skipToMain: string;
    mainNavAria: string;
    links: Record<NavId, string>;
    contactCta: string;
    openMenu: string;
    closeMenu: string;
    langGroupAria: string;
    switchToVi: string;
    switchToEn: string;
    themeToLight: string;
    themeToDark: string;
    themeLightTitle: string;
    themeDarkTitle: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    lead: string;
    viewProjectsCta: string;
    facts: { value: string; label: string }[];
    stageTitle: string;
    stageSub: string;
    layersAria: string;
    usedInPrefix: string;
  };
  layers: LayerItem[];
  projects: {
    heading: string;
    headingMuted: string;
    filterAria: string;
    filters: {
      all: string;
      shipped: string;
      design: string;
      academic: string;
    };
    visitLiveCta: string;
    archiveHeading: string;
    opensNewTab: string;
    techStackAria: (projectName: string) => string;
    items: ProjectItem[];
  };
  systems: {
    heading: string;
    headingMuted: string;
    diffCard: {
      title: string;
      body: string;
      comment: string;
      applyBtn: string;
      appliedChip: string;
    };
    hubCard: {
      title: string;
      body: string;
      aria: string;
    };
    pipeCard: {
      title: string;
      body: string;
      commitMsg: string;
      runningChip: string;
      passedChip: string;
    };
  };
  about: {
    statementParts: { text: string; accent?: boolean }[];
    heading: string;
    headingMuted: string;
    p1: string;
    p2: string;
    portraitAlt: string;
    facts: { label: string; value: string }[];
    websiteLabel: string;
    emailLabel: string;
    stackHeading: string;
    groups: SkillGroup[];
  };
  awards: {
    heading: string;
    headingMuted: string;
    items: CertificationItem[];
    stagePhotoAlt: string;
    groupPhotoAlt: string;
  };
  contact: {
    heading: string;
    headingMuted: string;
    locationLine: string;
    directEmailLabel: string;
    copyEmailBtn: string;
    copiedEmailLabel: string;
    mailtoFallbackBtn: string;
    socialsAria: string;
    opensNewTab: string;
    topicLegend: string;
    topics: string[];
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    errors: {
      nameRequired: string;
      emailInvalid: string;
      messageRequired: string;
      summary: (count: number) => string;
    };
    submitBtn: string;
    replyTimeNote: string;
    statusSent: string;
    defaultSubject: string;
    mailBodyName: string;
    mailBodyEmail: string;
  };
  footer: {
    tagline: string;
    navHeading: string;
    resourcesHeading: string;
    trademarkNote: string;
    backToTop: string;
  };
};
