import { AcademyConfig } from '@/types/academy-config';

export const academyConfig: AcademyConfig = {
  hero: {
    title: 'Academy',
    subtitle: 'Learn. Build. Evolve.',
    description: 'Discover interactive learning experiences, software education, practical projects, and future technologies—all within the AntVerse ecosystem.',
    primaryCta: {
      text: 'Explore Learning',
      link: '#categories'
    },
    secondaryCta: {
      text: 'Browse Platforms',
      link: '#platforms'
    }
  },
  platforms: [
    {
      name: 'DinoX',
      description: 'The interactive masterclass for Dinosaur evolution and beyond. Build your foundational knowledge through engaging, gamified modules.',
      logo: '/images/logos/dinox.png',
      category: 'Interactive Learning',
      status: 'Live',
      ctaText: 'Enter DinoX',
      link: '/products/dinox'
    }
  ],
  categories: [
    {
      icon: 'Terminal',
      title: 'Programming',
      description: 'Master core languages, algorithms, and software engineering principles.',
      link: '#'
    },
    {
      icon: 'Cpu',
      title: 'Artificial Intelligence',
      description: 'Explore neural networks, machine learning, and generative AI systems.',
      link: '#'
    },
    {
      icon: 'Shield',
      title: 'Cybersecurity',
      description: 'Learn ethical hacking, network defense, and cryptography.',
      link: '#'
    },
    {
      icon: 'Globe',
      title: 'Web Development',
      description: 'Build modern, responsive, and scalable web applications.',
      link: '#'
    },
    {
      icon: 'Monitor',
      title: 'Desktop Development',
      description: 'Create native and cross-platform desktop experiences.',
      link: '#'
    },
    {
      icon: 'Cpu',
      title: 'Electronics',
      description: 'Understand circuit design, microcontrollers, and IoT.',
      link: '#'
    },
    {
      icon: 'Database',
      title: 'Hardware & Systems',
      description: 'Dive deep into computer architecture and low-level programming.',
      link: '#'
    },
    {
      icon: 'TerminalSquare',
      title: 'Linux & OS',
      description: 'Master the command line, kernel modules, and system administration.',
      link: '#'
    }
  ],
  courses: [
    {
      thumbnail: '/images/academy/courses/course-1.jpg',
      title: 'Advanced React & Next.js Ecosystem',
      instructor: 'AntVerse Core Team',
      difficulty: 'Advanced',
      duration: '40 Hours',
      category: 'Web Development',
      status: 'Enrolling',
      ctaText: 'View Course',
      link: '#'
    },
    {
      thumbnail: '/images/academy/courses/course-2.jpg',
      title: 'Practical Ethical Hacking',
      instructor: 'Security Lab',
      difficulty: 'Intermediate',
      duration: '25 Hours',
      category: 'Cybersecurity',
      status: 'Coming Soon',
      ctaText: 'Join Waitlist',
      link: '#'
    },
    {
      thumbnail: '/images/academy/courses/course-3.jpg',
      title: 'AI Integration for Software Engineers',
      instructor: 'AntVerse AI',
      difficulty: 'Intermediate',
      duration: '15 Hours',
      category: 'Artificial Intelligence',
      status: 'Available',
      ctaText: 'Start Learning',
      link: '#'
    }
  ],
  paths: [
    {
      title: 'Full-Stack Developer',
      description: 'Master both frontend and backend technologies to build complete software solutions.',
      estimatedTime: '6 Months',
      difficulty: 'Intermediate',
      modules: 12,
      ctaText: 'View Path',
      link: '#'
    },
    {
      title: 'Cybersecurity Specialist',
      description: 'A complete roadmap from network basics to advanced penetration testing.',
      estimatedTime: '8 Months',
      difficulty: 'Advanced',
      modules: 15,
      ctaText: 'View Path',
      link: '#'
    },
    {
      title: 'AI Engineer',
      description: 'Learn to train, deploy, and integrate machine learning models.',
      estimatedTime: '5 Months',
      difficulty: 'Advanced',
      modules: 10,
      ctaText: 'View Path',
      link: '#'
    }
  ],
  challenges: [
    {
      title: 'Build a Zero-Knowledge API',
      difficulty: 'Hard',
      description: 'Implement a secure, zero-knowledge proof authentication system from scratch.',
      reward: '500 XP & Crypto Badge',
      status: 'Active',
      ctaText: 'Join Challenge',
      link: '#'
    },
    {
      title: 'Optimize the Render Tree',
      difficulty: 'Medium',
      description: 'Take a messy React codebase and optimize it to achieve 60fps rendering.',
      reward: '250 XP',
      status: 'Active',
      ctaText: 'Join Challenge',
      link: '#'
    }
  ],
  certifications: [
    {
      title: 'AntVerse Certified Engineer (ACE)',
      description: 'The premier certification for full-stack developers in the AntVerse ecosystem.',
      requirements: ['Complete 5 core modules', 'Pass the 4-hour practical exam', 'Contribute to an open-source project'],
      platform: 'Academy Global',
      difficulty: 'Expert',
      badgeImage: '/images/academy/badges/ace.png',
      ctaText: 'Learn More',
      link: '#'
    },
    {
      title: 'DinoX Paleontology Master',
      description: 'Official certification for completing the entire DinoX learning track.',
      requirements: ['Complete all DinoX eras', 'Score 90%+ on final quiz'],
      platform: 'DinoX',
      difficulty: 'Intermediate',
      badgeImage: '/images/academy/badges/dinox-master.png',
      ctaText: 'View Requirements',
      link: '/products/dinox'
    }
  ],
  statistics: [
    { label: 'Active Students', value: '12', suffix: 'K+' },
    { label: 'Interactive Courses', value: '45', suffix: '+' },
    { label: 'Learning Hours', value: '1.2', suffix: 'M' },
    { label: 'Certifications Issued', value: '3,400', suffix: '+' }
  ],
  community: {
    title: 'Learn Together',
    description: 'Education is better when it is shared. Join the AntVerse community to participate in study groups, attend live events, and collaborate on open-source projects.',
    forumsLink: '#',
    discordLink: '#',
    eventsLink: '#'
  },
  futureTech: [
    {
      title: 'Quantum Computing',
      description: 'Exploring qubit architecture, quantum algorithms, and future cryptographic implications.',
      icon: 'Atom'
    },
    {
      title: 'Brain-Computer Interfaces',
      description: 'Bridging the gap between neural activity and digital input systems.',
      icon: 'Brain'
    },
    {
      title: 'Autonomous Robotics',
      description: 'Building software that allows machines to navigate and understand the physical world.',
      icon: 'Bot'
    }
  ],
  faq: [
    {
      question: 'Is AntVerse Academy free?',
      answer: 'The Academy features a mix of free open-source material and premium locked courses. If you have an AntVerse Subscription, you automatically get access to all premium learning paths.'
    },
    {
      question: 'Are the certifications recognized?',
      answer: 'Our certifications are rigorous and industry-aligned. While we are a private ecosystem, our practical exams hold significant weight for employers looking for proven, hands-on engineering skills.'
    },
    {
      question: 'Do I need prior coding experience?',
      answer: 'Not at all! We have dedicated Beginner learning paths that assume zero prior knowledge. You can start with basic logic and work your way up to advanced architecture.'
    }
  ],
  cta: {
    title: 'Start Your Learning Journey',
    primaryText: 'Explore Academy',
    primaryLink: '#',
    secondaryText: 'Join DinoX',
    secondaryLink: '/products/dinox'
  }
};
