'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
    return (
        <section
            style={{
                position: 'relative',
                paddingTop: '8rem',
                paddingBottom: '8rem',
                backgroundColor: '#020617'
            }}
        >
            {/* Subtle top gradient for visual separation */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '1px',
                    background: 'linear-gradient(to right, transparent, rgba(14,165,233,0.3), transparent)'
                }}
            />

            <div style={{ maxWidth: '56rem', marginLeft: 'auto', marginRight: 'auto', padding: '0 1.5rem', textAlign: 'center' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        fontSize: '3rem',
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        color: 'white',
                        marginBottom: '3rem',
                        lineHeight: 1.2
                    }}
                >
                    Ready to elevate your dining experience?
                </motion.h2>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <button
                        style={{
                            position: 'relative',
                            padding: '1.5rem 3.5rem',
                            backgroundColor: 'transparent',
                            border: '1px solid rgba(255,255,255,0.3)',
                            borderRadius: '9999px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)';
                            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                            e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                    >
                        <span style={{
                            position: 'relative',
                            zIndex: 10,
                            color: 'white',
                            fontSize: '1rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.2em',
                            fontWeight: 500,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem'
                        }}>
                            Request Catalog <ArrowRight style={{ width: '1.25rem', height: '1.25rem' }} />
                        </span>
                    </button>
                </motion.div>
            </div>

            {/* Subtle bottom gradient */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '1px',
                    background: 'linear-gradient(to right, transparent, rgba(14,165,233,0.3), transparent)'
                }}
            />
        </section>
    );
}
