'use client';
import React from 'react';
import Section from '@/components/Section';
import { Users, MessageSquare, Calendar, Disc } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import { motion } from 'framer-motion';

export default function CommunitySection({ community }: { community: any }) {
  if (!community) return null;
  return (
    <Section style={{ padding: '8rem 0', position: 'relative', zIndex: 2 }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          textAlign: 'center', 
          padding: '6rem 3rem',
          background: 'linear-gradient(145deg, rgba(20,0,50,0.4) 0%, rgba(0,0,0,0.6) 100%)',
          backdropFilter: 'blur(40px)',
          borderRadius: '40px',
          border: '1px solid rgba(255,255,255,0.05)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.6), inset 0 0 20px rgba(0,242,254,0.05)'
        }}
      >
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Users size={64} color="#00f2fe" style={{ marginBottom: '2rem', filter: 'drop-shadow(0 0 15px rgba(0,242,254,0.5))' }} />
        </motion.div>
        
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: 'bold' }}
        >
          {community.title}
        </motion.h2>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{ color: '#a0a0a0', maxWidth: '700px', fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '4rem' }}
        >
          {community.description}
        </motion.p>
        
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}
        >
          {community.forumsLink && (
            <MagneticButton onClick={() => alert("Forums: Coming Soon...")} variant="glass" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem 2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <MessageSquare size={20} color="#00f2fe" /> Forums
            </MagneticButton>
          )}
          {community.studyGroupsLink && (
            <MagneticButton onClick={() => alert("Study Groups: Coming Soon...")} variant="glass" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem 2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Users size={20} color="#00f2fe" /> Study Groups
            </MagneticButton>
          )}
          {community.discordLink && (
            <MagneticButton onClick={() => alert("Discord Server: Coming Soon...")} variant="glass" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem 2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Disc size={20} color="#00f2fe" /> Discord Server
            </MagneticButton>
          )}
          {community.eventsLink && (
            <MagneticButton onClick={() => alert("Events: Coming Soon...")} variant="glass" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem 2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Calendar size={20} color="#00f2fe" /> Events
            </MagneticButton>
          )}
        </motion.div>
      </motion.div>
    </Section>
  );
}