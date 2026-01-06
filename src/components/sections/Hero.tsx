'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import Button from '../ui/Button';

export default function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // GSAP Glow Animation
        if (glowRef.current) {
            gsap.to(glowRef.current, {
                backgroundPosition: '200% center',
                duration: 8,
                repeat: -1,
                ease: 'none',
            });
        }

        // Mouse parallax effect
        const handleMouseMove = (e: MouseEvent) => {
            if (!heroRef.current) return;
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            const xPos = (clientX / innerWidth - 0.5) * 30;
            const yPos = (clientY / innerHeight - 0.5) * 30;

            gsap.to('.hero-glow-1', {
                x: xPos,
                y: yPos,
                duration: 1,
                ease: 'power2.out',
            });

            gsap.to('.hero-glow-2', {
                x: -xPos * 0.8,
                y: -yPos * 0.8,
                duration: 1.2,
                ease: 'power2.out',
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const headlineWords = "Designs That Pull Attention.".split(' ');
    const subHeadlineWords = "".split(' ');

    return (
        <section
            ref={heroRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--background)]"
        >
            {/* Background Effects */}
            <div className="absolute inset-0 bg-grid opacity-40" />

            {/* Animated Glow Orbs */}
            <div className="hero-glow-1 absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-radial from-[rgba(0,212,255,0.15)] to-transparent blur-3xl" />
            <div className="hero-glow-2 absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-radial from-[rgba(0,140,255,0.1)] to-transparent blur-3xl" />

            {/* Radial Gradient Overlay */}
            <div className="absolute inset-0 bg-radial-glow" />

            {/* Content */}
            <div className="container relative z-10 text-center" style={{ padding: '0 24px' }}>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{ maxWidth: '900px', margin: '0 auto' }}
                >


                    {/* Headline */}
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                        fontWeight: '800',
                        lineHeight: '1.1',
                        marginBottom: '16px',
                        letterSpacing: '-0.02em',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif'
                    }}>
                        {headlineWords.map((word, index) => (
                            <motion.span
                                key={index}
                                style={{ display: 'inline-block', marginRight: '0.25em', color: 'white' }}
                                initial={{ opacity: 0, y: 50, rotateX: -40 }}
                                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                transition={{
                                    delay: 0.4 + index * 0.1,
                                    duration: 0.8,
                                    ease: [0.25, 0.1, 0.25, 1],
                                }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                        fontWeight: '800',
                        lineHeight: '1.1',
                        marginBottom: '32px',
                        letterSpacing: '-0.02em',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif'
                    }}>
                        {subHeadlineWords.map((word, index) => (
                            <motion.span
                                key={index}
                                className={word === 'Convert.' ? 'gradient-text' : ''}
                                style={{
                                    display: 'inline-block',
                                    marginRight: '0.25em',
                                    color: word === 'Convert.' ? undefined : 'white'
                                }}
                                initial={{ opacity: 0, y: 50, rotateX: -40 }}
                                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                transition={{
                                    delay: 0.8 + index * 0.1,
                                    duration: 0.8,
                                    ease: [0.25, 0.1, 0.25, 1],
                                }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    {/* Subtext */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                        style={{
                            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                            color: 'var(--text-muted)',
                            maxWidth: '600px',
                            margin: '0 auto 48px',
                            lineHeight: '1.7'
                        }}
                    >
                        Premium animated websites for startups, creators, and modern businesses.
                        We craft digital experiences that captivate and convert.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.4, duration: 0.8 }}
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '16px'
                        }}
                    >
                        <Button variant="primary" href="#work">
                            <span>View Our Work</span>
                            <svg style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Button>
                        <Button variant="secondary" href="#contact">
                            Get a Free Quote
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)' }}
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        style={{
                            width: '24px',
                            height: '40px',
                            borderRadius: '9999px',
                            border: '2px solid rgba(255,255,255,0.2)',
                            display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'center',
                            padding: '8px'
                        }}
                    >
                        <motion.div
                            animate={{ opacity: [0.5, 1, 0.5], y: [0, 8, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            style={{ width: '4px', height: '8px', borderRadius: '9999px', background: 'var(--accent)' }}
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
