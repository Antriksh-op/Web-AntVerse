'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';
import { EyeOff, MonitorOff, Lock, Laptop, Cpu, Keyboard } from 'lucide-react';

const features = [
  {
    icon: <EyeOff size={24} color="#06b6d4" />,
    title: "Invisible Desktop Experience",
    desc: "Frameless transparent interface. Designed to stay out of the way."
  },
  {
    icon: <MonitorOff size={24} color="#06b6d4" />,
    title: "No Taskbar Presence",
    desc: "No traditional desktop clutter. Built to feel native."
  },
  {
    icon: <Lock size={24} color="#06b6d4" />,
    title: "Screen Privacy",
    desc: "Designed with Windows content protection technologies to help keep Veil out of supported screen captures and screen sharing workflows."
  },
  {
    icon: <Laptop size={24} color="#06b6d4" />,
    title: "Ambient Workspace",
    desc: "Veil feels like part of your operating system. Not another application."
  },
  {
    icon: <Cpu size={24} color="#06b6d4" />,
    title: "Silent Operation",
    desc: "Consumes minimal system resources, running quietly in the background without draining battery or CPU."
  },
  {
    icon: <Keyboard size={24} color="#06b6d4" />,
    title: "Keyboard Native",
    desc: "Instantly summon Veil with a global hotkey. No need to click icons or navigate menus."
  }
];

export default function InvisibleByDesign() {
  return (
    <div className={styles.section} style={{ paddingTop: '4rem' }}>
      <div className={styles.headerSection}>
        <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>Invisible By Design</h2>
        <p className={styles.subtitle}>
          A premium feature showcase engineered for maximum stealth.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {features.map((feat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: 'easeOut' }}
            className={styles.glassPanel}
            style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <div style={{ background: 'rgba(6, 182, 212, 0.1)', padding: '1rem', borderRadius: '12px', width: 'fit-content', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
              {feat.icon}
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 600 }}>{feat.title}</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{feat.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
