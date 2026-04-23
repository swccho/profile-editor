// Non-technical strengths for the About page (“beyond code”)—static copy only.

export type SoftSkill = {
  id: string;
  title: string;
  description: string;
};

export const softSkillItems: SoftSkill[] = [
  {
    id: "ss_problem_solving",
    title: "Problem solving",
    description: "Breaking down complex challenges into manageable solutions.",
  },
  {
    id: "ss_communication",
    title: "Communication",
    description: "Clear, effective communication with teams and clients.",
  },
  {
    id: "ss_time_management",
    title: "Time management",
    description: "Delivering quality work within agreed deadlines.",
  },
  {
    id: "ss_adaptability",
    title: "Adaptability",
    description: "Quick to learn and adopt new technologies when the problem calls for it.",
  },
  {
    id: "ss_collaboration",
    title: "Team collaboration",
    description: "Working effectively in diverse, distributed teams.",
  },
  {
    id: "ss_detail",
    title: "Attention to detail",
    description: "Pixel-aware UI work and careful review of edge cases before release.",
  },
];
