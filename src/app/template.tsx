'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isVeilPage = pathname?.startsWith('/products/veil');
  const isFluxPage = pathname?.startsWith('/products/flux');
  const isAetherPage = pathname?.startsWith('/products/aether');
  const isZyraxPage = pathname?.startsWith('/products/zyrax');
  const isQrioPage = pathname?.startsWith('/products/qrio');
  const isProductsPage = pathname === '/products';
  
  const noPadding = isVeilPage || isFluxPage || isAetherPage || isZyraxPage || isQrioPage || isProductsPage;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        style={{ minHeight: '100vh', paddingTop: noPadding ? '0px' : '80px' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
