import { ProductConfig } from '@/types/product-config';

export const veilConfig: ProductConfig = {
  slug: 'veil',
  overview: {
    title: 'Your Private Space. Completely Yours.',
    description: 'Veil is a secure private workspace for Windows that helps you separate work, protect sensitive information, and maintain absolute privacy without compromising your productivity.',
    targetAudience: 'Built for professionals, developers, and privacy-conscious users who need a dedicated, secure environment on their Windows machine.'
  },
  features: [
    {
      title: 'Private Workspace',
      description: 'Create a completely isolated desktop environment that keeps your personal and professional files strictly separated.',
      icon: 'Shield'
    },
    {
      title: 'Fast Switching',
      description: 'Instantly toggle between your main desktop and your Veil workspace with a secure hotkey or shortcut.',
      icon: 'Zap'
    },
    {
      title: 'Window Isolation',
      description: 'Applications running inside Veil cannot be seen, recorded, or intercepted by software running on your main desktop.',
      icon: 'Layout'
    },
    {
      title: 'Lightweight Performance',
      description: 'Built with native Windows APIs, Veil consumes virtually zero background resources when not actively in use.',
      icon: 'Cpu'
    },
    {
      title: 'Secure Environment',
      description: 'Everything inside the Veil workspace is protected, keeping your sensitive documents safe from prying eyes.',
      icon: 'Lock'
    },
    {
      title: 'Productivity Focus',
      description: 'A clean, distraction-free environment that helps you focus deeply on the task at hand.',
      icon: 'Eye'
    }
  ],
  gallery: [
    {
      image: '/images/products/veil/screenshot-1.png',
      title: 'Seamless Transition',
      description: 'Switching into your private workspace is instant and fluid.'
    },
    {
      image: '/images/products/veil/screenshot-2.png',
      title: 'Total Isolation',
      description: 'Keep your sensitive applications hidden from the rest of your system.'
    },
    {
      image: '/images/products/veil/screenshot-3.png',
      title: 'Distraction-Free',
      description: 'Focus solely on what matters most.'
    }
  ],
  highlights: [
    {
      title: 'A Vault for Your Workflow',
      description: 'Veil creates a secure boundary on your PC. Whether you are handling confidential client data, managing secure communications, or simply want a pristine environment free of distractions, Veil provides an impenetrable layer of privacy right on your desktop.',
      image: '/images/products/veil/feature-1.png',
      ctaText: 'Read the Security Whitepaper',
      ctaLink: '#'
    },
    {
      title: 'Zero Compromise on Speed',
      description: 'Unlike virtual machines that drain your battery and slow down your computer, Veil uses native Windows isolation techniques to provide the same level of separation with zero performance overhead. It runs at the speed of your bare metal hardware.',
      image: '/images/products/veil/feature-2.png'
    }
  ],
  specifications: {
    'Platform': 'Windows 10 / 11 (64-bit)',
    'Current Version': '0.9.0 Beta',
    'Release Channel': 'Beta',
    'License': 'Free',
    'Developer': 'AntVerse',
    'Category': 'Privacy & Security',
    'Language Support': 'English',
    'Architecture': 'Native Win32'
  },
  requirements: {
    minimum: {
      os: 'Windows 10 (Build 19041 or later)',
      processor: '1 GHz or faster processor',
      memory: '2 GB RAM',
      graphics: 'DirectX 9 or later',
      storage: '100 MB available space'
    },
    recommended: {
      os: 'Windows 11',
      processor: 'Modern Multi-Core Processor',
      memory: '4 GB RAM',
      graphics: 'DirectX 12 compatible',
      storage: '250 MB available space'
    }
  },
  changelog: [
    {
      version: '0.9.0 Beta',
      date: 'July 2026',
      type: 'Beta',
      changes: [
        'Initial public beta release.',
        'Implemented core window isolation engine.',
        'Added fast-switching hotkeys.',
        'Optimized background resource usage.'
      ]
    }
  ],
  faq: [
    {
      question: 'Is Veil a Virtual Machine?',
      answer: 'No. Veil uses native Windows isolation techniques to create a separate workspace. This means it requires far less RAM and CPU than a traditional Virtual Machine while still providing excellent separation.'
    },
    {
      question: 'Can malware on my main PC access Veil?',
      answer: 'Veil provides application-level and window-level isolation. While it protects against many types of interception (like screen recording or keylogging across desktops), it is not a replacement for a dedicated antivirus if your core OS is compromised.'
    },
    {
      question: 'Is Veil completely free?',
      answer: 'Yes, the current Beta release of Veil is completely free to use.'
    }
  ],
  relatedProducts: [
    {
      name: 'Aether',
      description: 'The Web, Refined. A next-generation Chromium browser.',
      image: '/images/logos/aether.png',
      link: '/products/aether'
    },
    {
      name: 'Academy (DinoX)',
      description: 'Master your skills with interactive learning.',
      image: '/images/logos/dinox.png',
      link: '/products/dinox'
    }
  ],
  cta: {
    title: 'Claim Your Private Space.',
    description: 'Download the Veil Beta today and experience a new level of focus and privacy on your Windows PC.',
    docsUrl: '#',
    releaseNotesUrl: '#'
  }
};
