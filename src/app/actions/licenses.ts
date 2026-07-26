'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function claimLicense(productId: string) {
  const supabase = await createClient();

  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: 'You must be logged in to claim a license.' };
  }

  // Check if they already own it
  const { data: existingLicense } = await supabase
    .from('user_licenses')
    .select('*')
    .eq('user_id', user.id)
    .eq('product_id', productId)
    .single();

  if (existingLicense) {
    return { error: 'You already own a license for this product.' };
  }

  // Generate a mock license key
  const randomSegment = () => Math.random().toString(36).substring(2, 6).toUpperCase();
  const licenseKey = `ANTV-${randomSegment()}-${randomSegment()}-${randomSegment()}`;

  const { error: insertError } = await supabase
    .from('user_licenses')
    .insert({
      user_id: user.id,
      product_id: productId,
      license_key: licenseKey,
      status: 'active'
    });

  if (insertError) {
    console.error('Insert error:', insertError);
    return { error: `Failed to claim license: ${insertError.message}` };
  }

  revalidatePath('/dashboard');
  revalidatePath('/products/[slug]', 'page');
  return { success: true, licenseKey };
}
