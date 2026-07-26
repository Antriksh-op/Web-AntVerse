import { ProductConfig } from '@/types/product-config';

export const aetherConfig: ProductConfig = {
  slug: 'aether',
  overview: {
    title: 'The Web, Refined.',
    description: 'Aether is a next-generation Chromium browser that combines AI, privacy, speed, productivity, and modern design into one seamless browsing experience. We stripped away the clutter and built a browser that respects your focus and your time.',
    targetAudience: 'Built for modern professionals, developers, and power users who demand more from their daily workflow.'
  },
  features: [
    {
      title: 'Lightning Fast',
      description: 'Built on a heavily optimized Chromium core, Aether launches instantly and renders complex web apps without breaking a sweat.',
      icon: 'Zap'
    },
    {
      title: 'Bank-Grade Privacy',
      description: 'Advanced tracker blocking and fingerprinting protection enabled by default. Your data never leaves your device.',
      icon: 'Shield'
    },
    {
      title: 'Distraction-Free',
      description: 'A gorgeous, minimalist UI that fades into the background so you can focus on the content that matters.',
      icon: 'Eye'
    },
    {
      title: 'Native AI Integration',
      description: 'Highlight text to summarize, translate, or explain. AI is built directly into the browser engine, not as a clunky extension.',
      icon: 'Sparkles'
    },
    {
      title: 'Advanced Workspaces',
      description: 'Organize your tabs into distinct workspaces for work, personal, and research. Switch contexts instantly.',
      icon: 'Layout'
    },
    {
      title: 'Global Sync',
      description: 'Seamlessly sync your bookmarks, history, and passwords across all your devices with end-to-end encryption.',
      icon: 'Globe'
    }
  ],
  gallery: [
    {
      image: '/images/products/aether/screenshot-1.png',
      title: 'Minimalist Interface',
      description: 'A clean, distraction-free design that lets your content shine.'
    },
    {
      image: '/images/products/aether/screenshot-2.png',
      title: 'AI Command Center',
      description: 'Access powerful AI tools instantly with a simple keyboard shortcut.'
    },
    {
      image: '/images/products/aether/screenshot-3.png',
      title: 'Workspaces in Action',
      description: 'Keep your personal and professional life separated but easily accessible.'
    }
  ],
  highlights: [
    {
      title: 'Browse at the Speed of Thought',
      description: 'We rebuilt the rendering pipeline to prioritize active tabs and aggressively suspend inactive ones. The result is a browser that uses 40% less RAM than traditional Chromium browsers while feeling twice as fast. Whether you have 5 tabs or 500, Aether stays responsive.',
      image: '/images/products/aether/feature-1.png',
      ctaText: 'Read the Performance Benchmark',
      ctaLink: '#'
    },
    {
      title: 'Your Personal AI Assistant',
      description: 'No more switching tabs to ask ChatGPT a question. Aether integrates a powerful, privacy-preserving AI directly into the browser. Highlight any text to get instant summaries, translations, or code explanations right on the page you are reading.',
      image: '/images/products/aether/feature-2.png'
    }
  ],
  specifications: {
    'Platform': 'Windows 11 / 10 (64-bit)',
    'Engine': 'Chromium',
    'Rendering Engine': 'Blink',
    'AI Support': 'Built-in (Local + Cloud hybrid)',
    'Extension Support': 'Full Chrome Web Store compatibility',
    'Sync': 'End-to-end encrypted AntVerse Sync',
    'License': 'Paid Individual or Subscription',
    'Developer': 'AntVerse',
    'Current Version': '1.2.0',
    'Release Channel': 'Stable'
  },
  requirements: {
    minimum: {
      os: 'Windows 10 (64-bit)',
      processor: 'Intel Core i3 or AMD equivalent',
      memory: '4 GB RAM',
      graphics: 'DirectX 9 compatible',
      storage: '500 MB available space'
    },
    recommended: {
      os: 'Windows 11',
      processor: 'Intel Core i5 / AMD Ryzen 5 or better',
      memory: '8 GB RAM or higher',
      graphics: 'DirectX 12 compatible for hardware acceleration',
      storage: '1 GB SSD space'
    }
  },
  changelog: [
    {
      version: '1.2.0',
      date: 'July 2026',
      type: 'Major',
      changes: [
        'Introduced Native AI sidebar for instant queries.',
        'Improved RAM usage by 15% through aggressive background tab suspension.',
        'Added new glassmorphism UI themes.'
      ]
    },
    {
      version: '1.1.5',
      date: 'June 2026',
      type: 'Patch',
      changes: [
        'Fixed an issue with Chrome Web Store extension installation.',
        'Improved startup speed on older HDDs.',
        'Security patches for Chromium upstream.'
      ]
    }
  ],
  faq: [
    {
      question: 'Can I install my existing Chrome extensions?',
      answer: 'Yes! Aether is fully compatible with the Chrome Web Store. You can install all your favorite extensions with a single click.'
    },
    {
      question: 'Is my browsing data private?',
      answer: 'Absolutely. We do not track your browsing history. Our built-in tracker blocker prevents third-party scripts from following you across the web, and our sync engine uses zero-knowledge end-to-end encryption.'
    },
    {
      question: 'Do I need a subscription to use the AI features?',
      answer: 'Basic AI features are included with the standalone license. Pro and Deluxe subscribers get extended limits and access to more powerful AI models.'
    }
  ],
  relatedProducts: [
    {
      name: 'Veil',
      description: 'Next-generation privacy and VPN client.',
      image: '/images/logos/veil.png',
      link: '/products/veil'
    }
  ],
  cta: {
    title: 'Experience the Web, Refined.',
    description: 'Join thousands of power users who have already upgraded their browsing experience. Get your license today and take back control of your workflow.',
    docsUrl: '#',
    releaseNotesUrl: '#'
  }
};
