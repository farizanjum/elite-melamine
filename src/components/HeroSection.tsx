'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { GlassButton } from '@/components/ui/glass-button';
import Link from 'next/link';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Parallax effect for video
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        console.log('Video autoplay prevented');
      });
    }
  }, []);

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      ref={containerRef}
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        overflow: 'hidden',
        backgroundColor: '#020617',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Video Background with Parallax */}
      <motion.div
        style={{
          y: videoY,
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '120%',
          top: '-10%',
        }}
      >
        {/* Video Poster/Placeholder */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#020617',
            transition: 'opacity 1s ease',
            opacity: isVideoLoaded ? 0 : 1,
          }}
        />

        {/* Video */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={() => setIsVideoLoaded(true)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.8,
          }}
        >
          <source src="/video/texture-reveal.mp4" type="video/mp4" />
        </video>

        {/* Minimalist Heavy Overlay - Midnight Gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(to bottom, 
              rgba(2, 6, 23, 0.4) 0%, 
              rgba(2, 6, 23, 0.6) 50%,
              rgba(2, 6, 23, 0.9) 100%)`,
          }}
        />

        {/* Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(circle at center, transparent 0%, rgba(2,6,23,0.8) 100%)',
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{
          y: contentY,
          opacity,
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '80rem',
          marginLeft: 'auto',
          marginRight: 'auto',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          textAlign: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

          {/* Main Headline - Serif Italic using Playfair Display */}
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 6rem)',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              color: 'white',
              marginBottom: '2rem',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            The Art of Durability.
          </motion.h1>

          {/* Subheadline - Thin Sans-serif using Montserrat */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.5, ease: 'easeOut' }}
            style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: '0.875rem',
              fontWeight: 300,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '3rem',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Redefining fine dining standards across the UAE.
          </motion.p>

          {/* Glass Button - BIGGER with more spacing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1.2, ease: 'easeOut' }}
            style={{ marginTop: '3rem' }}
          >
            <Link href="#collections">
              <GlassButton
                size="lg"
                style={{
                  minWidth: '320px',
                  padding: '1.75rem 3rem',
                  fontSize: '1rem',
                  fontWeight: 600,
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  transition: 'transform 0.5s ease',
                }}
                className="hover:scale-105"
              >
                View Collection
              </GlassButton>
            </Link>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
