'use client';

import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import { RevealOnScroll } from '../ui/AnimatedText';

const services = [
    {
        icon: '🚀',
        title: 'Animated Landing Pages',
        description: 'High-impact landing pages designed to grab attention and convert visitors into customers.',
        features: ['Scroll animations', 'Interactive elements', 'Performance optimized'],
    },
    {
        icon: '🎨',
        title: 'Portfolio Websites',
        description: 'Personal brands for developers, creators, and founders that stand out from the crowd.',
        features: ['Unique designs', 'Case studies', 'Personal branding'],
    },
    {
        icon: '🏢',
        title: 'Startup & Agency Websites',
        description: 'Scalable, modern websites built to grow with your business and impress investors.',
        features: ['Scalable architecture', 'CMS integration', 'Analytics ready'],
    },
    {
        icon: '⚡',
        title: 'Performance & SEO',
        description: 'Fast, responsive, and search-engine optimized experiences that rank and convert.',
        features: ['Core Web Vitals', 'SEO optimization', 'Speed tuning'],
    },
];

export default function Services() {
    return (
        <section id="services" className="section bg-[var(--background)] relative overflow-hidden" style={{ padding: '120px 0' }}>
            {/* Background Effect */}
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-radial from-[rgba(0,212,255,0.08)] to-transparent blur-3xl" />

            <div className="container relative z-10" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
                {/* Section Header */}
                <RevealOnScroll className="text-center" style={{ marginBottom: '64px' }}>
                    <motion.span
                        style={{
                            display: 'inline-block',
                            color: 'var(--accent)',
                            fontSize: '14px',
                            fontWeight: '600',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            marginBottom: '16px'
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Our Services
                    </motion.span>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: '700',
                        marginBottom: '24px',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif'
                    }}>
                        What We <span className="gradient-text">Build</span>
                    </h2>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '18px',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: '1.7'
                    }}>
                        We specialize in creating premium digital experiences that help brands
                        attract attention and convert visitors into customers.
                    </p>
                </RevealOnScroll>

                {/* Services Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '24px'
                }}>
                    {services.map((service, index) => (
                        <GlassCard
                            key={service.title}
                            delay={index * 0.1}
                            className="group cursor-pointer"
                        >
                            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                                {/* Icon */}
                                <motion.div
                                    style={{ fontSize: '48px', marginBottom: '24px' }}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    {service.icon}
                                </motion.div>

                                {/* Title */}
                                <h3 style={{
                                    fontSize: '24px',
                                    fontWeight: 'bold',
                                    marginBottom: '12px',
                                    color: 'white',
                                    transition: 'color 0.3s'
                                }} className="group-hover:text-[var(--accent)]">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p style={{
                                    color: 'var(--text-muted)',
                                    marginBottom: '24px',
                                    lineHeight: '1.6',
                                    flex: '1'
                                }}>
                                    {service.description}
                                </p>

                                {/* Features */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {service.features.map((feature) => (
                                        <span
                                            key={feature}
                                            style={{
                                                padding: '4px 12px',
                                                fontSize: '12px',
                                                fontWeight: '500',
                                                borderRadius: '9999px',
                                                background: 'rgba(0,212,255,0.1)',
                                                color: 'var(--accent)',
                                                border: '1px solid rgba(0,212,255,0.2)'
                                            }}
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
