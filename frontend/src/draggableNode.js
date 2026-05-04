export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        style={{ 
          cursor: 'grab', 
          height: '32px',
          display: 'flex', 
          alignItems: 'center', 
          borderRadius: '6px',
          backgroundColor: 'var(--color-charcoal-800)',
          justifyContent: 'center', 
          padding: '0 12px',
          transition: 'all 0.15s ease',
        }} 
        draggable
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-charcoal-700)'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-charcoal-800)'}
      >
          <span style={{ 
            color: 'var(--text-primary)', 
            fontSize: '13px', 
            fontWeight: '500',
            letterSpacing: '0.01em'
          }}>
            {label}
          </span>
      </div>
    );
};