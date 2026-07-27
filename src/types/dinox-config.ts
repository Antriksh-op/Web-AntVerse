export interface DinoXConfig {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    primaryCta: { text: string; link: string };
    secondaryCta: { text: string; link: string };
  };
  universes: {
    name: string;
    description: string;
    logo: string;
    difficulty: string;
    missionCount: string;
    color?: string;
    estimatedHours: number;
    status: string;
    ctaText: string;
    link: string;
  }[];
  features: {
    icon: string;
    title: string;
    description: string;
  }[];
  progress: {
    title: string;
    description: string;
    metrics: { label: string; value: string }[];
  };
  learningJourney: {
    step: number;
    title: string;
    description: string;
  }[];
  miniGames: {
    title: string;
    description: string;
    icon: string;
  }[];
  community: {
    title: string;
    description: string;
    features: string[];
  };
  sandbox: {
    title: string;
    description: string;
    features: string[];
  };
  achievements: {
    title: string;
    description: string;
    icon: string;
  }[];
  missions: {
    title: string;
    description: string;
    reward: string;
  }[];
  futureRoadmap: {
    title: string;
    description: string;
    icon: string;
  }[];
}
