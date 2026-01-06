'use client';

import { motion } from 'framer-motion';
import { RevealOnScroll } from '../ui/AnimatedText';

const benefits = [
    {
        icon: '⚡',
        title: 'Fast Delivery',
        description: '15-21 day turnaround for most projects. We move fast without sacrificing quality.',
        stat: '15-21',
        statLabel: 'Days Average',
    },
    {
        icon: '🎯',
        title: 'Conversion Focused',
        description: 'Every design decision is made with conversions in mind. Beautiful AND effective.',
        stat: '3x',
        statLabel: 'Avg Conversion Lift',
    },
    {
        icon: '📱',
        title: 'Fully Responsive',
        description: 'Pixel-perfect across all devices. Mobile-first approach for maximum reach.',
        stat: '100%',
        statLabel: 'Responsive',
    },
    {
        icon: '🔥',
        title: 'Modern Animations',
        description: 'Smooth, performant animations that captivate without slowing things down.',
        stat: '60',
        statLabel: 'FPS Guaranteed',
    },
    {
        icon: '🤝',
        title: 'Startup Friendly',
        description: 'Flexible pricing that works for growing businesses. Quality without breaking the bank.',
        stat: '$$$',
        statLabel: 'Competitive Rates',
    },
];

function BenefitCard({ benefit, index }: { benefit: typeof benefits[0]; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ y: -8 }}
            className="glass-card"
            style={{ padding: '20px', height: '100%', cursor: 'pointer', transition: 'box-shadow 0.3s' }}
        >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
                <motion.span
                    style={{ fontSize: '36px' }}
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                >
                    {benefit.icon}
                </motion.span>
                <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'white', marginBottom: '8px' }}>
                        {benefit.title}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6', marginBottom: '12px' }}>
                        {benefit.description}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '28px', fontWeight: 'bold', color: 'var(--accent)' }}>
                            {benefit.stat}
                        </span>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {benefit.statLabel}
                        </span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default function WhyUs() {
    return (
        <section id="about" className="bg-[var(--background)] relative overflow-hidden" style={{ padding: '80px 0' }}>
            {/* Background Effect */}
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-[rgba(0,212,255,0.08)] to-transparent blur-3xl" />

            <div className="relative z-10" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', boxSizing: 'border-box' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                    gap: '48px',
                    alignItems: 'start'
                }}>
                    {/* Left Content */}
                    <div style={{ width: '100%', minWidth: 0 }}>
                        <RevealOnScroll>
                            <span style={{
                                display: 'inline-block',
                                color: 'var(--accent)',
                                fontSize: '14px',
                                fontWeight: '600',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                marginBottom: '16px'
                            }}>
                                Why Choose Us
                            </span>
                            <h2 style={{
                                fontSize: 'clamp(1.75rem, 5vw, 3rem)',
                                fontWeight: '700',
                                marginBottom: '24px',
                                lineHeight: '1.2',
                                fontFamily: 'var(--font-prompt), Prompt, sans-serif'
                            }}>
                                Small Team. <br />
                                <span className="gradient-text">Big Results.</span>
                            </h2>
                            <p style={{
                                color: 'var(--text-muted)',
                                fontSize: '16px',
                                marginBottom: '32px',
                                lineHeight: '1.7'
                            }}>
                                We&apos;re a focused, hungry team of designers and developers who
                                treat every project like it&apos;s our own. No corporate bureaucracy,
                                no endless meetings—just premium results delivered fast.
                            </p>
                        </RevealOnScroll>

                        {/* Stats Row */}
                        <RevealOnScroll delay={0.2}>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(3, 1fr)',
                                gap: '16px',
                                textAlign: 'center'
                            }}>
                                <div>
                                    <div style={{ fontSize: 'clamp(28px, 6vw, 40px)', fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>50+</div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Projects Delivered</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 'clamp(28px, 6vw, 40px)', fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>98%</div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Client Satisfaction</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 'clamp(28px, 6vw, 40px)', fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>24h</div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Response Time</div>
                                </div>
                            </div>
                        </RevealOnScroll>
                    </div>

                    {/* Right - Benefits Grid */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', minWidth: 0 }}>
                        {benefits.map((benefit, index) => (
                            <BenefitCard key={benefit.title} benefit={benefit} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
