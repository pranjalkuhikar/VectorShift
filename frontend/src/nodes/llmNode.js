import React from 'react';
import { BaseNode, InputHandle, OutputHandle } from './BaseNode';

export const LLMNode = ({ id }) => {
  return (
    <BaseNode id={id} title="LLM" description="Language Model">
      <InputHandle id={`${id}-system`} label="System" />
      
      <div className="node-content">
        <select>
          <option>GPT-4o</option>
          <option>Claude 3.5 Sonnet</option>
          <option>Llama 3 70B</option>
        </select>
      </div>

      <div className="node-handles-row">
        <InputHandle id={`${id}-prompt`} label="Prompt" />
        <OutputHandle id={`${id}-response`} label="Response" />
      </div>

      <InputHandle id={`${id}-context`} label="Context" />
    </BaseNode>
  );
};
