import React from 'react';
import { BaseNode, InputHandle, OutputHandle } from './BaseNode';

export const FilterNode = ({ id }) => (
  <BaseNode id={id} title="Filter">
    <InputHandle id={`${id}-list`} label="List" />
    <div className="node-content">
      <input placeholder="Condition..." />
    </div>
    <OutputHandle id={`${id}-out`} label="Filtered" />
  </BaseNode>
);
