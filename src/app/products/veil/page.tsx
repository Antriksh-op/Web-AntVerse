import React from 'react';
import { Metadata } from 'next';
import styles from './veil.module.css';
import VeilBackground from './components/VeilBackground';
import HeroSection from './components/HeroSection';
import WhyVeil from './components/WhyVeil';
import InvisibleByDesign from './components/InvisibleByDesign';
import UnderTheHood from './components/UnderTheHood';
import AiCapabilities from './components/AiCapabilities';
import InterviewMode from './components/InterviewMode';
import ComputerVision from './components/ComputerVision';
import TargetAudience from './components/TargetAudience';
import EcosystemTieIn from './components/EcosystemTieIn';
import ImageGallery from './components/ImageGallery';
import Pricing from './components/Pricing';
import FinalCTA from './components/FinalCTA';

export const metadata: Metadata = {
  title: 'Veil | Invisible AI Companion | AntVerse',
  description: 'An AI-powered desktop companion built for professionals who value privacy, intelligence, and uninterrupted productivity.',
};

export default function VeilPage() {
  return (
    <div className={styles.container}>
      <VeilBackground />
      <div style={{ position: 'relative', zIndex: 10 }}>
        <HeroSection />
        <WhyVeil />
        <InvisibleByDesign />
        <UnderTheHood />
        <AiCapabilities />
        <InterviewMode />
        <ComputerVision />
        <TargetAudience />
        <EcosystemTieIn />
        <ImageGallery />
        <Pricing />
        <FinalCTA />
      </div>
    </div>
  );
}
