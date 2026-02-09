import React from 'react';
import { mergeClasses } from '@fluentui/react-components';
import { useStyles } from './AnimatedButton.styles';

export const AIClusterIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({ className, ...props }) => {
    const styles = useStyles();

    return (
        <svg
            className={mergeClasses("ai-cluster-icon", className)}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            {...props}
        >
            {/* Main Star: 4-pointed "North Star" */}
            <path
                className={mergeClasses(styles.starBreathing, styles.reducedMotion)}
                d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                fill="currentColor"
            />

            {/* Satellite Dot 1 (Top-Right) */}
            <circle
                className={mergeClasses(styles.satelliteTwinkle, styles.satellite1, styles.reducedMotion)}
                cx="18"
                cy="6"
                r="1.5"
                fill="currentColor"
            />

            {/* Satellite Dot 2 (Bottom-Left) */}
            <circle
                className={mergeClasses(styles.satelliteTwinkle, styles.satellite2, styles.reducedMotion)}
                cx="6"
                cy="18"
                r="1.5"
                fill="currentColor"
            />
        </svg>
    );
};
