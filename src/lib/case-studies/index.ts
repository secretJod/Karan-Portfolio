import { hackathonCaseStudies } from "./hackathon";
import { personalCaseStudies } from "./personal";
import type { CaseStudy } from "./types";
import { workCaseStudies } from "./work";

export type { CaseStudy };

export const caseStudies: Record<string, CaseStudy> = {
  ...workCaseStudies,
  ...personalCaseStudies,
  ...hackathonCaseStudies,
};
