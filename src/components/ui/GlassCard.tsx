'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    hoverEffect?: boolean;
}

export default function GlassCard({
    children,
    className = '',
    delay = 0,
    hoverEffect = true
}: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
                duration: 0.6,
                delay,
                ease: [0.25, 0.1, 0.25, 1]
            }}
            whileHover={hoverEffect ? {
                y: -8,
                transition: { duration: 0.3 }
            } : undefined}
            className={`glass-card ${className} ${hoverEffect ? 'hover:shadow-[0_0_60px_rgba(0,212,255,0.15),0_25px_50px_rgba(0,0,0,0.5)] hover:border-[rgba(0,212,255,0.3)]' : ''}`}
            style={{ padding: '24px' }}
        >
            {children}
        </motion.div>
    );
}
