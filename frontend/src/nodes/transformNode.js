import React from 'react';
import { BaseNode, InputHandle, OutputHandle } from './BaseNode';

export const TransformNode = ({ id }) => (
  <BaseNode id={id} title="Transform">
    <InputHandle id={`${id}-in`} label="Data" />
    <div className="node-content">
      <select><option>JSON</option><option>CSV</option></select>
    </div>
    <OutputHandle id={`${id}-out`} label="Result" />
  </BaseNode>
);
