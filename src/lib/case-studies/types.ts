export type CaseStudy = {
  /** One sentence under the title. */
  tagline: string;
  /** Short factual status, e.g. "Live on App Store and Google Play". */
  status: string;
  /** What Karan did, in one or two sentences. */
  role: string;
  /** Why it exists: two or three sentences. */
  problem: string;
  /** Three or four headline numbers. `value` stays under 12 characters. */
  results: { value: string; label: string }[];
  /** Request/data flow in order, 3-6 steps. `label` stays under 22 characters. */
  architecture: { label: string; detail: string }[];
  /** What was built, 4-6 items. */
  features: { title: string; detail: string }[];
  /** Hard engineering, 3-5 items. */
  challenges: { title: string; problem: string; solution: string }[];
};
