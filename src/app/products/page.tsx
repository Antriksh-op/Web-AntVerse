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
  const { data: products } = await supabase.from('products').select('*').order('created_at', { ascending: true });

  return (
    <div className={styles.productsContainer}>
      <LowPolyBackground />
      <Section className={styles.header}>
        <h1 className={styles.title}>The Ecosystem</h1>
        <p className={styles.subtitle}>Discover the latest tools crafted for performance and elegance.</p>
      </Section>
      
      {/* Pass the data to our cinematic Client Component */}
      <ProductShowcase products={products || []} />
    </div>
  );
}
