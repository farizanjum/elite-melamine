'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const features = [
  {
    icon: '/images/premium-quality.png',
    title: 'Premium Quality',
    description: 'Food-grade certified materials',
  },
  {
    icon: '/images/elegant-design.png',
    title: 'Elegant Design',
    description: 'Modern aesthetics',
  },
  {
    icon: '/images/b2b-solutions.png',
    title: 'B2B Solutions',
    description: 'Hotels & Restaurants',
  },
  {
    icon: '/images/uae-delivery.png',
    title: 'UAE Delivery',
    description: 'Fast & Reliable',
  },
];

export default function FeaturesBar() {
  return (
    <section
      style={{
        position: 'relative',
        backgroundColor: '#020617',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div style={{ maxWidth: '80rem', marginLeft: 'auto', marginRight: 'auto', padding: '3rem 1.5rem' }}>
        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: '3.5rem',
                  height: '3.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={56}
                  height={56}
                  style={{
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 0 8px rgba(14,165,233,0.3))'
                  }}
                />
              </div>
              <div>
                <h3 style={{ fontWeight: 600, color: 'white', fontSize: '0.875rem', letterSpacing: '0.025em' }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
