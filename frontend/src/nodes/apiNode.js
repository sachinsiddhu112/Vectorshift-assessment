// apiNode.js
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { MdApi } from 'react-icons/md';

export const APINode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="API Call"
      icon={MdApi}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-trigger` },
        { type: 'source', position: Position.Right, id: `${id}-response` }
      ]}
    >
      <label>
        Endpoint:
        <input type="text" placeholder="https://api.example.com" />
      </label>
      <label>
        Method:
        <select>
          <option>GET</option>
          <option>POST</option>
          <option>PUT</option>
        </select>
      </label>
    </BaseNode>
  );
};
