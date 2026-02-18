// BaseNode.js
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, data, title, children, handles = [], style = {} }) => {
  return (
    <div className="custom-node" style={style}>
      <div className="custom-node-header">
        {title}
      </div>
      <div className="custom-node-body">
        {children}
      </div>
     {handles.map((handle) => {
        const defaultStyle = {
          width: 12,
          height: 12,
          borderRadius: '50%',
          border: '2px solid white',
          background: '#6366f1' ,
          right: handle.position === Position.Right ? 0 : undefined,
          left: handle.position === Position.Left ? 0 : undefined,
          top: handle.position === Position.Top ? 0 : undefined,
          bottom: handle.position === Position.Bottom ? 0 : undefined,
        };

  return (
    <Handle
      key={handle.id}
      type={handle.type}
      position={handle.position}
      id={handle.id}
      style={{
        ...defaultStyle,
        ...handle.style,  
      }}
      isConnectable={true}
    />
  );
})}
    </div>
  );
};
