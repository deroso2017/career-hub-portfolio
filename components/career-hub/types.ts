import { ComponentType, SVGProps } from "react";

export type Lang = "de" | "en";

export type Session = {
  isAdmin: boolean;
} | null;

export type Cert = {
  file: string;
  title: string;
  icon: string;
  category: string;
};

export type ProjectItem = {
  title: string;
  date: string;
  tech_stack: string;
  desc: string;
  link?: string;
};

export const NAV_IDS = [
  "profile",
  "skills",
  "cv",
  "certifications",
  "projects",
  "contact",
] as const;

export type NavId = (typeof NAV_IDS)[number];

export interface ProfileTranslations {
  prof_sub_title?: string;
  prof_location?: string;
  kpi_exp_val?: string;
  kpi_exp_lbl?: string;
  kpi_ihk_val?: string;
  kpi_ihk_lbl?: string;
  kpi_math_val?: string;
  kpi_math_lbl?: string;
  kpi_aws_val?: string;
  kpi_aws_lbl?: string;
  prof_pitch_title?: string;
  prof_pitch_body?: string;
  section_cv_overview?: string;
  tab_exp?: string;
  tab_edu?: string;
  tab_skills?: string;
  exp_content?: string;
  edu_content?: string;
  skills_tech_head?: string;
  skills_tech_body?: string;
  skills_soft_head?: string;
  skills_soft_body?: string;
  sidebar_head?: string;
  sidebar_facts?: string;
  sidebar_fact_nat?: string;
  sidebar_fact_lic?: string;
  sidebar_lang_head?: string;
  sidebar_lang_body?: string;
  sidebar_stack_head?: string;
  footer_tip?: string;
}

type IconComponent = ComponentType<
  SVGProps<SVGSVGElement> & {
    size?: number | string;
    strokeWidth?: number | string;
  }
>;

export interface SkillsTranslations {
  skills_title?: string;
  skills_subtitle?: string;
  skills_tab_fe?: string;
  skills_tab_be?: string;
  skills_tab_cloud?: string;
  skills_tab_other?: string;
  skills_prog_title?: string;
  skills_focus_title?: string;
  skills_fe_card_title?: string;
  skills_fe_card_desc?: string;
  skills_be_card_title?: string;
  skills_be_card_desc?: string;
  skills_cloud_card_title?: string;
  skills_cloud_card_desc?: string;
  skills_other_card_title?: string;
  skills_other_card_desc?: string;
  footer_tip?: string;
}

export interface ChannelItem {
  id: string;
  icon: IconComponent;
  label: string;
  value: string;
  description: string;
  cta: string;
  href: string;
  accent: {
    glow: string;
    border: string;
    iconBox: string;
    pill: string;
    cta: string;
  };
}
