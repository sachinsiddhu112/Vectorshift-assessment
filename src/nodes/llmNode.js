// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {

  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-system`, style: {top: `${100/4}%`} },
        { type: 'target', position: Position.Left, id: `${id}-prompt`, style: {top: `${60}%`} },
        { type: 'source', position: Position.Right, id: `${id}-response`, style: {top: `${45}%`} }
      ]}
    >
      <div>
        <span>This is a LLM.</span>
      </div>
    </BaseNode>
  );
}
