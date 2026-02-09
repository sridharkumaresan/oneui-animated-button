
import React, { useRef, useEffect } from 'react';
import { FluentProvider, webLightTheme, mergeClasses } from '@fluentui/react-components';
import { AIClusterIcon } from './AIClusterIcon';
import { useStyles } from './AnimatedButton.styles';

export interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * The content of the button
   * @default 'Click Me'
   */
  text?: string;
  /**
   * Custom color overrides
   */
  colors?: {
    primary?: string;
    secondary?: string;
    accent1?: string;
    accent2?: string;
    background?: string;
  };
  /**
   * The visual theme of the button
   * @default 'dark'
   */
  theme?: 'light' | 'dark' | 'system';
  /**
   * The size of the button
   * @default 'medium'
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Shows a loading state
   * @default false
   */
  loading?: boolean;
}

export const AnimatedButton = React.forwardRef<HTMLButtonElement, AnimatedButtonProps>(({
  text = 'Click Me',
  colors,
  style,
  theme = 'dark',
  size = 'medium',
  loading = false,
  children,
  disabled,
  className,
  ...props
}, ref) => {
  const internalRef = useRef<HTMLButtonElement>(null);
  const styles = useStyles();

  // Combine refs
  React.useImperativeHandle(ref, () => internalRef.current!, []);

  // Magical Spotlight Effect: Track mouse movement with RAF for performance
  useEffect(() => {
    const button = internalRef.current;
    if (!button) return;

    let rafId: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (rafId) return; // throttling: wait for next frame

      rafId = requestAnimationFrame(() => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        button.style.setProperty('--mouseX', `${x} px`);
        button.style.setProperty('--mouseY', `${y} px`);
        rafId = null;
      });
    };

    button.addEventListener('mousemove', handleMouseMove);

    return () => {
      button.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Apply custom colors if provided
  const customVars = {
    ...(colors?.primary && { '--oneuiBrandPrimary': colors.primary }),
    ...(colors?.secondary && { '--oneuiBrandSecondary': colors.secondary }),
    ...(colors?.accent1 && { '--oneuiAccentAi1': colors.accent1 }),
    ...(colors?.accent2 && { '--oneuiAccentAi2': colors.accent2 }),
    ...(colors?.background && { '--oneuiBgColor': colors.background }),
    ...style,
  } as React.CSSProperties;

  return (
    <FluentProvider theme={webLightTheme}>
      <div
        className={mergeClasses(
          styles.root,
          theme === 'light' && styles.themeLight
        )}
        style={customVars}
        data-testid="animated-button-container"
      >
        <div
          className={mergeClasses(
            styles.rainbowBorder,
            (!loading && !disabled) && styles.rainbowBorderVisible,
            styles.reducedMotion
          )}
        />

        <button
          ref={internalRef}
          className={mergeClasses(
            styles.button,
            styles[size],
            className
          )}
          disabled={disabled || loading}
          aria-busy={loading}
          {...props}
        >
          <div className={mergeClasses(styles.liquidLayer, styles.reducedMotion)} aria-hidden="true"></div>
          <div
            className={mergeClasses(
              styles.spotlightLayer,
              (!disabled && !loading) && styles.spotlightVisible
            )}
            aria-hidden="true"
          ></div>

          {/* AI Cluster Icon */}
          <AIClusterIcon className={styles.icon} />

          <span className={styles.content}>{text}</span>
          {children}
        </button>
      </div>
    </FluentProvider>
  );
});

AnimatedButton.displayName = 'AnimatedButton';
