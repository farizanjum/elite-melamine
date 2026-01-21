'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ShieldCheck, Flame, Mountain, PenTool } from 'lucide-react';

const features = [
  {
    title: "Chef-Grade Durability",
    description: "Engineered to withstand the high-volume demands of 5-star kitchens. Chip, crack, and shatter resistant.",
    icon: ShieldCheck,
  },
  {
    title: "Thermal Mastery",
    description: "Advanced heat retention technology keeps hot food hot and cold food crisp.",
    icon: Flame,
  },
  {
    title: "Texture of Stone",
    description: "Mimicking the matte, tactile finish of slate without the weight or fragility.",
    icon: Mountain,
  },
];

export default function BentoGrid() {
  return (
    <section
      style={{
        position: 'relative',
        paddingTop: '6rem',
        paddingBottom: '6rem',
        backgroundColor: '#020617'
      }}
    >
      <div style={{ maxWidth: '80rem', marginLeft: 'auto', marginRight: 'auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <h2
            style={{
              fontSize: '2.5rem',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              color: 'white',
              marginBottom: '1rem'
            }}
          >
            The Science of Luxury
          </h2>
          <p
            style={{
              color: 'rgba(255,255,255,0.5)',
              fontWeight: 300,
              letterSpacing: '0.05em',
              fontFamily: 'var(--font-sans)'
            }}
          >
            Melamine reimagined for the modern gastronome.
          </p>
        </motion.div>

        {/* Bento Grid - Using CSS Grid with explicit styles */}
        <div
          className="bento-grid"
        >
          {/* Large Card - spans 2 columns and 2 rows */}
          <motion.div
            className="bento-large"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0, duration: 0.6 }}
            style={{
              position: 'relative',
              borderRadius: '1rem',
              padding: '2.5rem',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              overflow: 'hidden',
            }}
          >
            {/* Background Image */}
            <div style={{
              position: 'absolute',
              inset: 0,
              zIndex: 0,
            }}>
              <Image
                src="/images/bento-large.jpg"
                alt="Durability Test"
                fill
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
              {/* Gradient Overlay for text readability */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(2,6,23,0.95) 0%, rgba(2,6,23,0.7) 50%, rgba(2,6,23,0.3) 100%)',
              }} />
            </div>

            {/* Content - positioned above the image */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* Icon */}
              <div style={{
                width: '3rem',
                height: '3rem',
                borderRadius: '0.75rem',
                background: 'rgba(212,175,55,0.15)',
                border: '1px solid rgba(212,175,55,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                <ShieldCheck style={{ width: '1.5rem', height: '1.5rem', color: '#D4AF37' }} strokeWidth={1.5} />
              </div>

              {/* Content */}
              <h3
                style={{
                  fontSize: '1.75rem',
                  color: 'white',
                  marginBottom: '0.75rem',
                  fontWeight: 500,
                  fontFamily: 'var(--font-serif)'
                }}
              >
                {features[0].title}
              </h3>
              <p
                style={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '0.875rem',
                  lineHeight: 1.6,
                  fontWeight: 300,
                  fontFamily: 'var(--font-sans)',
                  maxWidth: '400px'
                }}
              >
                {features[0].description}
              </p>
            </div>
          </motion.div>

          {/* Small Cards */}
          {features.slice(1).map((feature, index) => {
            // Determine which background image to use
            const bgImage = index === 0 ? '/images/bento-thermal.webp' : '/images/bento-stone.webp';

            return (
              <motion.div
                className="bento-small"
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 1) * 0.1, duration: 0.6 }}
                style={{
                  position: 'relative',
                  borderRadius: '1rem',
                  padding: '2rem',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                {/* Background Image */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 0,
                }}>
                  <Image
                    src={bgImage}
                    alt={feature.title}
                    fill
                    style={{
                      objectFit: 'cover',
                      objectPosition: 'center',
                    }}
                  />
                  {/* Gradient Overlay for text readability */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(2,6,23,0.95) 0%, rgba(2,6,23,0.7) 50%, rgba(2,6,23,0.3) 100%)',
                  }} />
                </div>

                {/* Content - positioned above the image */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                  {/* Icon */}
                  <div style={{
                    width: '3rem',
                    height: '3rem',
                    borderRadius: '0.75rem',
                    background: 'rgba(212,175,55,0.15)',
                    border: '1px solid rgba(212,175,55,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem'
                  }}>
                    <feature.icon style={{ width: '1.5rem', height: '1.5rem', color: '#D4AF37' }} strokeWidth={1.5} />
                  </div>

                  {/* Content */}
                  <h3
                    style={{
                      fontSize: '1.25rem',
                      color: 'white',
                      marginBottom: '0.5rem',
                      fontWeight: 500,
                      fontFamily: 'var(--font-serif)'
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '0.875rem',
                      lineHeight: 1.6,
                      fontWeight: 300,
                      fontFamily: 'var(--font-sans)'
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
