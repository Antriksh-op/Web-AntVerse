import { DinoXConfig } from '@/types/dinox-config';

export const dinoxConfig: DinoXConfig = {
  hero: {
    title: 'DinoX',
    subtitle: 'The Interactive Coding Adventure.',
    description: 'Teach by building. Teach visually. Teach interactively. Learn programming through gamification, exploration, and practical projects. Choose your universe, hatch your Dino, and start building.',
    primaryCta: { text: 'Start Playing', link: '#' },
    secondaryCta: { text: 'Explore Universes', link: '#universes' }
  },
  universes: [
    {
      name: 'Python Universe',
      description: 'Master logic, data structures, and automation with the most versatile language.',
      logo: '/images/academy/universes/python.png',
      difficulty: 'Beginner to Advanced',
      missionCount: '400 Missions in 4 Worlds',
      color: 'rgba(255, 50, 50, 0.2)',
      estimatedHours: 20,
      status: 'Live',
      ctaText: 'Enter Universe',
      link: '#'
    },
    {
      name: 'HTML & CSS Universe',
      description: 'The foundation of the web. Build beautiful, responsive layouts from scratch.',
      logo: '/images/academy/universes/html.png',
      difficulty: 'Beginner Friendly',
      missionCount: '100 Missions in 2 Worlds',
      color: 'rgba(255, 200, 50, 0.2)',
      estimatedHours: 15,
      status: 'Live',
      ctaText: 'Enter Universe',
      link: '#'
    },
    {
      name: 'JavaScript Galaxy',
      description: 'Bring the web to life with interactivity, DOM manipulation, and dynamic events.',
      logo: '/images/academy/universes/js.png',
      difficulty: 'Beginner to Advanced',
      missionCount: '200 Missions in 4 Worlds',
      color: 'rgba(50, 255, 50, 0.2)',
      estimatedHours: 25,
      status: 'Live',
      ctaText: 'Enter Universe',
      link: '#'
    }
  ],
  features: [
    {
      icon: 'Gamepad2',
      title: 'My Dino',
      description: 'Every learner owns a companion dinosaur. Feed it, train it, and watch it evolve as you level up.'
    },
    {
      icon: 'Coins',
      title: 'DinoCoins',
      description: 'Earn virtual currency by completing missions. Use coins to unlock custom skins and future rewards.'
    },
    {
      icon: 'Swords',
      title: 'Mini Games',
      description: 'Test your knowledge with fast-paced memory, logic, and speed-coding mini games.'
    },
    {
      icon: 'Target',
      title: 'Missions',
      description: 'No boring lectures. Just practical, project-based missions that unlock new areas of the map.'
    }
  ],
  progress: {
    title: 'Your Progression System',
    description: 'Every line of code you write earns you XP. Level up to unlock new universes, advanced missions, and rare achievements.',
    metrics: [
      { label: 'Current Level', value: '42' },
      { label: 'Total XP', value: '15,400' },
      { label: 'DinoCoins', value: '1,250' },
      { label: 'Day Streak', value: '14' }
    ]
  },
  learningJourney: [
    { step: 1, title: 'Choose Universe', description: 'Pick your starting technology.' },
    { step: 2, title: 'Meet Your Dino', description: 'Hatch your personalized companion.' },
    { step: 3, title: 'Complete Missions', description: 'Learn by building small projects.' },
    { step: 4, title: 'Earn XP & Coins', description: 'Get rewarded for your progress.' },
    { step: 5, title: 'Master the Universe', description: 'Unlock the final boss challenge.' }
  ],
  miniGames: [
    { title: 'The Dino Flappy Game', description: 'Guide your flying Dino through pillars of code by typing the correct syntax to stay airborne.', icon: 'Keyboard' },
    { title: 'Match the Cards', description: 'Flip the stone tablets to match prehistoric symbols with their corresponding code logic pairs.', icon: 'Puzzle' },
    { title: 'The Dino Runner', description: 'Run through the desert dodging obstacles in a reimagined Dino runner. Answer coding quizzes to sprint faster!', icon: 'Zap' }
  ],
  community: {
    title: 'Learn with Friends',
    description: 'Create coding guilds, tackle massive co-op projects, and compete on global leaderboards. Because surviving the prehistoric code wilderness is better together.',
    features: ['Guild Wars', 'Co-op Boss Missions', 'Global Leaderboards', 'Live Code Duels']
  },
  sandbox: {
    title: 'Sandbox Mode',
    description: 'A completely free playground to experiment. Write code, test ideas, and break things without consequences.',
    features: ['Live Preview', 'Unlimited Code', 'Save Projects', 'Share with Friends']
  },
  achievements: [
    { title: 'First Blood', description: 'Complete your first mission.', icon: 'Medal' },
    { title: 'Bug Squasher', description: 'Fix 10 syntax errors without hints.', icon: 'Bug' },
    { title: 'Speed Demon', description: 'Complete a typing mini-game in under 30 seconds.', icon: 'Zap' }
  ],
  missions: [
    { title: 'The First Roar', description: 'Wake your Dino companion and begin your very first expedition into the Python Universe.', reward: '' },
    { title: 'Build Your First Camp', description: 'Design your own prehistoric campsite while discovering the foundations of HTML & CSS.', reward: '' },
    { title: 'Activate the Space Beacon', description: 'Power an ancient beacon and unlock your first journey through the JavaScript Galaxy.', reward: '' }
  ],
  futureRoadmap: [
    { title: 'AI Mentor', description: 'Get instant, personalized help from an AI assistant when you are stuck.', icon: 'Bot' },
    { title: 'Electronics Labs', description: 'Connect real hardware like Arduinos to your DinoX account.', icon: 'Cpu' },
    { title: 'VR Learning', description: 'Step inside the code with immersive virtual reality environments.', icon: 'Glasses' }
  ]
};
