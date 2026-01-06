'use client';

import { motion } from 'framer-motion';
import { RevealOnScroll } from '../ui/AnimatedText';

// Client/Brand logos (represented as text logos for demo)
const clients = [
    { name: 'FlowStack', initials: 'FS' },
    { name: 'NovaTech', initials: 'NT' },
    { name: 'Artisan Studio', initials: 'AS' },
    { name: 'DevCraft', initials: 'DC' },
    { name: 'Pulse Digital', initials: 'PD' },
    { name: 'LaunchPad', initials: 'LP' },
    { name: 'Minimal Labs', initials: 'ML' },
    { name: 'CodeSync', initials: 'CS' },
];

// Category badges
const categories = [
    'SaaS Startups',
    'Founders',
    'Creators',
    'Developers',
    'Agencies',
    'Local Businesses',
];

// Safe metrics
const metrics = [
    { value: '15+', label: 'Projects Built' },
    { value: '10+', label: 'Design Concepts' },
    { value: '7–10', label: 'Days Avg Delivery' },
];

export default function TrustedBy() {
    return (
        <section className="relative overflow-hidden" style={{ padding: '100px 0', background: 'rgba(5,5,10,0.95)' }}>
            {/* Background Effects */}
            <div className="absolute inset-0 bg-grid opacity-15" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-[rgba(0,212,255,0.05)] to-transparent blur-3xl" />

            <div className="relative z-10" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
                {/* Section Header */}
                <RevealOnScroll style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <span style={{
                        display: 'inline-block',
                        color: 'var(--accent)',
                        fontSize: '13px',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        marginBottom: '16px',
                    }}>
                        Early Collaborations
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                        fontWeight: '700',
                        marginBottom: '16px',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif',
                    }}>
                        Trusted <span className="gradient-text">By</span>
                    </h2>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '16px',
                        maxWidth: '500px',
                        margin: '0 auto',
                        lineHeight: '1.7',
                    }}>
                        Startups, creators, and early-stage brands we&apos;ve collaborated with.
                    </p>
                </RevealOnScroll>

                {/* Client Logo Grid */}
                <RevealOnScroll delay={0.1} style={{ marginBottom: '40px' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                        gap: '16px',
                        maxWidth: '900px',
                        margin: '0 auto',
                    }}>
                        {clients.map((client, index) => (
                            <motion.div
                                key={client.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                whileHover={{
                                    scale: 1.05,
                                    transition: { duration: 0.2 }
                                }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '24px 16px',
                                    background: 'rgba(255,255,255,0.02)',
                                    border: '1px solid rgba(255,255,255,0.05)',
                                    borderRadius: '12px',
                                    cursor: 'default',
                                    transition: 'all 0.3s ease',
                                }}
                                className="group hover:border-[rgba(0,212,255,0.2)] hover:bg-[rgba(0,212,255,0.03)]"
                            >
                                {/* Logo Placeholder */}
                                <div
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '10px',
                                        background: 'rgba(255,255,255,0.05)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: '12px',
                                        fontSize: '16px',
                                        fontWeight: '700',
                                        color: 'rgba(255,255,255,0.4)',
                                        transition: 'all 0.3s ease',
                                    }}
                                    className="group-hover:bg-[rgba(0,212,255,0.1)] group-hover:text-[var(--accent)]"
                                >
                                    {client.initials}
                                </div>
                                <span
                                    style={{
                                        fontSize: '13px',
                                        fontWeight: '500',
                                        color: 'rgba(255,255,255,0.5)',
                                        transition: 'color 0.3s ease',
                                        textAlign: 'center',
                                    }}
                                    className="group-hover:text-white"
                                >
                                    {client.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </RevealOnScroll>

                {/* Disclaimer */}
                <RevealOnScroll delay={0.2} style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <p style={{
                        fontSize: '12px',
                        color: 'rgba(255,255,255,0.35)',
                        fontStyle: 'italic',
                    }}>
                        Includes early clients, personal brands, and concept projects.
                    </p>
                </RevealOnScroll>

                {/* Category Badges */}
                <RevealOnScroll delay={0.25} style={{ marginBottom: '48px' }}>
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '10px',
                    }}>
                        {categories.map((category, index) => (
                            <motion.span
                                key={category}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                                style={{
                                    padding: '8px 16px',
                                    fontSize: '12px',
                                    fontWeight: '500',
                                    color: 'var(--text-muted)',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.06)',
                                    borderRadius: '20px',
                                }}
                            >
                                {category}
                            </motion.span>
                        ))}
                    </div>
                </RevealOnScroll>

                {/* Mini Metrics */}
                <RevealOnScroll delay={0.3}>
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '48px',
                        paddingTop: '32px',
                        borderTop: '1px solid rgba(255,255,255,0.05)',
                    }}>
                        {metrics.map((metric, index) => (
                            <motion.div
                                key={metric.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                                style={{ textAlign: 'center' }}
                            >
                                <div style={{
                                    fontSize: '32px',
                                    fontWeight: '700',
                                    color: 'var(--accent)',
                                    marginBottom: '4px',
                                    fontFamily: 'var(--font-prompt), Prompt, sans-serif',
                                }}>
                                    {metric.value}
                                </div>
                                <div style={{
                                    fontSize: '13px',
                                    color: 'var(--text-muted)',
                                    fontWeight: '500',
                                }}>
                                    {metric.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </RevealOnScroll>
            </div>
        </section>
    );
}
