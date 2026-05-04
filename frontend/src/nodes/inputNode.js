import React, { useState } from 'react';
import { BaseNode, OutputHandle } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.inputName || 'input_1');
  return (
    <BaseNode id={id} title="Input" description="Entry point">
      <div className="node-content">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Variable Name" />
      </div>
      <OutputHandle id={`${id}-value`} label="Value" />
    </BaseNode>
  );
};
