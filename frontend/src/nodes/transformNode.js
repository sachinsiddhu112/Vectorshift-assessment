// transformNode.js
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { MdTransform } from 'react-icons/md';

export const TransformNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      icon={MdTransform}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-input` },
        { type: 'source', position: Position.Right, id: `${id}-transformed` }
      ]}
    >
      <label>
        Function:
        <textarea rows="2" placeholder="Javascript transform logic..." />
      </label>
    </BaseNode>
  );
};
