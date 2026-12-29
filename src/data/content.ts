import portfolioDetails from "../../portfolio-details.json"

export type SkillCategory = keyof typeof portfolioDetails.skills

export const SKILLS_DATA = portfolioDetails.skills
export const EXPERIENCE_DATA = portfolioDetails.experience
export const PROJECTS_DATA = portfolioDetails.projects
export const EDUCATION_DATA = portfolioDetails.education
export const ABOUT_CONTENT = portfolioDetails.about
