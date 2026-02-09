import { makeStyles, shorthands } from '@fluentui/react-components';

export const useStyles = makeStyles({
    // Global/Root Styles & Variables
    root: {
        // Define Custom Tokens (OneUI Brand) as CSS Variables locally
        '--oneuiBrandPrimary': '#00AEEF',
        '--oneuiBrandSecondary': '#001E35',
        '--oneuiAccentAi1': '#7B61FF',
        '--oneuiAccentAi2': '#00F0FF',
        '--oneuiShadowColor': 'rgba(0, 0, 0, 0.2)',
        '--oneuiTransitionSpeed': '0.3s',
        '--oneuiButtonBorderRadius': '9999px',

        // Theme Defaults (Dark)
        '--oneuiBgColor': 'var(--oneuiBrandSecondary)',
        '--oneuiTextColor': '#FFFFFF',
        '--oneuiBorderColor': 'transparent',

        position: 'relative',
        display: 'inline-flex',
        padding: '3px', // Space for the border
        borderRadius: 'var(--oneuiButtonBorderRadius)',
        backgroundColor: 'transparent',
        overflow: 'hidden',
        isolation: 'isolate',
        // Fix for Safari/Webkit border-radius clipping
        WebkitMaskImage: '-webkit-radial-gradient(white, black)',
        maskImage: 'radial-gradient(white, black)',

        // Responsive Behavior for container
        '@media (max-width: 600px)': {
            borderRadius: '50%',
        },
    },

    // Light Theme Overrides (applied via class or attribute selector in component logic)
    themeLight: {
        '--oneuiBgColor': '#FFFFFF',
        '--oneuiTextColor': '#001E35',
        '--oneuiShadowColor': 'rgba(0, 30, 53, 0.15)',
        '--oneuiBorderColor': 'rgba(0, 30, 53, 0.1)',
    },

    // Rainbow Border Animation
    rainbowBorder: {
        content: "''",
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: '200%',
        height: '200%',
        background: `conic-gradient(from 0deg,
      transparent 0%,
      var(--oneuiBrandPrimary) 20%,
      var(--oneuiAccentAi1) 40%,
      var(--oneuiAccentAi2) 60%,
      var(--oneuiBrandPrimary) 80%,
      transparent 100%)`,
        transform: 'translate(-50%, -50%)',
        zIndex: 0,
        opacity: 0,
        transition: 'opacity var(--oneuiTransitionSpeed) ease',
        pointerEvents: 'none',
        animationName: {
            from: { transform: 'translate(-50%, -50%) rotate(0deg)' },
            to: { transform: 'translate(-50%, -50%) rotate(360deg)' },
        },
        animationDuration: '4s',
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
    },

    rainbowBorderVisible: {
        opacity: 1,
    },

    // Main Button
    button: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        backgroundColor: 'var(--oneuiBgColor)',
        color: 'var(--oneuiTextColor)',
        ...shorthands.padding('12px', '24px'), // Medium default
        fontSize: '16px',
        ...shorthands.border('1px', 'solid', 'var(--oneuiBorderColor)'),
        borderRadius: 'var(--oneuiButtonBorderRadius)',
        cursor: 'pointer',
        overflow: 'hidden',
        zIndex: 1,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, background-color 0.3s ease, color 0.3s ease',
        boxShadow: '0 4px 12px var(--oneuiShadowColor)',
        fontFamily: '"Segoe UI", sans-serif',
        fontWeight: 600,
        ...shorthands.outline('none'),

        ':focus-visible': {
            boxShadow: '0 0 0 2px var(--oneuiBgColor), 0 0 0 4px var(--oneuiAccentAi1), 0 4px 12px var(--oneuiShadowColor)',
        },

        ':disabled': {
            opacity: 0.6,
            cursor: 'not-allowed',
            pointerEvents: 'none',
        },

        // Responsive Mobile
        '@media (max-width: 600px)': {
            padding: 0,
            width: '48px',
            height: '48px',
            borderRadius: '50%',
        }
    },

    // Size Variants
    small: {
        ...shorthands.padding('8px', '16px'),
        fontSize: '14px',
    },
    medium: {
        ...shorthands.padding('12px', '24px'),
        fontSize: '16px',
    },
    large: {
        ...shorthands.padding('16px', '32px'),
        fontSize: '18px',
    },

    // Liquid Intelligence Background
    liquidLayer: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '200%',
        height: '100%',
        background: 'linear-gradient(90deg, transparent 0%, rgba(123, 97, 255, 0.2) 50%, transparent 100%)',
        transform: 'translateX(-100%)',
        pointerEvents: 'none',
        zIndex: -1,
        willChange: 'transform',
        animationName: {
            '0%': { transform: 'translateX(-100%)' },
            '100%': { transform: 'translateX(50%)' },
        },
        animationDuration: '3s',
        animationIterationCount: 'infinite',
        animationTimingFunction: 'linear',

        '@media (prefers-reduced-motion: reduce)': {
            animationName: 'none',
            transform: 'translateX(0)',
            background: 'linear-gradient(90deg, transparent 0%, rgba(123, 97, 255, 0.1) 100%)',
        },
    },

    // Magical Spotlight
    spotlightLayer: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        background: 'radial-gradient(circle at var(--mouseX, 50%) var(--mouseY, 50%), rgba(255, 255, 255, 0.15) 0%, transparent 60%)',
        opacity: 0,
        transition: 'opacity 0.3s ease',
        zIndex: 2,
    },
    spotlightVisible: {
        opacity: 1,
    },

    // AI Cluster Icon
    icon: {
        marginRight: '8px',
        flexShrink: 0,
        '@media (max-width: 600px)': {
            marginRight: 0,
        },
    },

    // Content Span
    content: {
        position: 'relative',
        zIndex: 2,
        whiteSpace: 'nowrap',
        '@media (max-width: 600px)': {
            display: 'none',
        },
    },

    // Star Animation
    starBreathing: {
        transformOrigin: 'center',
        animationName: {
            '0%, 100%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 2px var(--oneuiBrandPrimary))' },
            '50%': { transform: 'scale(1.1)', filter: 'drop-shadow(0 0 6px var(--oneuiAccentAi2))' },
        },
        animationDuration: '2s',
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
    },
    starSpin: {
        animationName: {
            from: { transform: 'rotate(0deg) scale(1.1)' },
            to: { transform: 'rotate(360deg) scale(1.1)' },
        },
        animationDuration: '1s',
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
        transformOrigin: 'center',
    },

    // Satellite Animation
    satelliteTwinkle: {
        transformOrigin: 'center',
        animationName: {
            '0%, 100%': { opacity: 0.4, transform: 'scale(0.8)' },
            '50%': { opacity: 1, transform: 'scale(1.2)' },
        },
        animationDuration: '3s',
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
    },

    satellite1: { animationDelay: '0.5s' },
    satellite2: { animationDelay: '1.2s' },

    // Reduced Motion Override
    reducedMotion: {
        '@media (prefers-reduced-motion: reduce)': {
            animationName: 'none !important',
            transition: 'none !important',
        }
    }
});
