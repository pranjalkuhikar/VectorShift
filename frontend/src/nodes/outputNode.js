import React from 'react';
import { BaseNode, InputHandle } from './BaseNode';

export const OutputNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Output" description="Final result">
      <InputHandle id={`${id}-value`} label="Result" />
      <div className="node-content">
        <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>Output Display</div>
      </div>
    </BaseNode>
  );
};
