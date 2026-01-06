'use client';

import { motion } from 'framer-motion';
import { RevealOnScroll } from '../ui/AnimatedText';
import Button from '../ui/Button';

// Portfolio pricing tiers
const portfolioPricing = [
    {
        title: 'Basic Portfolio',
        price: '$400–$600',
        pricePrefix: 'Starting from',
        popular: false,
        features: [
            'Clean static design',
            'Responsive layout',
            'Fast performance',
            'Minimal animations',
            '1–3 pages',
        ],
        cta: 'Discuss This Plan',
    },
    {
        title: 'Animated Portfolio',
        price: '$900–$1,400',
        pricePrefix: 'Starting from',
        popular: true,
        popularLabel: 'MOST POPULAR',
        features: [
            'Custom UI design',
            'Smooth animations (Framer Motion)',
            'Scroll interactions',
            'Premium typography',
            '3–5 sections',
        ],
        cta: 'Get Started',
    },
    {
        title: 'Premium / 3D Portfolio',
        price: '$2,000+',
        pricePrefix: 'Starting from',
        popular: false,
        features: [
            'Advanced animations',
            '3D / WebGL elements',
            'High-end interactions',
            'Fully custom experience',
        ],
        cta: 'Discuss This Plan',
    },
];

// Landing page pricing tiers
const landingPricing = [
    {
        title: 'Standard Landing Page',
        price: '$1,200',
        pricePrefix: 'Starting from',
        popular: false,
        features: [
            'Conversion-focused layout',
            'Modern UI design',
            'CTA optimization',
            'Fast loading speed',
        ],
        cta: 'Discuss This Plan',
    },
    {
        title: 'Animated Conversion Page',
        price: '$2,000–$2,800',
        pricePrefix: 'Starting from',
        popular: true,
        popularLabel: 'BEST FOR STARTUPS',
        features: [
            'Scroll storytelling',
            'Interactive sections',
            'Advanced motion design',
            'Conversion optimization',
        ],
        cta: 'Get Started',
    },
    {
        title: 'Premium SaaS Page',
        price: '$3,500+',
        pricePrefix: 'Starting from',
        popular: false,
        features: [
            'GSAP-powered animations',
            'Brand storytelling',
            'High-end visual polish',
            'Performance optimized',
        ],
        cta: 'Discuss This Plan',
    },
];

interface PricingCardProps {
    title: string;
    price: string;
    pricePrefix: string;
    popular: boolean;
    popularLabel?: string;
    features: string[];
    cta: string;
    index: number;
}

function PricingCard({ title, price, pricePrefix, popular, popularLabel, features, cta, index }: PricingCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            style={{
                position: 'relative',
                background: popular ? 'rgba(0, 212, 255, 0.05)' : 'var(--glass-bg)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: popular ? '1px solid rgba(0, 212, 255, 0.3)' : '1px solid var(--glass-border)',
                borderRadius: '20px',
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: popular ? '0 0 60px rgba(0, 212, 255, 0.15)' : 'none',
            }}
            className="group hover:border-[rgba(0,212,255,0.3)] hover:shadow-[0_0_40px_rgba(0,212,255,0.1)]"
        >
            {/* Popular Badge */}
            {popular && popularLabel && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                        position: 'absolute',
                        top: '-12px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: 'linear-gradient(135deg, var(--accent), #22d3ee)',
                        color: '#000',
                        padding: '6px 16px',
                        borderRadius: '9999px',
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.05em',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {popularLabel}
                </motion.div>
            )}

            {/* Title */}
            <h4 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: 'white',
                marginBottom: '16px',
                marginTop: popular ? '8px' : 0,
            }}>
                {title}
            </h4>

            {/* Price */}
            <div style={{ marginBottom: '24px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    {pricePrefix}
                </span>
                <span style={{
                    fontSize: '32px',
                    fontWeight: '700',
                    color: popular ? 'var(--accent)' : 'white',
                    fontFamily: 'var(--font-prompt), Prompt, sans-serif',
                }}>
                    {price}
                </span>
            </div>

            {/* Features */}
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1, marginBottom: '24px' }}>
                {features.map((feature, i) => (
                    <li
                        key={i}
                        style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '12px',
                            marginBottom: '12px',
                            fontSize: '14px',
                            color: 'var(--text-muted)',
                            lineHeight: '1.5',
                        }}
                    >
                        <svg
                            style={{ width: '16px', height: '16px', color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                    </li>
                ))}
            </ul>

            {/* CTA */}
            <Button
                variant={popular ? 'primary' : 'secondary'}
                href="#contact"
                style={{ width: '100%', justifyContent: 'center' }}
            >
                {cta}
            </Button>
        </motion.div>
    );
}

