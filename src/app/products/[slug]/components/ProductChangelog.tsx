import React from 'react';
import { ProductChangelogEntry } from '@/types/product-config';
import Section from '@/components/Section';

export default function ProductChangelog({ changelog }: { changelog?: ProductChangelogEntry[] }) {
  if (!changelog || changelog.length === 0) return null;

  return (
    <Section style={{ padding: '6rem 0', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ padding: '0 2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', textAlign: 'center' }}>Changelog</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {changelog.map((entry, i) => (
            <div key={i} style={{ display: 'flex', gap: '2rem' }}>
              <div style={{ 
                flexShrink: 0, 
                width: '120px', 
                textAlign: 'right', 
                paddingTop: '0.2rem',
                borderRight: '2px solid var(--glass-border)',
                paddingRight: '2rem'
              }}>
                <div style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-primary)' }}>{entry.version}</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{entry.date}</div>
                <div style={{ 
                  display: 'inline-block',
                  marginTop: '0.5rem',
                  padding: '0.2rem 0.5rem', 
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  background: entry.type === 'Major' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                  color: entry.type === 'Major' ? '#10b981' : 'var(--text-secondary)'
                }}>
                  {entry.type}
                </div>
              </div>
              <div style={{ flexGrow: 1 }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {entry.changes.map((change, j) => (
                    <li key={j} style={{ position: 'relative', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                      <span style={{ 
                        position: 'absolute', 
                        left: 0, 
                        top: '0.5rem', 
                        width: '6px', 
                        height: '6px', 
                        borderRadius: '50%', 
                        background: 'var(--accent-blue)' 
                      }} />
                      {change}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
