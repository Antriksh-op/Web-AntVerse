'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Shield, Zap, Globe, Code, Box, GraduationCap } from 'lucide-react';
import styles from './page.module.css';

const timelineData = [
  {
    id: 1,
    category: "The Vision",
    title: "Imagine. Build. Evolve.",
    desc: "A new era is coming. We are redefining how humans interact with technology. At the intersection of AI and absolute privacy, AntVerse is building an ecosystem where software isn't just a tool, but an extension of thought.",
    icon: <Globe size={20} />
  },
  {
    id: 2,
    category: "The Engine",
    title: "Aether AI",
    desc: "Our flagship project blending blazing-fast performance with uncompromised privacy. A next-generation browsing experience built from the ground up for the modern internet.",
    icon: <Zap size={20} />
  },
  {
    id: 3,
    category: "The Shield",
    title: "Veil",
    desc: "A fortress of privacy. Securing your digital footprint so you can explore the web without leaving a trace.",
    icon: <Shield size={20} />
  },
  {
    id: 4,
    category: "The Ecosystem",
    title: "Valuable & Accessible",
    desc: "We are selling an ecosystem. Valuable things should be accessible. Some of our core tools are entirely free and open-source, while our premium tiers offer unparalleled capabilities for power users.",
    icon: <Box size={20} />
  },
  {
    id: 5,
    category: "Knowledge",
    title: "AntVerse Academy",
    desc: "Empowering the next generation of builders. Sharing knowledge, tutorials, and deep dives into the technology powering our ecosystem.",
    icon: <GraduationCap size={20} />
  }
];

export default function AboutPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const gridY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className={styles.aboutContainer} ref={containerRef}>
      {/* Dynamic Background Grid */}
      <motion.div className={styles.aboutGrid} style={{ y: gridY }} />

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <motion.div 
          className={styles.tagline}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Fully Engineered in India
        </motion.div>
        
        <motion.h1 
          className={styles.heroTitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        >
          A New Era of <span className={styles.accentWord}>Software</span>
        </motion.h1>
        
        <motion.p 
          className={styles.heroSubtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          We are AntVerse. We believe that privacy is a fundamental human right and that software should be beautiful, fast, and intelligent. You will definitely love AntVerse.
        </motion.p>
      </section>

      {/* Founder Section */}
      <section className={styles.founderSection}>
        <motion.div 
          className={styles.founderCard}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.founderImageWrapper}>
            {/* Minimalist Tech Avatar / 3D Element Placeholder */}
            <motion.div 
              animate={{ rotateY: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              style={{
                width: '150px',
                height: '150px',
                border: '2px solid rgba(79, 172, 254, 0.5)',
                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                boxShadow: '0 0 30px rgba(79,172,254,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-blue)'
              }}
            >
              <Code size={48} strokeWidth={1} />
            </motion.div>
          </div>
          
          <div className={styles.founderContent}>
            <span className={styles.itemCategory} style={{ marginBottom: '1rem' }}>Meet the Founder</span>
            <h2 className={styles.founderName}>Antriksh Verma</h2>
            <div className={styles.founderRole}>Visionary & Lead Engineer</div>
            
            <p className={styles.founderBio}>
              Currently a 17-year-old student of Electrical Engineering at Delhi, India. 
              Driven by a deep passion for AI and absolute privacy, Antriksh loves solving complex problems and building elegant systems from scratch. 
              The entire AntVerse ecosystem is a testament to the belief that powerful software doesn't have to compromise user data.
            </p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
              <div className={styles.statBadge}>📍 Delhi, India</div>
              <div className={styles.statBadge}>🎓 EE Student</div>
              <div className={styles.statBadge}>🧠 AI Enthusiast</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Animated Timeline Section */}
      <section className={styles.timelineSection}>
        <div className={styles.timelineHeader}>
          <h2 className={styles.timelineTitle}>Our Ecosystem</h2>
          <p className={styles.heroSubtitle} style={{ margin: '0 auto' }}>
            A continuous journey of innovation and value creation.
          </p>
        </div>

        <div style={{ position: 'relative' }}>
          <div className={styles.timelineLine} />
          
          {timelineData.map((item, index) => (
            <motion.div 
              key={item.id} 
              className={styles.timelineItem}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.timelineDot} />
              
              <div className={styles.timelineContent}>
                <span className={styles.itemCategory}>{item.category}</span>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemDesc}>{item.desc}</p>
              </div>
              
              <div className={styles.timelineSpacer} />
            </motion.div>
          ))}
        </div>
      </section>
      
    </div>
  );
}