export default function Pricing() {
    return (
        <section id="pricing" className="relative overflow-hidden" style={{ padding: '120px 0', background: 'var(--background)' }}>
            {/* Background Effects */}
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-gradient-radial from-[rgba(0,212,255,0.08)] to-transparent blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-radial from-[rgba(0,140,255,0.06)] to-transparent blur-3xl" />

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
                        marginBottom: '16px',
                    }}>
                        Transparent Pricing
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: '700',
                        marginBottom: '24px',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif',
                    }}>
                        Project <span className="gradient-text">Pricing</span>
                    </h2>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '18px',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: '1.7',
                    }}>
                        Flexible pricing based on design depth, animations, and project scope.
                    </p>
                </RevealOnScroll>

                {/* Portfolio Websites Section */}
                <RevealOnScroll delay={0.1} style={{ marginBottom: '80px' }}>
                    <h3 style={{
                        fontSize: '24px',
                        fontWeight: '600',
                        color: 'white',
                        marginBottom: '32px',
                        textAlign: 'center',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif',
                    }}>
                        <span style={{ color: 'var(--accent)' }}></span> Portfolio Websites
                    </h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '24px',
                    }}>
                        {portfolioPricing.map((plan, index) => (
                            <PricingCard key={plan.title} {...plan} index={index} />
                        ))}
                    </div>
                </RevealOnScroll>

                {/* Landing Pages Section */}
                <RevealOnScroll delay={0.2} style={{ marginBottom: '80px' }}>
                    <h3 style={{
                        fontSize: '24px',
                        fontWeight: '600',
                        color: 'white',
                        marginBottom: '32px',
                        textAlign: 'center',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif',
                    }}>
                        <span style={{ color: 'var(--accent)' }}></span> Landing Pages
                    </h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '24px',
                    }}>
                        {landingPricing.map((plan, index) => (
                            <PricingCard key={plan.title} {...plan} index={index} />
                        ))}
                    </div>
                </RevealOnScroll>

                {/* Custom Projects Section */}
                <RevealOnScroll delay={0.3}>
                    <h3 style={{
                        fontSize: '24px',
                        fontWeight: '600',
                        color: 'white',
                        marginBottom: '32px',
                        textAlign: 'center',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif',
                    }}>
                        <span style={{ color: 'var(--accent)' }}></span> Custom Web Applications
                    </h3>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{
                            maxWidth: '800px',
                            margin: '0 auto',
                            background: 'linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(0,140,255,0.04) 100%)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            border: '1px solid rgba(0, 212, 255, 0.2)',
                            borderRadius: '24px',
                            padding: '48px',
                            textAlign: 'center',
                        }}
                        className="hover:border-[rgba(0,212,255,0.4)] hover:shadow-[0_0_60px_rgba(0,212,255,0.15)]"
                    >
                        <h4 style={{
                            fontSize: '28px',
                            fontWeight: '700',
                            color: 'white',
                            marginBottom: '8px',
                            fontFamily: 'var(--font-prompt), Prompt, sans-serif',
                        }}>
                            Custom Web Applications
                        </h4>
                        <div style={{
                            fontSize: '40px',
                            fontWeight: '800',
                            color: 'var(--accent)',
                            marginBottom: '16px',
                            fontFamily: 'var(--font-prompt), Prompt, sans-serif',
                        }}>
                            Custom Pricing
                        </div>
                        <p style={{
                            color: 'var(--text-muted)',
                            fontSize: '16px',
                            marginBottom: '32px',
                            maxWidth: '500px',
                            margin: '0 auto 32px',
                            lineHeight: '1.7',
                        }}>
                            Every project is unique. Pricing is based on features, modules, and timeline.
                        </p>

                        {/* Features Grid */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                            gap: '16px',
                            marginBottom: '32px',
                        }}>
                            {['Admin panels', 'Authentication', 'APIs & integrations', 'Dashboards', 'Scalable architecture'].map((feature, i) => (
                                <div
                                    key={i}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '8px',
                                        padding: '12px 16px',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: '12px',
                                        border: '1px solid rgba(255,255,255,0.05)',
                                    }}
                                >
                                    <svg
                                        style={{ width: '16px', height: '16px', color: 'var(--accent)' }}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{feature}</span>
                                </div>
                            ))}
                        </div>

                        <Button variant="primary" href="#contact">
                            Request a Quote
                            <svg style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Button>
                    </motion.div>
                </RevealOnScroll>

                {/* Bottom Note */}
                <RevealOnScroll delay={0.4} style={{ textAlign: 'center', marginTop: '64px' }}>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '14px',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: '1.7',
                    }}>
                        All prices are starting estimates. Final pricing depends on project complexity,
                        timeline, and specific requirements. <span style={{ color: 'var(--accent)' }}>Let&apos;s discuss your vision.</span>
                    </p>
                </RevealOnScroll>
            </div>
        </section>
    );
}
