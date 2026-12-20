import { availability } from "./availability.ts";
import { experiences } from "./experiences.ts";
import { profile } from "./profile.ts";
import { services } from "./services.ts";
import { site } from "./site.ts";
import { skills } from "./skills.ts";
import { contact } from "./socials.ts";
import { strengths } from "./strengths.ts";

/** ページ1枚分のコンテンツ。英語版は同じ型の `en` を作って HomePage に渡す */
export const ja = { site, profile, services, strengths, experiences, skills, availability, contact };

export type SiteContent = typeof ja;
