import { useState } from 'react'
import './App.css'
import { AnimatedButton } from './components/AnimatedButton/AnimatedButton'
import { FluentProvider, webDarkTheme, Text, Title3 } from '@fluentui/react-components'

function App() {
  const [count, setCount] = useState(0)

  return (
    <FluentProvider theme={webDarkTheme}>
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '40px',
        padding: '20px',
        background: '#121212' // Dark background to better see the glow effects
      }}>
        <Title3 style={{ color: 'white' }}>@oneui/animated-button Demo</Title3>

        {/* Theme Demos */}
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <Text style={{ color: '#ccc' }}>Dark Theme (Default)</Text>
            <AnimatedButton text="Dark Mode" theme="dark" onClick={() => setCount((c) => c + 1)} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <Text style={{ color: '#ccc' }}>Light Theme</Text>
            <AnimatedButton text="Light Mode" theme="light" onClick={() => setCount((c) => c + 1)} />
          </div>
        </div>

        {/* Size Variants */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
          <AnimatedButton text="Small" size="small" />
          <AnimatedButton text="Medium" size="medium" />
          <AnimatedButton text="Large" size="large" />
        </div>

        {/* Loading State */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <Text style={{ color: '#ccc' }}>Loading State</Text>
          <AnimatedButton text="Generating..." loading />
        </div>

        {/* Custom Colors */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <Text style={{ color: '#ccc' }}>Custom Colors (Gold/Red)</Text>
          <AnimatedButton
            text="Premium Action"
            colors={{
              primary: '#FFD700',
              secondary: '#2C0E0E',
              accent1: '#FF4500',
              accent2: '#FFA500'
            }}
            onClick={() => alert('Premium clicked!')}
          />
        </div>

        {/* Disabled State */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <Text style={{ color: '#ccc' }}>Disabled State</Text>
          <AnimatedButton text="Processing..." disabled />
        </div>

        {/* Responsive Test Hint */}
        <div style={{ position: 'fixed', bottom: '20px', color: '#666' }}>
          <Text>Resize window to &lt;600px to see responsive icon mode</Text>
        </div>
      </div>
    </FluentProvider>
  )
}

export default App
