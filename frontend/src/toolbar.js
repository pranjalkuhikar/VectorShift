// src/toolbar.js

import { DraggableNode } from './draggableNode';
import { useStore } from './store';
import { NODE_REGISTRY } from './nodes/registry';

export const PipelineToolbar = () => {
  const clearCanvas = useStore((state) => state.clearCanvas);

  return (
    <div style={{ 
      padding: '16px 24px', 
      background: 'var(--color-onyx-900)', 
      borderBottom: '1px solid var(--color-graphite-800)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '24px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        {/* Logo Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="6" fill="var(--color-onyx-800)"/>
            <path d="M10 10L16 22L22 10" stroke="var(--accent-blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="16" cy="22" r="2" fill="var(--accent-purple)"/>
          </svg>
          <span style={{ 
            color: 'var(--text-primary)', 
            fontWeight: '800', 
            fontSize: '16px', 
            letterSpacing: '-0.02em' 
          }}>
            VectorShift
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {Object.entries(NODE_REGISTRY).map(([type, config]) => (
          <DraggableNode key={type} type={type} label={config.title} />
        ))}
        </div>
      </div>

      <button
        onClick={clearCanvas}
        style={{
          background: 'transparent',
          color: 'var(--text-muted)',
          border: '1px solid var(--color-charcoal-700)',
          borderRadius: '6px',
          padding: '6px 12px',
          fontSize: '12px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = '#f87171';
          e.currentTarget.style.borderColor = '#f87171';
          e.currentTarget.style.backgroundColor = 'rgba(248, 113, 113, 0.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--text-muted)';
          e.currentTarget.style.borderColor = 'var(--color-charcoal-700)';
          e.currentTarget.style.backgroundColor = 'transparent';
        }}
      >
        Clear Workspace
      </button>
    </div>
  );
};
