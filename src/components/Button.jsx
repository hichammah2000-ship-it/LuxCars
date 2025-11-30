import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import '../styles/global.css'; // Ensure global styles are available if needed, though we use inline styles/classes mostly

// Note: We are using a mix of CSS modules/global CSS and inline styles for simplicity in this demo,
// but ideally we would stick to one. Since I set up global CSS variables, I will use them.

const Button = ({
    children,
    variant = 'primary',
    className,
    onClick,
    ...props
}) => {
    const baseStyles = {
        padding: '1rem 2rem',
        fontSize: '0.9rem',
        letterSpacing: '1px',
        textTransform: 'uppercase',
        fontWeight: 500,
        borderRadius: '0px', // Sharp edges for luxury feel
        transition: 'all 0.3s ease',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        cursor: 'pointer'
    };

    const variants = {
        primary: {
            background: 'var(--color-accent)',
            color: '#000',
            border: '1px solid var(--color-accent)',
        },
        outline: {
            background: 'transparent',
            color: 'var(--color-text-primary)',
            border: '1px solid var(--color-border)',
        },
        ghost: {
            background: 'transparent',
            color: 'var(--color-text-primary)',
            border: 'none',
        }
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ ...baseStyles, ...variants[variant] }}
            className={className}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
