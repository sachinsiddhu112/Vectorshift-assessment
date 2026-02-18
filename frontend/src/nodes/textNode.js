// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [handles, setHandles] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 240, height: 160 });
  const textareaRef = useRef(null);

  // Auto-resize and variable detection
  useEffect(() => {
    // 1. Variable Detection
    const variableRegex = /{{([a-zA-Z_$][a-zA-Z0-9_$]*)}}/g;
    const matches = [...currText.matchAll(variableRegex)];
    const variables = Array.from(new Set(matches.map(m => m[1]))); // Unique variables

    const newHandles = variables.map((varName, index) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${varName}`,
      style: { top: `${(index + 1) * 20 + 50}px` } // Simple dynamic positioning
    }));

    // Always include the output handle
    newHandles.push({
      type: 'source',
      position: Position.Right,
      id: `${id}-output`
    });

    setHandles(newHandles);

    // 2. Auto-resize
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'; // Reset to count lines correctly
      const newHeight = Math.max(140, textareaRef.current.scrollHeight + 50); // Min height + padding
      const newWidth = Math.max(240, Math.min(600, currText.length * 8 + 50)); // Crude width estimation
      setDimensions({ width: newWidth, height: newHeight });
    }
    
    // Update data for backend
    data.text = currText;

  }, [currText, id, data]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      handles={handles}
      style={{ width: dimensions.width, height: dimensions.height }}
    >
      <label style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        Text:
        <input 
          ref={textareaRef}
          value={currText} 
          onChange={handleTextChange} 
          style={{ flexGrow: 1, resize: 'none', height: '10px' }}
        />
      </label>
    </BaseNode>
  );
}
