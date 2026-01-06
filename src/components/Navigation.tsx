'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './ui/Button';

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
            // Close mobile menu when resizing to desktop
            if (window.innerWidth >= 768) {
                setIsMobileMenuOpen(false);
            }
        };

        // Initial check
        handleResize();

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const navLinks = [
        { name: 'Services', href: '#services' },
        { name: 'Work', href: '#work' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'About', href: '#about' },
        { name: 'Team', href: '#team' },
        { name: 'Contact', href: '#contact' },
    ];

    const handleNavClick = (href: string) => {
        setIsMobileMenuOpen(false);
        // Smooth scroll to section
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.header
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                transition: 'all 0.5s',
                background: isScrolled || isMobileMenuOpen ? 'rgba(5,5,8,0.95)' : 'transparent',
                backdropFilter: isScrolled || isMobileMenuOpen ? 'blur(20px)' : 'none',
                WebkitBackdropFilter: isScrolled || isMobileMenuOpen ? 'blur(20px)' : 'none',
                borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.05)' : 'none'
            }}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
            <nav style={{
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                {/* Logo */}
                <motion.a
                    href="#"
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}
                    whileHover={{ scale: 1.02 }}
                    onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setIsMobileMenuOpen(false);
                    }}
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
                        <span style={{ color: '#000', fontWeight: 'bold', fontSize: '18px' }}>A</span>
                    </div>
                    <span style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '-0.02em', color: 'white' }}>
                        AntiGraviton<span style={{ color: 'var(--accent)' }}>Labs</span>
                    </span>
                </motion.a>

                {/* Desktop Navigation - Hidden on mobile */}
                {!isMobile && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                        {navLinks.map((link, index) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                style={{
                                    color: 'var(--text-muted)',
                                    textDecoration: 'none',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    transition: 'color 0.3s',
                                    position: 'relative'
                                }}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -2, color: '#fff' }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick(link.href);
                                }}
                            >
                                {link.name}
                            </motion.a>
                        ))}
                    </div>
                )}

                {/* CTA Button - Hidden on mobile */}
                {!isMobile && (
                    <Button variant="primary" href="#contact">
                        Get Quote
                    </Button>
                )}

                {/* Mobile Menu Button - Only shown on mobile */}
                {isMobile && (
                    <button
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            width: '44px',
                            height: '44px',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            padding: 0
                        }}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <motion.span
                            style={{
                                width: '20px',
                                height: '2px',
                                background: 'white',
                                borderRadius: '2px',
                                display: 'block'
                            }}
                            animate={{
                                rotate: isMobileMenuOpen ? 45 : 0,
                                y: isMobileMenuOpen ? 8 : 0
                            }}
                            transition={{ duration: 0.2 }}
                        />
                        <motion.span
                            style={{
                                width: '20px',
                                height: '2px',
                                background: 'white',
                                borderRadius: '2px',
                                display: 'block'
                            }}
                            animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                            transition={{ duration: 0.2 }}
                        />
                        <motion.span
                            style={{
                                width: '20px',
                                height: '2px',
                                background: 'white',
                                borderRadius: '2px',
                                display: 'block'
                            }}
                            animate={{
                                rotate: isMobileMenuOpen ? -45 : 0,
                                y: isMobileMenuOpen ? -8 : 0
                            }}
                            transition={{ duration: 0.2 }}
                        />
                    </button>
                )}
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && isMobile && (
                    <motion.div
                        style={{
                            position: 'fixed',
                            left: 0,
                            right: 0,
                            top: '73px',
                            bottom: 0,
                            background: 'rgba(5,5,8,0.98)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            zIndex: 999,
                            overflowY: 'auto'
                        }}
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                            gap: '24px',
                            padding: '48px 24px',
                            minHeight: '100%'
                        }}>
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    style={{
                                        fontSize: '28px',
                                        fontWeight: '600',
                                        color: 'white',
                                        textDecoration: 'none',
                                        padding: '12px 24px',
                                        borderRadius: '12px',
                                        width: '100%',
                                        maxWidth: '300px',
                                        textAlign: 'center',
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        transition: 'all 0.3s'
                                    }}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.08, duration: 0.4 }}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNavClick(link.href);
                                    }}
                                    whileHover={{
                                        background: 'rgba(0,212,255,0.1)',
                                        borderColor: 'rgba(0,212,255,0.3)'
                                    }}
                                >
                                    {link.name}
                                </motion.a>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: navLinks.length * 0.08, duration: 0.4 }}
                                style={{ marginTop: '16px' }}
                            >
                                <Button
                                    variant="primary"
                                    href="#contact"
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        const element = document.querySelector('#contact');
                                        if (element) {
                                            element.scrollIntoView({ behavior: 'smooth' });
                                        }
                                    }}
                                >
                                    Get Free Quote
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
