'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import styles from '../subscriptions.module.css';
import { Users, MessageCircle, Star, Calendar, Zap, Award } from 'lucide-react';

const previews = [
  { icon: MessageCircle, title: "Community Discussions", desc: "Connect with thousands of creators.", color: "#4facfe" },
  { icon: Award, title: "Member Badges", desc: "Unlock exclusive profile statuses.", color: "#d946ef" },
  { icon: Users, title: "Learning Groups", desc: "Study together in Academy cohorts.", color: "#10b981" },
  { icon: Calendar, title: "Weekend Sessions", desc: "Join live founder Q&As and roadmaps.", color: "#f59e0b" },
  { icon: Zap, title: "Product Feedback", desc: "Shape the future of AntVerse.", color: "#ef4444" },
  { icon: Star, title: "Future Events", desc: "Get early access to special events.", color: "#8b5cf6" },
];

export default function CommunityPreview() {
  return (
    <Section style={{ zIndex: 1, position: 'relative', marginTop: '6rem' }}>
      <div className={styles.headerSection}>
        <h2 className={styles.title} style={{ fontSize: '3rem' }}>More than software.</h2>
        <p className={styles.subtitle}>
          Get a sneak peek into the upcoming Community platform. A place to learn, share, and grow together.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        {previews.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ height: '100%' }}
            >
              <GlassCard style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: `1px solid ${item.color}40`, backdropFilter: 'blur(20px)' }}>
                <div style={{ 
                  width: '48px', height: '48px', borderRadius: '12px', 
                  background: `${item.color}20`, display: 'flex', justifyContent: 'center', alignItems: 'center'
                }}>
                  <Icon size={24} color={item.color} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#fff' }}>{item.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
