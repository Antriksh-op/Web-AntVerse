'use client';

import React, { useState } from 'react';
import { subscribeTier } from '@/app/actions/subscriptions';
import MagneticButton from '@/components/MagneticButton';
import { useRouter } from 'next/navigation';
import UpiCheckoutModal from '@/components/UpiCheckoutModal';
import { createClient } from '@/utils/supabase/client';

export default function SubscribeButton({ tier, priceNum, label }: { tier: string, priceNum: number, label?: string }) {
  const [modalOpen, setModalOpen] = useState(false);
  const router = useRouter();

  const handleSubscribeClick = async () => {
    // Check if logged in first before opening modal
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push('/account');
      return;
    }
    
    setModalOpen(true);
  };

  const executeSubscription = async () => {
    const result = await subscribeTier(tier);

    if (result.error) {
      alert(result.error);
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <>
      <div onClick={handleSubscribeClick} style={{ width: '100%', cursor: 'pointer' }}>
        <MagneticButton variant="primary" style={{ width: '100%', padding: '1rem' }}>
          {label || 'Subscribe Now'}
        </MagneticButton>
      </div>
      
      {modalOpen && (
        <UpiCheckoutModal 
          isOpen={modalOpen} 
          onClose={() => setModalOpen(false)} 
          title={`${tier} Subscription`}
          price={priceNum}
          onSuccess={executeSubscription}
          isComingSoon={true}
        />
      )}
    </>
  );
}
