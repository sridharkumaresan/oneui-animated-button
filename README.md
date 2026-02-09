# @oneui/animated-button

A highly authorized and visually rich React component for the OneUI design system. Features "Rainbow Border", "Liquid Intelligence", and "Magical Spotlight" effects, built with Fluent UI V9's `makeStyles` for optimal performance and type safety.

## Features

- **Visual Effects**: Rainbow Border, Liquid Background, Spotlight.
- **Fluent UI Integration**: Built using `makeStyles` (Griffel) and strict token usage.
- **Responsiveness**: Automatically collapses to a circular icon on mobile (<600px).
- **Accessibility**: High contrast focus rings, `prefers-reduced-motion` support, and ARIA compliance.
- **Customization**: Full control over colors, sizing, and content.

## Installation

```bash
npm install @oneui/animated-button
# or
yarn add @oneui/animated-button
```

## Usage

```tsx
import { AnimatedButton } from '@oneui/animated-button';

function App() {
  return (
    <AnimatedButton 
      text="Click Me" 
      onClick={() => console.log('Clicked!')} 
    />
  );
}
```

### Custom Colors (Fluent Tokens)

You can override the default brand colors using the `colors` prop. The component maps these to internal Fluent-like tokens (e.g., `--oneuiBrandPrimary`).

```tsx
<AnimatedButton 
  text="Premium Action" 
  colors={{
    primary: '#FFD700',   // --oneuiBrandPrimary
    secondary: '#2C0E0E', // --oneuiBrandSecondary
    accent1: '#FF4500',   // --oneuiAccentAi1
    accent2: '#FFA500',   // --oneuiAccentAi2
    background: '#000000' // --oneuiBgColor
  }}
/>
```

### Loading State

```tsx
<AnimatedButton loading text="Generating..." />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string` | `'Click Me'` | The content of the button. |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | The size variant. |
| `theme` | `'light' \| 'dark' \| 'system'` | `'dark'` | The visual theme. |
| `loading` | `boolean` | `false` | Shows a loading spinner and disables interaction. |
| `disabled`| `boolean` | `false` | Disables the button. |
| `colors` | `object` | `undefined` | Custom color overrides. |

## Development

- **Run Storybook**: `npm run storybook`
- **Run Tests**: `npm test`
- **Build**: `npm run build`
