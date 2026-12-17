import type { LayerId, NavId, ProjectKind } from "@/data/profile";

export type Locale = "vi" | "en";

export type LayerItem = {
  id: LayerId;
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
  role?: string;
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
    name: string;
    nickname: string;
    fullName: string;
    role: string;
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
    summary: string;
    locationLabel: string;
    locationValue: string;
    goalLabel: string;
    goalValue: string;
    viewProjectsCta: string;
    contactCta: string;
    diagramTitle: string;
    diagramHintDesktop: string;
    diagramHintMobile: string;
    layersAria: string;
    usedInPrefix: string;
  };
  layers: LayerItem[];
  about: {
    title: string;
    p1: string;
    p2: string;
    portraitAlt: string;
    facts: { label: string; value: string }[];
    emailLabel: string;
  };
  skills: {
    title: string;
    lead: string;
    groups: SkillGroup[];
  };
  projects: {
    title: string;
    lead: string;
    designHeading: string;
    academicHeading: string;
    opensNewTab: string;
    techStackAria: (projectName: string) => string;
    items: ProjectItem[];
  };
  awards: {
    title: string;
    lead: string;
    items: CertificationItem[];
    stagePhotoAlt: string;
    groupPhotoAlt: string;
  };
  contact: {
    title: string;
    lead: string;
    locationLine: string;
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
    submitBtn: string;
    statusSent: string;
    defaultSubject: string;
    mailBodyName: string;
    mailBodyEmail: string;
  };
  footer: {
    backToTop: string;
  };
};
