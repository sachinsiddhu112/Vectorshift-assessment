// databaseNode.js
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const DatabaseNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Database"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-query-params` },
        { type: 'source', position: Position.Right, id: `${id}-results` }
      ]}
    >
      <label>
        Query:
        <textarea rows="3" placeholder="SELECT * FROM table..." />
      </label>
    </BaseNode>
  );
};
