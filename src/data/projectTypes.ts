export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: { en: string; id: string };
  overview: { en: string; id: string };
  context: { en: string; id: string };
  individualRole: { en: string[]; id: string[] };
  technologies: string[];
  keyContributions: { en: string[]; id: string[] };
  challengesAndSolutions: {
    challenge: { en: string; id: string };
    solution: { en: string; id: string };
  }[];
  githubUrl?: string;
  liveUrl?: string;
  pressUrl?: string;
  pressSource?: string;
  image?: string;
  stats?: { label: { en: string; id: string }; value: string }[];
  architecturalNote: { en: string; id: string };
}
