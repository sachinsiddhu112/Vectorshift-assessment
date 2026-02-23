// components/layout/DraggableNode.js

export const DraggableNode = ({ type, label, icon: Icon }) => {
  const onDragStart = (event, nodeType) => {
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      style={{
        cursor: 'grab', width: 'fit-content', minWidth: '60px',
        height: 'fit-content', padding: '10px 14px',
        display: 'flex', alignItems: 'center', gap: '8px',
        borderRadius: '8px', backgroundColor: '#1C2536',
        justifyContent: 'center', flexDirection: 'row',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        transition: 'border-color 0.2s',
      }}
      draggable
    >
      {Icon && <Icon style={{ fontSize: '16px', color: '#818cf8', flexShrink: 0 }} />}
      <span style={{ color: '#fff', fontSize: '13px', fontWeight: 500 }}>{label}</span>
    </div>
  );
};
