// src/nodes/NodeFactory.js

import React, { useState, useEffect, useRef } from 'react';
import { BaseNode, InputHandle, OutputHandle } from './BaseNode';
import { useStore } from '../store';
import { NODE_REGISTRY } from './registry';

export const NodeFactory = ({ id, type, data }) => {
  const config = NODE_REGISTRY[type];
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [dynamicInputs, setDynamicInputs] = useState([]);
  const areaRef = useRef(null);

  // Handle dynamic variables for Text Node
  useEffect(() => {
    if (type === 'text' && data?.text) {
      const regex = /\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g;
      const found = [...new Set([...data.text.matchAll(regex)].map(m => m[1]))];
      setDynamicInputs(found);

      // Auto-resize textarea
      if (areaRef.current) {
        areaRef.current.style.height = 'auto';
        areaRef.current.style.height = areaRef.current.scrollHeight + 'px';
      }
    }
  }, [type, data?.text]);

  if (!config) return null;

  const renderField = (field) => {
    const value = data?.[field.name] || field.default || '';
    
    switch (field.type) {
      case 'text':
        return (
          <input 
            key={field.name}
            value={value}
            onChange={(e) => updateNodeField(id, field.name, e.target.value)}
            placeholder={field.placeholder}
          />
        );
      case 'textarea':
        return (
          <textarea 
            key={field.name}
            ref={field.name === 'text' ? areaRef : null}
            value={value}
            onChange={(e) => updateNodeField(id, field.name, e.target.value)}
            placeholder={field.placeholder}
            style={type === 'note' ? { background: 'transparent', border: 'none', fontStyle: 'italic' } : {}}
          />
        );
      case 'select':
        return (
          <select 
            key={field.name}
            value={value}
            onChange={(e) => updateNodeField(id, field.name, e.target.value)}
          >
            {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        );
      default:
        return null;
    }
  };

  return (
    <BaseNode id={id} title={config.title} description={config.description} color={config.color}>
      {/* Static & Dynamic Inputs */}
      {(config.inputs || []).map(input => (
        <InputHandle key={input.id} id={`${id}-${input.id}`} label={input.label} />
      ))}
      {dynamicInputs.map(v => (
        <InputHandle key={v} id={`${id}-${v}`} label={v} />
      ))}

      {/* Node Fields */}
      <div className="node-content">
        {(config.fields || []).map(renderField)}
      </div>

      {/* Outputs */}
      {(config.outputs || []).map(output => (
        <OutputHandle key={output.id} id={`${id}-${output.id}`} label={output.label} />
      ))}
    </BaseNode>
  );
};
