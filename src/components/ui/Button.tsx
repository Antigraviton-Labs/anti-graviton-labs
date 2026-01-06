'use client';

import { motion } from 'framer-motion';
import { ReactNode, CSSProperties } from 'react';

interface ButtonProps {
    children: ReactNode;
    variant?: 'primary' | 'secondary';
    className?: string;
    onClick?: () => void;
    type?: 'button' | 'submit';
    href?: string;
    style?: CSSProperties;
}

export default function Button({
    children,
    variant = 'primary',
    className = '',
    onClick,
    type = 'button',
    href,
    style
}: ButtonProps) {
    const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';

    const buttonContent = (
        <motion.button
            type={type}
            className={`${baseClass} ${className} relative font-semibold text-base`}
            onClick={onClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            style={style}
        >
            <span className="relative z-10 flex items-center justify-center gap-2">
                {children}
            </span>
        </motion.button>
    );

    if (href) {
        return (
            <a href={href} className="inline-block" style={style}>
                {buttonContent}
            </a>
        );
    }

    return buttonContent;
}
