'use client';

import { motion } from 'framer-motion';
import { RevealOnScroll } from '../ui/AnimatedText';
import GlassCard from '../ui/GlassCard';

const teamMembers = [
    {
        name: 'Mayur Suryawanshi',
        role: 'Lead Frontend Developer',
        bio: 'Obsessed with smooth animations and pixel-perfect UIs. 5+ years crafting premium web experiences.',
        avatar: 'M',
        gradient: 'from-cyan-400 to-blue-500',
        gradientStyle: 'linear-gradient(135deg, #22d3ee 0%, #3b82f6 100%)',
        socials: {
            twitter: '#',
            linkedin: 'https://www.linkedin.com/in/mayur-suryawanshi-101937307',
            github: 'https://github.com/Mayursuryawanshi23',
        },
    },
    {
        name: 'Pravin Wavare',
        role: 'Motion & Animations',
        bio: 'Bringing interfaces to life with GSAP, Framer Motion, and lots of creative experimentation.',
        avatar: 'P',
        gradient: 'from-purple-400 to-pink-500',
        gradientStyle: 'linear-gradient(135deg, #c084fc 0%, #ec4899 100%)',
        socials: {
            twitter: 'https://x.com/Pravinstwt',
            linkedin: 'https://www.linkedin.com/in/pravinwavare',
            github: 'https://github.com/yash9154',
        },
    },
    {
        name: 'Rehan Bagwan',
        role: 'Full Stack Developer',
        bio: 'Backend wizard who ensures everything runs fast and scales infinitely. TypeScript enthusiast.',
        avatar: 'R',
        gradient: 'from-green-400 to-emerald-500',
        gradientStyle: 'linear-gradient(135deg, #4ade80 0%, #10b981 100%)',
        socials: {
            twitter: 'https://x.com/RehanBa97262450',
            linkedin: 'https://www.linkedin.com/in/rehan-bagwan-068711356',
            github: 'https://github.com/REHAN2113',
        },
    },
];

export default function Team() {
    return (
        <section id="team" className="bg-[rgba(5,5,10,1)] relative overflow-hidden" style={{ padding: '120px 0' }}>
            {/* Background */}
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[rgba(0,212,255,0.05)] to-transparent blur-3xl" />

            <div className="relative z-10" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
                {/* Section Header */}
                <RevealOnScroll style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <span style={{
                        display: 'inline-block',
                        color: 'var(--accent)',
                        fontSize: '14px',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: '16px'
                    }}>
                        The Team
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: '700',
                        marginBottom: '24px',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif'
                    }}>
                        Meet the <span className="gradient-text">Creators</span>
                    </h2>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '18px',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: '1.7'
                    }}>
                        A small, focused team of passionate developers and designers
                        who love building beautiful things.
                    </p>
                </RevealOnScroll>

                {/* Team Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '32px',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    {teamMembers.map((member, index) => (
                        <GlassCard
                            key={member.name}
                            delay={index * 0.15}
                            className="text-center group"
                        >
                            {/* Avatar */}
                            <motion.div
                                style={{
                                    width: '96px',
                                    height: '96px',
                                    borderRadius: '16px',
                                    background: member.gradientStyle,
                                    margin: '0 auto 24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                                }}
                                whileHover={{ scale: 1.05, rotate: 5 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <span style={{ fontSize: '32px', fontWeight: 'bold', color: 'white' }}>
                                    {member.avatar}
                                </span>
                            </motion.div>

                            {/* Info */}
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>
                                {member.name}
                            </h3>
                            <p style={{ color: 'var(--accent)', fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                                {member.role}
                            </p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6', marginBottom: '24px' }}>
                                {member.bio}
                            </p>

                            {/* Social Links */}
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                                {member.socials.twitter && (
                                    <motion.a
                                        href={member.socials.twitter}
                                        style={{
                                            width: '36px',
                                            height: '36px',
                                            borderRadius: '8px',
                                            background: 'rgba(255,255,255,0.05)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--text-muted)',
                                            transition: 'all 0.3s'
                                        }}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <svg style={{ width: '16px', height: '16px' }} fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                        </svg>
                                    </motion.a>
                                )}
                                {member.socials.linkedin && (
                                    <motion.a
                                        href={member.socials.linkedin}
                                        style={{
                                            width: '36px',
                                            height: '36px',
                                            borderRadius: '8px',
                                            background: 'rgba(255,255,255,0.05)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--text-muted)',
                                            transition: 'all 0.3s'
                                        }}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <svg style={{ width: '16px', height: '16px' }} fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                        </svg>
                                    </motion.a>
                                )}
                                {member.socials.github && (
                                    <motion.a
                                        href={member.socials.github}
                                        style={{
                                            width: '36px',
                                            height: '36px',
                                            borderRadius: '8px',
                                            background: 'rgba(255,255,255,0.05)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--text-muted)',
                                            transition: 'all 0.3s'
                                        }}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <svg style={{ width: '16px', height: '16px' }} fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                    </motion.a>
                                )}
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
