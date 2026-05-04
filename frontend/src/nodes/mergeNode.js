import React from 'react';
import { BaseNode, InputHandle, OutputHandle } from './BaseNode';

export const MergeNode = ({ id }) => (
  <BaseNode id={id} title="Merge">
    <InputHandle id={`${id}-a`} label="Stream A" />
    <InputHandle id={`${id}-b`} label="Stream B" />
    <OutputHandle id={`${id}-out`} label="Merged" />
  </BaseNode>
);
