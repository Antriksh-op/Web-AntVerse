import React from 'react';
import { notFound } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import ProductClientView from './ProductClientView';
import DinoXPage from '../dinox/page';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  if (slug === 'dinox') {
    return <DinoXPage />;
  }
  
  const supabase = await createClient();
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();
  
  if (!product) {
    notFound();
  }

  // Check auth and ownership
  const { data: { user } } = await supabase.auth.getUser();
  let hasLicense = false;

  if (user) {
    const { data: license } = await supabase
      .from('user_licenses')
      .select('id')
      .eq('user_id', user.id)
      .eq('product_id', product.id)
      .single();
    
    if (license) hasLicense = true;
  }

  return <ProductClientView product={product} isLoggedIn={!!user} hasLicense={hasLicense} />;
}
