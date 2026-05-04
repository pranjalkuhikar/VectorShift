import React from 'react';
import { Handle, Position } from 'reactflow';
import './BaseNode.css';

export const BaseNode = ({ title, description, children, color }) => {
  return (
    <div className="node-card" style={color ? { borderTop: `4px solid ${color}` } : {}}>
      <div className="node-header">
        <div className="node-title">{title}</div>
        {description && <div className="node-desc">{description}</div>}
      </div>
      <div className="node-body">
        {children}
      </div>
    </div>
  );
};

export const InputHandle = ({ id, label }) => (
  <div className="handle-row handle-row--input">
    <Handle type="target" position={Position.Left} id={id} className="node-handle" />
    <span className="handle-label">{label}</span>
  </div>
);

export const OutputHandle = ({ id, label }) => (
  <div className="handle-row handle-row--output">
    <span className="handle-label">{label}</span>
    <Handle type="source" position={Position.Right} id={id} className="node-handle" />
  </div>
);
