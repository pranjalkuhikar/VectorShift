import React, { useState, useEffect, useRef } from 'react';
import { BaseNode, InputHandle, OutputHandle } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');
  const [vars, setVars] = useState([]);
  const areaRef = useRef(null);

  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g;
    const found = [...new Set([...text.matchAll(regex)].map(m => m[1]))];
    setVars(found);
    
    if (areaRef.current) {
      areaRef.current.style.height = 'auto';
      areaRef.current.style.height = areaRef.current.scrollHeight + 'px';
      const width = Math.min(Math.max(200, text.length * 8), 400);
      areaRef.current.style.width = width + 'px';
    }
  }, [text]);

  return (
    <BaseNode id={id} title="Text" description="Dynamic Content">
      {vars.map(v => <InputHandle key={v} id={`${id}-${v}`} label={v} />)}
      
      <div className="node-content">
        <textarea 
          ref={areaRef}
          value={text} 
          onChange={e => setText(e.target.value)} 
          placeholder="Type {{var}}..."
          style={{ resize: 'none', overflow: 'hidden' }}
        />
      </div>

      <OutputHandle id={`${id}-output`} label="Output" />
    </BaseNode>
  );
};
