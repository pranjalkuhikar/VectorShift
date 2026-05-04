import React from 'react';
import { BaseNode, InputHandle, OutputHandle } from './BaseNode';

export const APINode = ({ id }) => (
  <BaseNode id={id} title="API Request">
    <InputHandle id={`${id}-url`} label="URL" />
    <InputHandle id={`${id}-body`} label="Body" />
    <div className="node-content">
        <select><option>GET</option><option>POST</option></select>
    </div>
    <OutputHandle id={`${id}-res`} label="Response" />
  </BaseNode>
);
