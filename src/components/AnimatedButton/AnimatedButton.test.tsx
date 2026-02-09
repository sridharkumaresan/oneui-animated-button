import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { AnimatedButton } from './AnimatedButton';

describe('AnimatedButton', () => {
    it('renders with default text', () => {
        render(<AnimatedButton />);
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent('Click Me');
    });

    it('renders with custom text', () => {
        render(<AnimatedButton text="Custom Text" />);
        const button = screen.getByRole('button');
        expect(button).toHaveTextContent('Custom Text');
    });

    it('handles click events', () => {
        const handleClick = vi.fn();
        render(<AnimatedButton onClick={handleClick} />);
        const button = screen.getByRole('button');
        fireEvent.click(button);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('applies disabled state', () => {
        const handleClick = vi.fn();
        render(<AnimatedButton disabled onClick={handleClick} />);
        const button = screen.getByRole('button');
        expect(button).toBeDisabled();
        fireEvent.click(button);
        expect(handleClick).not.toHaveBeenCalled();
    });

    it('applies custom colors as CSS variables', () => {
        const colors = {
            primary: 'red',
            secondary: 'blue',
            accent1: 'green',
            accent2: 'yellow',
        };
        const { getByTestId } = render(<AnimatedButton colors={colors} />);
        const wrapper = getByTestId('animated-button-container');
        expect(wrapper).toHaveStyle({
            '--oneuiBrandPrimary': 'red',
            '--oneuiBrandSecondary': 'blue',
            '--oneuiAccentAi1': 'green',
            '--oneuiAccentAi2': 'yellow',
        });
    });

    it('applies background color override', () => {
        const colors = { background: '#123456' };
        const { getByTestId } = render(<AnimatedButton colors={colors} />);
        const wrapper = getByTestId('animated-button-container');
        expect(wrapper).toHaveStyle({
            '--oneuiBgColor': '#123456',
        });
    });

    it('handles mouse movement with requestAnimationFrame', () => {
        // Mock requestAnimationFrame
        const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
            cb(0);
            return 1;
        });

        render(<AnimatedButton />);
        const button = screen.getByRole('button');

        // Trigger mousemove
        fireEvent.mouseMove(button, { clientX: 100, clientY: 100 });

        expect(rafSpy).toHaveBeenCalled();


        // Cleanup
        rafSpy.mockRestore();
    });

    it('forwards ref to the button element', () => {
        const ref = { current: null };
        render(<AnimatedButton ref={ref} />);
        expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });

    it('renders the AIClusterIcon', () => {
        const { container } = render(<AnimatedButton />);

        // Since we are using makeStyles, class names are hashed.
        // We should look for the SVG element.
        // The icon component renders an svg.
        // In AnimatedButton.tsx, we pass className={styles.icon} to AIClusterIcon
        // But AIClusterIcon needs to accept className!

        // Let's rely on finding the SVG
        const svg = container.querySelector('svg');
        expect(svg).toBeInTheDocument();
    });
});
