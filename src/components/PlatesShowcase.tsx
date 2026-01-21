'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function PlatesShowcase() {
    return (
        <section
            className="plates-showcase-section"
            style={{
                position: 'relative',
                backgroundColor: '#020617',
                overflow: 'hidden',
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '0',
                }}
            >
                <Image
                    src="/images/plates-showcase.webp"
                    alt="Premium Melamine Plates Collection"
                    width={1920}
                    height={800}
                    className="plates-image"
                    style={{
                        width: '100%',
                        height: 'auto',
                        maxHeight: '500px',
                        objectFit: 'contain',
                        objectPosition: 'center',
                    }}
                    priority
                />
            </motion.div>
        </section>
    );
}
