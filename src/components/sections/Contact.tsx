'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { RevealOnScroll } from '../ui/AnimatedText';
import Button from '../ui/Button';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        project: '',
        budget: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', project: '', budget: '' });

        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <section id="contact" className="bg-[var(--background)] relative overflow-hidden" style={{ padding: '120px 0' }}>
            {/* Background */}
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-radial from-[rgba(0,212,255,0.1)] to-transparent blur-3xl" />

            <div className="relative z-10" style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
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
                        Get In Touch
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: '700',
                        marginBottom: '24px',
                        fontFamily: 'var(--font-prompt), Prompt, sans-serif'
                    }}>
                        Let&apos;s Build Your <span className="gradient-text">Website</span>
                    </h2>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '18px',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: '1.7'
                    }}>
                        Ready to transform your online presence? Tell us about your project
                        and we&apos;ll get back to you within 24 hours.
                    </p>
                </RevealOnScroll>

                {/* Form */}
                <RevealOnScroll delay={0.2}>
                    <motion.form
                        onSubmit={handleSubmit}
                        className="glass-card"
                        style={{
                            padding: '48px',
                            boxShadow: '0 0 60px rgba(0,212,255,0.1), 0 25px 50px rgba(0,0,0,0.4)'
                        }}
                    >
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '24px' }}>
                            {/* Name */}
                            <div>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: 'white', marginBottom: '8px' }}>
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="John Doe"
                                    required
                                    className="glass-input"
                                    style={{ padding: '16px 20px' }}
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: 'white', marginBottom: '8px' }}>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="john@company.com"
                                    required
                                    className="glass-input"
                                    style={{ padding: '16px 20px' }}
                                />
                            </div>
                        </div>

                        {/* Project Description */}
                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: 'white', marginBottom: '8px' }}>
                                Tell Us About Your Project
                            </label>
                            <textarea
                                value={formData.project}
                                onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                                placeholder="Describe your project, goals, and timeline..."
                                rows={4}
                                required
                                className="glass-input"
                                style={{ padding: '16px 20px', resize: 'none' }}
                            />
                        </div>

                        {/* Budget */}
                        <div style={{ marginBottom: '32px' }}>
                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: 'white', marginBottom: '8px' }}>
                                Budget Range <span style={{ color: 'var(--text-muted)' }}>(Optional)</span>
                            </label>
                            <select
                                value={formData.budget}
                                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                className="glass-input"
                                style={{ padding: '16px 20px', cursor: 'pointer' }}
                            >
                                <option value="" style={{ background: 'var(--background)' }}>Select a range</option>
                                <option value="1k-3k" style={{ background: 'var(--background)' }}>$1,000 - $3,000</option>
                                <option value="3k-5k" style={{ background: 'var(--background)' }}>$3,000 - $5,000</option>
                                <option value="5k-10k" style={{ background: 'var(--background)' }}>$5,000 - $10,000</option>
                                <option value="10k+" style={{ background: 'var(--background)' }}>$10,000+</option>
                            </select>
                        </div>

                        {/* Submit Button */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                            <Button
                                type="submit"
                                variant="primary"
                            >
                                {isSubmitting ? (
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <motion.span
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                            style={{ width: '20px', height: '20px', border: '2px solid rgba(0,0,0,0.3)', borderTopColor: '#000', borderRadius: '50%' }}
                                        />
                                        Sending...
                                    </span>
                                ) : (
                                    <>
                                        Send Message
                                        <svg style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </>
                                )}
                            </Button>

                            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                                Free consultation • No commitment
                            </p>
                        </div>

                        {/* Success Message */}
                        {isSubmitted && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{
                                    marginTop: '24px',
                                    padding: '16px',
                                    borderRadius: '12px',
                                    background: 'rgba(0,212,255,0.1)',
                                    border: '1px solid rgba(0,212,255,0.3)',
                                    textAlign: 'center'
                                }}
                            >
                                <p style={{ color: 'var(--accent)', fontWeight: '500' }}>
                                    ✓ Message sent successfully! We&apos;ll be in touch soon.
                                </p>
                            </motion.div>
                        )}
                    </motion.form>
                </RevealOnScroll>

                {/* Alternative Contact */}
                <RevealOnScroll delay={0.3} style={{ textAlign: 'center', marginTop: '48px' }}>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>
                        Prefer to chat directly?
                    </p>
                    <a
                        href="mailto:antigravitonlabs@gmail.com"
                        style={{ color: 'var(--accent)', fontWeight: '500', textDecoration: 'none' }}
                    >
                        antigravitonlabs@gmail.com
                    </a>
                </RevealOnScroll>
            </div>
        </section>
    );
}
