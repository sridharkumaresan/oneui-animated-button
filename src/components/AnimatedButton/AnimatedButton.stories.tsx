import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedButton } from './AnimatedButton';

const meta: Meta<typeof AnimatedButton> = {
    title: 'Components/AnimatedButton',
    component: AnimatedButton,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        theme: {
            control: 'radio',
            options: ['light', 'dark', 'system'],
            description: 'The visual theme of the button.',
        },
        size: {
            control: 'radio',
            options: ['small', 'medium', 'large'],
            description: 'The size of the button.',
        },
        loading: {
            control: 'boolean',
            description: 'Shows a loading state with spinner.',
        },
        disabled: {
            control: 'boolean',
            description: 'Disables user interaction.',
        },
        text: {
            control: 'text',
            description: 'Button content text.',
        },
        colors: {
            control: 'object',
            description: 'Custom color overrides.',
        },
        onClick: { action: 'clicked' },
    },
};

export default meta;
type Story = StoryObj<typeof AnimatedButton>;

// Default State
export const Default: Story = {
    args: {
        text: 'Click Me',
        theme: 'dark',
    },
};

// Light Mode
export const LightMode: Story = {
    args: {
        text: 'Light Mode',
        theme: 'light',
    },
    parameters: {
        backgrounds: { default: 'light' },
    }
};

// Loading State
export const Loading: Story = {
    args: {
        text: 'Generating...',
        loading: true,
    },
};

// Disabled State
export const Disabled: Story = {
    args: {
        text: 'Processing...',
        disabled: true,
    },
};

// Size Variants
export const Small: Story = {
    args: {
        text: 'Small',
        size: 'small',
    },
};

export const Large: Story = {
    args: {
        text: 'Large Action',
        size: 'large',
    },
};

// Custom Colors
export const CustomColors: Story = {
    args: {
        text: 'Premium Gold',
        colors: {
            primary: '#FFD700',
            secondary: '#000000',
            accent1: '#FFA500',
            accent2: '#FFFFFF',
            background: '#1a1a1a',
        },
    },
};
