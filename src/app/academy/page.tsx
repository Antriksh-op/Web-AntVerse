import React from 'react';
import { academyConfig } from '@/config/academy';
import AcademyHero from './components/AcademyHero';
import CourseTiers from './components/CourseTiers';
import PlatformGrid from './components/PlatformGrid';
import AcademyStats from './components/AcademyStats';
import CommunitySection from './components/CommunitySection';
import FutureTechnologySection from './components/FutureTechnologySection';
import AcademyFAQ from './components/AcademyFAQ';
import AcademyCTA from './components/AcademyCTA';

export default function AcademyPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      width: '100%', 
      position: 'relative',
      overflow: 'hidden',
      color: '#fff'
    }}>
      {/* Animated Liquid Background Layer */}
      <div style={{
        position: 'fixed',
        top: '-50%', left: '-50%', right: '-50%', bottom: '-50%',
        background: 'radial-gradient(circle at 50% 50%, rgba(20, 0, 50, 0.4) 0%, rgba(0,0,0,0) 50%), radial-gradient(circle at 80% 20%, rgba(0, 30, 80, 0.3) 0%, rgba(0,0,0,0) 40%), radial-gradient(circle at 20% 80%, rgba(50, 0, 20, 0.3) 0%, rgba(0,0,0,0) 40%)',
        filter: 'blur(80px)',
        zIndex: 0,
        pointerEvents: 'none',
        animation: 'spin 60s linear infinite',
      }}></div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      {/* Content wrapper to appear above the background */}
      <div style={{ position: 'relative', zIndex: 1, paddingBottom: '10vh' }}>
        {academyConfig.hero && <AcademyHero config={academyConfig.hero} />}
        
        {/* New Course Tiers Section */}
        <CourseTiers />

        {academyConfig.platforms && <PlatformGrid platforms={academyConfig.platforms} />}
        {academyConfig.futureTech && <FutureTechnologySection tech={academyConfig.futureTech} />}
        {academyConfig.statistics && <AcademyStats stats={academyConfig.statistics} />}
        {academyConfig.community && <CommunitySection community={academyConfig.community} />}
        {academyConfig.faq && <AcademyFAQ faq={academyConfig.faq} />}
        {academyConfig.cta && <AcademyCTA cta={academyConfig.cta} />}
      </div>
    </div>
  );
}
