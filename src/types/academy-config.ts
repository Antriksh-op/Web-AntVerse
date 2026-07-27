export interface AcademyConfig {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    primaryCta: {
      text: string;
      link: string;
    };
    secondaryCta: {
      text: string;
      link: string;
    };
  };
  platforms?: {
    name: string;
    description: string;
    logo: string;
    category: string;
    status: string;
    ctaText: string;
    link: string;
  }[];
  categories?: {
    icon: string;
    title: string;
    description: string;
    backgroundImage?: string;
    link: string;
  }[];
  courses?: {
    thumbnail: string;
    title: string;
    instructor: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
    duration: string;
    category: string;
    status: string;
    ctaText: string;
    link: string;
  }[];
  paths?: {
    title: string;
    description: string;
    estimatedTime: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    modules: number;
    ctaText: string;
    link: string;
  }[];
  challenges?: {
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
    description: string;
    reward: string;
    status: 'Active' | 'Upcoming' | 'Completed';
    ctaText: string;
    link: string;
  }[];
  certifications?: {
    title: string;
    description: string;
    requirements: string[];
    platform: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
    badgeImage: string;
    ctaText: string;
    link: string;
  }[];
  statistics?: {
    label: string;
    value: string;
    suffix?: string;
  }[];
  community?: {
    title: string;
    description: string;
    forumsLink?: string;
    studyGroupsLink?: string;
    eventsLink?: string;
    discordLink?: string;
  };
  futureTech?: {
    title: string;
    description: string;
    icon: string;
  }[];
  faq?: {
    question: string;
    answer: string;
  }[];
  cta: {
    title: string;
    primaryText: string;
    primaryLink: string;
    secondaryText: string;
    secondaryLink: string;
  };
}
