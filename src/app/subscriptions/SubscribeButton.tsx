'use client';

import React, { useState } from 'react';
import { subscribeTier } from '@/app/actions/subscriptions';
import MagneticButton from '@/components/MagneticButton';
import { useRouter } from 'next/navigation';

export default function SubscribeButton({ tier }: { tier: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubscribe = async () => {
    setLoading(true);
    const result = await subscribeTier(tier);
    setLoading(false);

    if (result.error) {
      if (result.error.includes('logged in')) {
        router.push('/account');
      } else {
        alert(result.error);
      }
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div onClick={handleSubscribe} style={{ width: '100%' }}>
      <MagneticButton variant="primary" style={{ width: '100%', padding: '1rem' }}>
        {loading ? 'Processing...' : 'Subscribe Now'}
      </MagneticButton>
    </div>
  );
}
