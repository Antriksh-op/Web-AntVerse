'use server';

import { createClient } from '@/utils/supabase/server';

export async function submitContactQuery(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const query = formData.get('message') as string;

  if (!name || !email || !query) {
    return { success: false, error: 'Name, email, and query are required.' };
  }

  const supabase = await createClient();

  const { error } = await supabase.from('contact_queries').insert([
    {
      name,
      email,
      phone: phone || null,
      query,
    }
  ]);

  if (error) {
    console.error('Error submitting contact query:', error);
    return { success: false, error: 'Failed to submit query. Please try again later.' };
  }

  return { success: true };
}
