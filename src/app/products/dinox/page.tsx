import React from 'react';
import { dinoxConfig } from '@/config/academy/dinox';
import WorldCanvas from './components/WorldCanvas';
import CinematicHero from './components/CinematicHero';
import WorldBiomes from './components/WorldBiomes';
import DinoNest from './components/DinoNest';
import ArcadeCave from './components/ArcadeCave';
import SandboxLaboratory from './components/SandboxLaboratory';
import CommunityVillage from './components/CommunityVillage';
import ExpeditionBoard from './components/ExpeditionBoard';

export default function DinoXCinematicPage() {
  return (
    <div style={{ position: 'relative', width: '100%', overflowX: 'hidden' }}>
      {/* 3D Global Environment Layer */}
      <WorldCanvas />

      {/* Cinematic Scroll Journey */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        <CinematicHero />
        
        {/* Biomes (Python, JS, HTML) */}
        {dinoxConfig.universes && <WorldBiomes universes={dinoxConfig.universes} />}
        
        {/* Missions / Expedition Board */}
        {dinoxConfig.missions && <ExpeditionBoard missions={dinoxConfig.missions} />}

        {/* My Dino / Nest */}
        {dinoxConfig.progress && <DinoNest progress={dinoxConfig.progress} />}
        
        {/* Arcade Cave */}
        {dinoxConfig.miniGames && <ArcadeCave games={dinoxConfig.miniGames} />}
        
        {/* Sandbox Lab */}
        {dinoxConfig.sandbox && <SandboxLaboratory sandbox={dinoxConfig.sandbox} />}
        
        {/* Community Village */}
        {dinoxConfig.community && <CommunityVillage community={dinoxConfig.community} />}
      </div>
    </div>
  );
}
