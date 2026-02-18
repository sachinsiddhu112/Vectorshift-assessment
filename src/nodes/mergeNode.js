// mergeNode.js
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Merge"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-input1`, style: { top: '30%' } },
        { type: 'target', position: Position.Left, id: `${id}-input2`, style: { top: '70%' } },
        { type: 'source', position: Position.Right, id: `${id}-merged` }
      ]}
    >
      <div style={{ fontSize: '12px', color: '#94a3b8' }}>
        Merges two input streams into one.
      </div>
    </BaseNode>
  );
};
