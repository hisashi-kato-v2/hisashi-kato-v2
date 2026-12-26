import { achievements } from "./achievements.ts";
import { availability } from "./availability.ts";
import { experiences } from "./experiences.ts";
import { profile } from "./profile.ts";
import { services } from "./services.ts";
import { site } from "./site.ts";
import { skills } from "./skills.ts";
import { contact } from "./socials.ts";

/** 日本語版（/）のコンテンツ */
export const ja = { site, profile, services, achievements, experiences, skills, availability, contact };

export type JaContent = typeof ja;

type Services = JaContent["services"];
type Achievements = JaContent["achievements"];

/** 日本語版と英語版で共通の型。英語版は要約なので、一部の項目を省略できる */
export type SiteContent = Pick<JaContent, "profile" | "skills" | "availability" | "contact"> & {
  site: Omit<JaContent["site"], "sections"> & { sections: Omit<JaContent["site"]["sections"], "experience"> };
  services: Pick<Services, "lead" | "items"> & Partial<Pick<Services, "challenges" | "coverage">>;
  achievements: {
    lead: string;
    linkLabel?: string;
    items: (Omit<Achievements["items"][number], "experienceId"> & { experienceId?: string })[];
  };
};
