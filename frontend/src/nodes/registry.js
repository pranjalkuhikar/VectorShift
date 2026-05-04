// src/nodes/registry.js

export const NODE_REGISTRY = {
  customInput: {
    title: 'Input',
    description: 'Entry point for data',
    category: 'IO',
    outputs: [{ id: 'value', label: 'Value' }],
    fields: [
      { name: 'inputName', label: 'Variable Name', type: 'text', default: 'input_1' }
    ]
  },
  llm: {
    title: 'LLM',
    description: 'Language Model Processor',
    category: 'Logic',
    inputs: [
      { id: 'system', label: 'System' },
      { id: 'prompt', label: 'Prompt' },
      { id: 'context', label: 'Context' }
    ],
    outputs: [{ id: 'response', label: 'Response' }],
    fields: [
      { name: 'model', label: 'Model', type: 'select', options: ['GPT-4o', 'Claude 3.5', 'Llama 3'] }
    ]
  },
  customOutput: {
    title: 'Output',
    description: 'Final result',
    category: 'IO',
    inputs: [{ id: 'value', label: 'Result' }]
  },
  text: {
    title: 'Text',
    description: 'Static or dynamic text',
    category: 'Data',
    inputs: [], // Dynamically populated via regex
    outputs: [{ id: 'output', label: 'Output' }],
    fields: [
      { name: 'text', label: 'Content', type: 'textarea', placeholder: 'Use {{var}} for inputs' }
    ]
  },
  api: {
    title: 'API Request',
    description: 'External data fetch',
    category: 'Logic',
    inputs: [{ id: 'url', label: 'URL' }, { id: 'body', label: 'Body' }],
    outputs: [{ id: 'res', label: 'Response' }],
    fields: [
      { name: 'method', label: 'Method', type: 'select', options: ['GET', 'POST', 'PUT', 'DELETE'] }
    ]
  },
  transform: {
    title: 'Transform',
    description: 'Data format converter',
    category: 'Logic',
    inputs: [{ id: 'in', label: 'Input' }],
    outputs: [{ id: 'out', label: 'Output' }],
    fields: [
      { name: 'type', label: 'To Format', type: 'select', options: ['JSON', 'CSV', 'XML'] }
    ]
  },
  filter: {
    title: 'Filter',
    description: 'Conditional logic',
    category: 'Logic',
    inputs: [{ id: 'list', label: 'List' }],
    outputs: [{ id: 'out', label: 'Filtered' }],
    fields: [
      { name: 'condition', label: 'Condition', type: 'text', placeholder: 'e.g. item.price > 10' }
    ]
  },
  merge: {
    title: 'Merge',
    description: 'Join data streams',
    category: 'Logic',
    inputs: [{ id: 'a', label: 'Stream A' }, { id: 'b', label: 'Stream B' }],
    outputs: [{ id: 'out', label: 'Merged' }]
  },
  note: {
    title: 'Note',
    description: 'Documentation',
    category: 'Utility',
    color: '#fbbf24',
    fields: [
      { name: 'note', label: '', type: 'textarea', placeholder: 'Write a note...' }
    ]
  }
};
