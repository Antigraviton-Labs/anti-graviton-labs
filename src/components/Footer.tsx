'use client';

import { motion } from 'framer-motion';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        services: [
            { name: 'Landing Pages', href: '#services' },
            { name: 'Portfolio Sites', href: '#services' },
            { name: 'Startup Websites', href: '#services' },
            { name: 'SEO Optimization', href: '#services' },
        ],
        company: [
            { name: 'Our Work', href: '#work' },
            { name: 'About Us', href: '#about' },
            { name: 'Team', href: '#team' },
            { name: 'Contact', href: '#contact' },
        ],
    };

    const socialLinks = [
        {
            name: 'Twitter',
            href: 'https://x.com/antigravtionlab',
            icon: (
                <svg style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
            )
        },
        {
            name: 'LinkedIn',
            href: 'https://www.linkedin.com/company/antigraviton-labs/',
            icon: (
                <svg style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            )
        },
        {
            name: 'GitHub',
            href: '#',
            icon: (
                <svg style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
            )
        }
    ];

    return (
        <footer style={{ background: 'rgba(5,5,8,0.95)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '64px 24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px' }}>
                    {/* Brand */}
                    <div style={{ gridColumn: 'span 2' }}>
                        <motion.a
                            href="#"
                            style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', textDecoration: 'none' }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, var(--accent), #22d3ee)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <span style={{ color: '#000', fontWeight: 'bold', fontSize: '18px' }}>G</span>
                            </div>
                            <span style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '-0.02em', color: 'white' }}>
                                AntiGraviton<span style={{ color: 'var(--accent)' }}>Labs</span>
                            </span>
                        </motion.a>
                        <p style={{ color: 'var(--text-muted)', maxWidth: '350px', marginBottom: '24px', lineHeight: '1.7' }}>
                            Designs That Pull Attention. Experiences That Convert. We build premium,
                            animated websites that help brands stand out and convert visitors into customers.
                        </p>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '12px',
                                        background: 'rgba(255,255,255,0.05)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--text-muted)',
                                        transition: 'all 0.3s'
                                    }}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 style={{ color: 'white', fontWeight: '600', marginBottom: '24px' }}>Services</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {footerLinks.services.map((link) => (
                                <li key={link.name} style={{ marginBottom: '12px' }}>
                                    <a
                                        href={link.href}
                                        style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.3s' }}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 style={{ color: 'white', fontWeight: '600', marginBottom: '24px' }}>Company</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {footerLinks.company.map((link) => (
                                <li key={link.name} style={{ marginBottom: '12px' }}>
                                    <a
                                        href={link.href}
                                        style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.3s' }}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    marginTop: '48px',
                    paddingTop: '32px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px'
                }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                        © {currentYear} AntiGraviton Labs. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <a href="#" style={{ color: 'var(--text-muted)', fontSize: '14px', textDecoration: 'none', transition: 'color 0.3s' }}>
                            Privacy Policy
                        </a>
                        <a href="#" style={{ color: 'var(--text-muted)', fontSize: '14px', textDecoration: 'none', transition: 'color 0.3s' }}>
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
