// filterNode.js
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { VscFilter } from 'react-icons/vsc';

export const FilterNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      icon={VscFilter}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-input` },
        { type: 'source', position: Position.Right, id: `${id}-filtered` }
      ]}
    >
      <label>
        Condition:
        <input type="text" placeholder="e.g. value > 10" />
      </label>
    </BaseNode>
  );
};
