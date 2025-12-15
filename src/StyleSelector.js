import React, { useState } from 'react';
import IdeationForm from './IdeationForm';
import IdeationFormPremium from './IdeationFormPremium';

const StyleSelector = () => {
  const [selectedStyle, setSelectedStyle] = useState(() => {
    try {
      return localStorage.getItem('selectedStyle') || 'premium';
    } catch {
      return 'premium';
    }
  });

  const styles = {
    original: {
      name: 'Original Gradient',
      description: 'Colorful gradient design with animated borders',
      component: IdeationForm
    },
    premium: {
      name: 'Premium Glassmorphism',
      description: 'Modern glassmorphism with animated background',
      component: IdeationFormPremium
    }
  };

  const SelectedComponent = styles[selectedStyle].component;

  return (
    <div>
      {/* Style Selector */}
      <div style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 1000,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: '16px',
        padding: '16px',
        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <h3 style={{
          margin: '0 0 12px 0',
          fontSize: '14px',
          fontWeight: '600',
          color: '#374151',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          Style Selector
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {Object.entries(styles).map(([key, style]) => (
            <button
              key={key}
              onClick={() => {
                setSelectedStyle(key);
                try { localStorage.setItem('selectedStyle', key); } catch {}
              }}
              style={{
                padding: '12px 16px',
                border: selectedStyle === key ? '2px solid #667eea' : '2px solid #e5e7eb',
                borderRadius: '12px',
                background: selectedStyle === key ? 'rgba(102, 126, 234, 0.1)' : 'white',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textAlign: 'left'
              }}
            >
              <div style={{
                fontSize: '14px',
                fontWeight: '600',
                color: selectedStyle === key ? '#667eea' : '#374151',
                marginBottom: '4px'
              }}>
                {style.name}
              </div>
              <div style={{
                fontSize: '12px',
                color: '#6b7280'
              }}>
                {style.description}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Render selected component */}
      <SelectedComponent />
    </div>
  );
};

export default StyleSelector;