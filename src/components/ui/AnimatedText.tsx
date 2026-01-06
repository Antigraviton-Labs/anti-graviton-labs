'use client';

import { motion, Variants } from 'framer-motion';
import { ReactNode, CSSProperties } from 'react';

interface AnimatedTextProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    type?: 'words' | 'chars' | 'lines';
    style?: CSSProperties;
}

export default function AnimatedText({
    children,
    className = '',
    delay = 0,
    type = 'words',
    style
}: AnimatedTextProps) {
    const text = typeof children === 'string' ? children : '';

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: type === 'chars' ? 0.02 : 0.08,
                delayChildren: delay,
            },
        },
    };

    const childVariants: Variants = {
        hidden: {
            opacity: 0,
            y: 30,
            rotateX: -90,
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100,
            },
        },
    };

    if (type === 'words') {
        const words = text.split(' ');
        return (
            <motion.span
                className={`inline-block ${className}`}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ perspective: '1000px', ...style }}
            >
                {words.map((word, index) => (
                    <motion.span
                        key={index}
                        className="inline-block mr-[0.25em]"
                        variants={childVariants}
                        style={{ transformOrigin: 'center bottom' }}
                    >
                        {word}
                    </motion.span>
                ))}
            </motion.span>
        );
    }

    if (type === 'chars') {
        const chars = text.split('');
        return (
            <motion.span
                className={`inline-block ${className}`}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ perspective: '1000px', ...style }}
            >
                {chars.map((char, index) => (
                    <motion.span
                        key={index}
                        className="inline-block"
                        variants={childVariants}
                        style={{ transformOrigin: 'center bottom' }}
                    >
                        {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                ))}
            </motion.span>
        );
    }

    return (
        <motion.span
            className={className}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            style={style}
        >
            {children}
        </motion.span>
    );
}

// Reveal animation for scroll-triggered elements
export function RevealOnScroll({
    children,
    className = '',
    delay = 0,
    style
}: AnimatedTextProps) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{
                duration: 0.8,
                delay,
                ease: [0.25, 0.1, 0.25, 1]
            }}
            style={style}
        >
            {children}
        </motion.div>
    );
}
