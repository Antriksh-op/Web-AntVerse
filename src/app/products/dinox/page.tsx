import React from 'react';
import { dinoxConfig } from '@/config/academy/dinox';
import DinoHero from './components/DinoHero';
import UniverseGrid from './components/UniverseGrid';
import FeatureCards from './components/FeatureCards';
import ProgressSystem from './components/ProgressSystem';
import LearningJourney from './components/LearningJourney';
import MiniGameShowcase from './components/MiniGameShowcase';
import CommunityPreview from './components/CommunityPreview';
import SandboxPreview from './components/SandboxPreview';
import AchievementSection from './components/AchievementSection';
import MissionPreview from './components/MissionPreview';
import FutureRoadmap from './components/FutureRoadmap';
import styles from '@/app/page.module.css';

export default function DinoXPage() {
  return (
    <div className={styles.homeContainer} style={{ minHeight: '100vh', width: '100%' }}>
      {dinoxConfig.hero && <DinoHero hero={dinoxConfig.hero} />}
      {dinoxConfig.universes && <UniverseGrid universes={dinoxConfig.universes} />}
      {dinoxConfig.features && <FeatureCards features={dinoxConfig.features} />}
      {dinoxConfig.progress && <ProgressSystem progress={dinoxConfig.progress} />}
      {dinoxConfig.learningJourney && <LearningJourney journey={dinoxConfig.learningJourney} />}
      {dinoxConfig.miniGames && <MiniGameShowcase games={dinoxConfig.miniGames} />}
      {dinoxConfig.sandbox && <SandboxPreview sandbox={dinoxConfig.sandbox} />}
      {dinoxConfig.missions && <MissionPreview missions={dinoxConfig.missions} />}
      {dinoxConfig.achievements && <AchievementSection achievements={dinoxConfig.achievements} />}
      {dinoxConfig.community && <CommunityPreview community={dinoxConfig.community} />}
      {dinoxConfig.futureRoadmap && <FutureRoadmap roadmap={dinoxConfig.futureRoadmap} />}
    </div>
  );
}
