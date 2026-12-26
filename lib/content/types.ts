export type World = "chart" | "taquet" | "coquelicot" | "opaza";

export type Figure = { value: string; label: string };

export type Capture = { src: string; alt: string; width: number; height: number; caption?: string };

export type Decision = { title: string; body: string; details?: string[] };

export type CaseStudy = {
  slug: string;
  world: Exclude<World, "chart">;
  name: string;
  subtitle?: string;
  kind: string;
  tagline: string;
  place: string;
  town?: string;
  lonLat?: [number, number];
  year: string;
  status: string;
  liveUrl?: string;
  client: string;
  role: string;
  stack: string[];
  deliverables: string[];
  teaser: string;
  summary: string;
  keyFigures: Figure[];
  context: string[];
  decisions: Decision[];
  figures: Figure[];
  figuresNote?: string;
  outcomes: string[];
  learned: string;
  cover: { desktop: Capture; mobile?: Capture };
  gallery: Capture[];
};

export type Door = { title: string; body: string; cta: string; subject: string };

export type Reference = { name: string; note: string };

export type Experience = {
  org: string;
  where: string;
  when: string;
  role: string;
  body: string;
  refs: Reference[];
};

export type Profile = {
  name: string;
  role: string;
  place: string;
  status: string;
  headline: string;
  stackLine: string;
  intro: string[];
  experienceTitle: string;
  experienceLead: string;
  experience: Experience[];
  otherWork: { name: string; body: string }[];
  education: { title: string; org: string; when: string }[];
  languages: { name: string; level: string }[];
  skills: { group: string; items: string[] }[];
  methodLead: string;
  method: { title: string; body: string }[];
  doors: { hire: Door; build: Door };
  contact: { line: string; note: string };
};
