'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RevealOnScroll } from '../ui/AnimatedText';
import Image from 'next/image';

const categories = ['All', 'Landing Pages', 'Portfolios', 'Full Stack'];

const projects = [
    {
        id: 5,
        title: 'Creative Jwellery Landing Page',
        category: 'Landing Pages',
        description: 'Minimalist developer portfolio with stunning animations and project showcases.',
        tech: ['Next.js', 'Framer Motion', 'MDX'],
        result: 'Featured on Awwwards',
        image: '/landing-page-1.png',
        isGradient: false,
        link: 'https://celebratex.vercel.app/',
    },
    {
        id: 2,
        title: 'Earbuds Landing Page',
        category: 'Landing Pages',
        description: 'Premium e-commerce landing page with immersive animations and stunning visuals.',
        tech: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
        result: '3.2x conversion rate improvement',
        image: '/earbud.png',
        isGradient: false,
        link: 'https://rehan2113.github.io/UiTemplates/earbud-resp.html',
    },
    {
        id: 3,
        title: 'Client Portfolio',
        category: 'Portfolios',
        description: 'Creative portfolio for a design studio showcasing their best work with smooth transitions.',
        tech: ['Next.js', 'Three.js', 'Framer Motion'],
        result: '200+ client inquiries in first month',
        image: '/portfolio-1.png',
        isGradient: false,
        link: 'https://sample-portfolio-maroof.netlify.app/',
    },
    {
        id: 4,
        title: 'Car Landing Page',
        category: 'Landing Pages',
        description: 'High-converting automotive landing page with micro-interactions and smooth scroll experience.',
        tech: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
        result: '58% increase in signups',
        image: '/car.png',
        isGradient: false,
        link: 'https://rehan2113.github.io/UiTemplates/car.html',
    }

];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <section id="work" className="bg-[rgba(5,5,10,1)] relative overflow-hidden" style={{ padding: '120px 0' }}>
            {/* Background */}
            <div className="absolute inset-0 bg-grid opacity-20" />

            <div className="relative z-10" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
                {/* Section Header */}
                <RevealOnScroll style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <span style={{
                        display: 'inline-block',
                        color: 'var(--accent)',
                        fontSize: '14px',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: '16px'
                    }}>
                        Portfolio
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: '700',
                        marginBottom: '24px',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif'
                    }}>
                        Our <span className="gradient-text">Work</span>
                    </h2>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '18px',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: '1.7'
                    }}>
                        Explore our latest projects. Each one crafted with attention to detail,
                        performance, and stunning animations.
                    </p>
                </RevealOnScroll>

                {/* Category Filter */}
                <RevealOnScroll delay={0.1} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', marginBottom: '48px' }}>
                    {categories.map((category) => (
                        <motion.button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            style={{
                                padding: '10px 20px',
                                borderRadius: '9999px',
                                fontSize: '14px',
                                fontWeight: '500',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                background: activeCategory === category ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
                                color: activeCategory === category ? '#000' : 'var(--text-muted)'
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {category}
                        </motion.button>
                    ))}
                </RevealOnScroll>

                {/* Projects Grid */}
                <motion.div
                    layout
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '24px'
                    }}
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group"
                                onClick={() => {
                                    if (project.link) {
                                        window.open(project.link, '_blank', 'noopener,noreferrer');
                                    }
                                }}
                            >
                                <div className="glass-card" style={{ overflow: 'hidden', cursor: project.link ? 'pointer' : 'default', height: '100%', display: 'flex', flexDirection: 'column', padding: 0 }}>
                                    {/* Project Image/Gradient */}
                                    <div
                                        style={{
                                            height: '192px',
                                            width: '100%',
                                            position: 'relative',
                                            overflow: 'hidden',
                                            background: project.isGradient ? project.image : '#1a1a2e'
                                        }}
                                    >
                                        {!project.isGradient && (
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                style={{ objectFit: 'cover', objectPosition: 'top' }}
                                            />
                                        )}
                                        <div style={{
                                            position: 'absolute',
                                            inset: 0,
                                            background: 'rgba(0,0,0,0.3)',
                                            opacity: 0,
                                            transition: 'opacity 0.3s',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }} className="group-hover:opacity-100">
                                            {project.link && (
                                                <div style={{
                                                    width: '48px',
                                                    height: '48px',
                                                    borderRadius: '50%',
                                                    background: 'rgba(255,255,255,0.2)',
                                                    backdropFilter: 'blur(4px)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center'
                                                }}>
                                                    <svg style={{ width: '20px', height: '20px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                        <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--accent)', marginBottom: '8px' }}>
                                            {project.category}
                                        </span>
                                        <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: 'white', marginBottom: '8px', transition: 'color 0.3s' }} className="group-hover:text-[var(--accent)]">
                                            {project.title}
                                        </h3>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px', lineHeight: '1.6', flex: 1 }}>
                                            {project.description}
                                        </p>

                                        {/* Tech Stack */}
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                                            {project.tech.map((t) => (
                                                <span
                                                    key={t}
                                                    style={{
                                                        padding: '4px 8px',
                                                        fontSize: '12px',
                                                        borderRadius: '4px',
                                                        background: 'rgba(255,255,255,0.05)',
                                                        color: 'var(--text-muted)'
                                                    }}
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Result */}
                                        <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <svg style={{ width: '16px', height: '16px', color: '#4ade80' }} fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span style={{ fontSize: '14px', color: '#4ade80', fontWeight: '500' }}>
                                                    {project.result}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
