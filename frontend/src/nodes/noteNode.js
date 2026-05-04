import React from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id }) => (
  <BaseNode id={id} title="Note" color="#fbbf24">
    <div className="node-content">
      <textarea 
        placeholder="Sticky note..." 
        style={{ background: 'transparent', border: 'none', fontStyle: 'italic', minHeight: '60px' }} 
      />
    </div>
  </BaseNode>
);
