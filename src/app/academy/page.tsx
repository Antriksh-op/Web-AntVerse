import React from 'react';
import { academyConfig } from '@/config/academy';
import AcademyHero from './components/AcademyHero';
import PlatformGrid from './components/PlatformGrid';
import CategoryGrid from './components/CategoryGrid';
import CourseGrid from './components/CourseGrid';
import LearningPathTimeline from './components/LearningPathTimeline';
import ChallengeCards from './components/ChallengeCards';
import CertificationCards from './components/CertificationCards';
import AcademyStats from './components/AcademyStats';
import CommunitySection from './components/CommunitySection';
import FutureTechnologySection from './components/FutureTechnologySection';
import AcademyFAQ from './components/AcademyFAQ';
import AcademyCTA from './components/AcademyCTA';
import styles from '@/app/page.module.css';

export default function AcademyPage() {
  return (
    <div className={styles.homeContainer} style={{ minHeight: '100vh', width: '100%' }}>
      {academyConfig.hero && <AcademyHero config={academyConfig.hero} />}
      {academyConfig.platforms && <PlatformGrid platforms={academyConfig.platforms} />}
      {academyConfig.categories && <CategoryGrid categories={academyConfig.categories} />}
      {academyConfig.courses && <CourseGrid courses={academyConfig.courses} />}
      {academyConfig.paths && <LearningPathTimeline paths={academyConfig.paths} />}
      {academyConfig.challenges && <ChallengeCards challenges={academyConfig.challenges} />}
      {academyConfig.certifications && <CertificationCards certifications={academyConfig.certifications} />}
      {academyConfig.statistics && <AcademyStats stats={academyConfig.statistics} />}
      {academyConfig.community && <CommunitySection community={academyConfig.community} />}
      {academyConfig.futureTech && <FutureTechnologySection tech={academyConfig.futureTech} />}
      {academyConfig.faq && <AcademyFAQ faq={academyConfig.faq} />}
      {academyConfig.cta && <AcademyCTA cta={academyConfig.cta} />}
    </div>
  );
}
