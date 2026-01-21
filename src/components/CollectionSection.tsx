'use client';

import { motion } from 'framer-motion';

const collections = [
  {
    id: 1,
    title: 'Modern Melamine Essentials',
    description: 'Discover our most popular melamine plates and bowls — ideal for restaurants and home dining alike.',
  },
  {
    id: 2,
    title: 'Serve Like a Pro',
    description: 'Premium melamine serve ware designed for high-volume restaurants and catering.',
  },
  {
    id: 3,
    title: 'Impact Resistant Designs',
    description: 'Our melamine tableware is tested for durability, ensuring long-term performance.',
  },
];

export default function CollectionSection() {
  return (
    <section
      id="collections"
      style={{
        position: 'relative',
        paddingTop: '6rem',
        paddingBottom: '6rem',
        backgroundColor: '#0a0f1a'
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
          <span
            style={{
              display: 'inline-block',
              padding: '0.5rem 1.5rem',
              backgroundColor: '#D4AF37',
              color: '#020617',
              fontSize: '0.875rem',
              fontWeight: 500,
              letterSpacing: '0.025em',
              borderRadius: '9999px',
              fontFamily: 'var(--font-sans)'
            }}
          >
            Elite Designs for Restaurants & Hotels
          </span>
        </motion.div>

        {/* Collection Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gridTemplateRows: 'repeat(2, minmax(200px, auto))',
            gap: '1.5rem'
          }}
        >
          {/* Large Card - spans 1 column and 2 rows */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              gridRow: 'span 2',
              position: 'relative',
              borderRadius: '1rem',
              overflow: 'hidden',
              background: 'linear-gradient(to bottom right, #1a1f2e, #0d1117)',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '2rem',
              minHeight: '400px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
            }}
          >
            {/* Decorative gradient */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, #020617, transparent, transparent)',
              pointerEvents: 'none'
            }} />

            <div style={{ position: 'relative', zIndex: 10 }}>
              <h3
                style={{
                  fontSize: '1.75rem',
                  color: 'white',
                  marginBottom: '0.75rem',
                  fontWeight: 500,
                  fontFamily: 'var(--font-serif)'
                }}
              >
                {collections[0].title}
              </h3>
              <p style={{
                color: 'rgba(255,255,255,0.5)',
                fontSize: '0.875rem',
                lineHeight: 1.6,
                maxWidth: '400px'
              }}>
                {collections[0].description}
              </p>
            </div>
          </motion.div>

          {/* Small Cards */}
          {collections.slice(1).map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
              style={{
                position: 'relative',
                borderRadius: '1rem',
                overflow: 'hidden',
                background: 'linear-gradient(to bottom right, #1a1f2e, #0d1117)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '2rem',
                minHeight: '200px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(2,6,23,0.8), transparent, transparent)',
                pointerEvents: 'none'
              }} />

              <div style={{ position: 'relative', zIndex: 10 }}>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    color: 'white',
                    marginBottom: '0.5rem',
                    fontWeight: 500,
                    fontFamily: 'var(--font-serif)'
                  }}
                >
                  {item.title}
                </h3>
                <p style={{
                  color: 'rgba(255,255,255,0.5)',
                  fontSize: '0.875rem',
                  lineHeight: 1.6
                }}>
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
