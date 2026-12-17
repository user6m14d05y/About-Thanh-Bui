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
  summary: string;
  items: string[];
};

export type ProjectMockKind = "tech-blog" | "camera-store";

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
  mock?: ProjectMockKind;
};

export type CertificationItem = {
  code: string;
  name: string;
  issuer: string;
};

export type MetricItem = {
  value: string;
  label: string;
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
    statusBadge: string;
    headline: string;
    introPrefix: string;
    summary: string;
    facts: { label: string; value: string }[];
    viewProjectsCta: string;
    diagramTitle: string;
    diagramHint: string;
    layersAria: string;
    usedInPrefix: string;
  };
  layers: LayerItem[];
  about: {
    title: string;
    p1: string;
    p2: string;
    portraitAlt: string;
    metrics: MetricItem[];
    facts: { label: string; value: string }[];
    websiteLabel: string;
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
    filterAria: string;
    filters: {
      all: string;
      shipped: string;
      design: string;
      academic: string;
    };
    visitLiveCta: string;
    academicHeading: string;
    opensNewTab: string;
    techStackAria: (projectName: string) => string;
    mocks: {
      techBlogAria: string;
      techBlogTag: string;
      techBlogHeadline: string;
      techBlogMetric1: string;
      techBlogMetric2: string;
      techBlogMigration: string;
      techBlogPipeline: string;
      cameraAria: string;
      cameraTag: string;
      cameraHeadline: string;
      cameraCategories: string[];
      cameraItems: { name: string; spec: string; badge: string }[];
    };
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
