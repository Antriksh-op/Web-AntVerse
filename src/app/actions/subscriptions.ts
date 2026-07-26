'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function subscribeTier(tier: string) {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: 'You must be logged in to subscribe.' };
  }

  // Check if they already have an active subscription
  const { data: existingSub } = await supabase
    .from('user_subscriptions')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (existingSub) {
    // Upgrade/Downgrade path
    const { error: updateError } = await supabase
      .from('user_subscriptions')
      .update({ tier, updated_at: new Date().toISOString() })
      .eq('id', existingSub.id);
      
    if (updateError) {
      console.error('Update error:', updateError);
      return { error: `Failed to update subscription: ${updateError.message}` };
    }
  } else {
    // New subscription
    const { error: insertError } = await supabase
      .from('user_subscriptions')
      .insert({
        user_id: user.id,
        tier,
        status: 'active'
      });

    if (insertError) {
      console.error('Insert error:', insertError);
      return { error: `Failed to subscribe: ${insertError.message}` };
    }
  }

  revalidatePath('/dashboard');
  revalidatePath('/subscriptions');
  return { success: true };
}
