// components/layout/PipelineToolbar.js

import { DraggableNode } from './DraggableNode';
import { NODE_TYPES_CONFIG } from '../../config/nodeConfig';

export const PipelineToolbar = () => (
  <div style={{ padding: '10px' }}>
    <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
      {NODE_TYPES_CONFIG.map(({ type, label, icon }) => (
        <DraggableNode key={type} type={type} label={label} icon={icon} />
      ))}
    </div>
  </div>
);
