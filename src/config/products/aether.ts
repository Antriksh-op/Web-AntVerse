import { ProductConfig } from '@/types/product-config';

export const aetherConfig: ProductConfig = {
  slug: 'aether',
  overview: {
    title: 'Clean, AI, Refined, Privacy.',
    description: 'A next-generation browser built on the principles of speed, privacy, and AI.',
    targetAudience: 'Built for modern professionals, developers, and power users who demand more from their daily workflow.'
  },
  features: [
    {
      title: 'Dark and Light Mode',
      description: 'Built on a heavily optimized Chromium core, Aether launches instantly and renders complex web apps without breaking a sweat.',
      icon: 'Zap'
    },
    {
      title: 'Privacy First',
      description: 'Advanced tracker blocking and fingerprinting protection enabled by default. Your data never leaves your device.',
      icon: 'Shield'
    },
    {
      title: 'Cleanest Browser',
      description: 'A gorgeous, minimalist UI that fades into the background so you can focus on the content that matters.',
      icon: 'Eye'
    },
    {
      title: 'Aether AI (Powered by Gemini API Key)',
      description: 'Highlight text to summarize, translate, or explain. AI is built directly into the browser engine, not as a clunky extension.',
      icon: 'Sparkles'
    },
    {
      title: 'Pretty Advanced',
      description: 'Organize your tabs into distinct workspaces for work, personal, and research. Switch contexts instantly.',
      icon: 'Layout'
    },
    {
      title: 'Ecosystem Focused',
      description: 'Seamlessly sync your bookmarks, history, and passwords across all your devices with end-to-end encryption.',
      icon: 'Globe'
    }
  ],
  gallery: [
    {
      image: '/images/products/aether/light-mode.png',
      compareImage: '/images/products/aether/dark-mode.png',
      aspectRatio: '1024/680',
      title: 'Light and Dark Mode',
      description: 'Aether adapts to your environment. Switch effortlessly between a crisp, clean Light Mode and a refined, eye-friendly Dark Mode — beautifully crafted for every time of day.'
    },
    {
      image: '/images/products/aether/ai-light.png',
      compareImage: '/images/products/aether/ai-dark.png',
      aspectRatio: '401/773',
      width: '260px',
      title: 'Aether AI',
      description: 'Your AI co-pilot is always a click away. Powered by the Google Gemini API, Aether AI answers questions, summarizes pages, and helps you think — all without leaving your browser.'
    }
  ],
  highlights: [
    {
      title: 'Customizable Bookmarks',
      description: "Organize your digital life with unprecedented flexibility. Aether's advanced bookmarking system lets you tag, categorize, and visually arrange your favorite sites. Never lose track of an important resource again with intelligent search and customizable folders.",
      image: '/images/products/aether/bookmarks-light.png',
      compareImage: '/images/products/aether/bookmarks-dark.png',
      aspectRatio: '888/799'
    },
    {
      title: 'Aether AI',
      description: "Powered by the Google Gemini API, Aether AI is seamlessly integrated directly into your browsing experience. Say goodbye to constantly switching tabs to ask ChatGPT questions—get lightning-fast summaries, translations, and deep explanations right where you need them.",
      image: '/images/products/aether/ai-globe.png',
      aspectRatio: '1024/682'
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
    'Current Version': 'Under Development',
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
