import React from 'react';
import Section from '@/components/Section';
import styles from './page.module.css';
import { createClient } from '@/utils/supabase/server';
import ProductShowcase from '@/components/ProductShowcase';
import LowPolyBackground from '@/components/LowPolyBackground';

export const metadata = {
  title: 'Ecosystem | AntVerse',
  description: 'Discover the premium software tools built in the AntVerse ecosystem.',
};

export default async function ProductsPage() {
  const supabase = await createClient();
  const { data: dbProducts } = await supabase.from('products').select('*').order('created_at', { ascending: true });

  const products = dbProducts || [];

  // Inject Flux and Zyrax manually since we can't write to Supabase directly here
  products.push({
    id: 'flux-manual',
    slug: 'flux',
    title: 'Flux',
    tagline: 'Liquid Glass Currency Conversion',
    description: 'Bridge the gap between global fiat and crypto with blazing speed and an obsessively polished interface.',
    tier: 'Free',
    icon_name: 'Zap',
    created_at: new Date().toISOString()
  });

  products.push({
    id: 'zyrax-manual',
    slug: 'zyrax',
    title: 'Zyrax',
    tagline: 'The Ultimate Productivity Launcher',
    description: 'A lightning-fast, floating search bar and AI assistant built directly into your desktop.',
    tier: 'Standard',
    icon_name: 'Zap',
    created_at: new Date().toISOString()
  });

  products.push({
    id: 'qrio-manual',
    slug: 'qrio',
    title: 'Qrio',
    tagline: 'Scan the world. Create your code.',
    description: 'A modern, desktop-first QR Code generator, customization studio, and reader for Windows. 100% offline, zero cloud tracking, and free forever.',
    tier: 'Free',
    icon_name: 'Zap',
    created_at: new Date().toISOString()
  });

  return (
    <div className={styles.productsContainer}>
      <LowPolyBackground />
      <Section className={styles.header}>
        <h1 className={styles.title}>The Ecosystem</h1>
        <p className={styles.subtitle}>Discover the latest tools crafted for performance and elegance.</p>
      </Section>
      
      {/* Pass the data to our cinematic Client Component */}
      <ProductShowcase products={products} />
    </div>
  );
}
