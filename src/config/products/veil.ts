import { ProductConfig } from '@/types/product-config';

export const veilConfig: ProductConfig = {
  slug: 'veil',
  overview: {
    title: 'Absolute Privacy.',
    description: 'Veil is a next-generation VPN and privacy client designed to keep your digital life completely secure. With military-grade encryption and zero-knowledge architecture.',
    targetAudience: 'For individuals and teams who prioritize security above all else.'
  },
  // Placeholder features just to demonstrate the layout works for Veil too
  features: [
    {
      title: 'Military-Grade Encryption',
      description: 'AES-256 bit encryption ensures your traffic is completely unreadable.',
      icon: 'Shield'
    }
  ],
  cta: {
    title: 'Secure Your Digital Life.',
    description: 'Join thousands of users who trust Veil with their privacy.',
    docsUrl: '#'
  }
};
