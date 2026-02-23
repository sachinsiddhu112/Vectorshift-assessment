// nodes/BaseNode.js
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Handle, Position } from 'reactflow';
import { shallow } from 'zustand/shallow';
import { useStore } from '../store';
import { DeleteNodeModal } from '../components/modals/DeleteNodeModal';
import { ReplaceNodeModal } from '../components/modals/ReplaceNodeModal';

const storeSelector = (state) => ({
  edges: state.edges, deleteNode: state.deleteNode,
  replaceNode: state.replaceNode, getNodeID: state.getNodeID,
});

export const BaseNode = ({ id, data, icon: Icon, title, children, handles = [], style = {} }) => {
  const [menuOpen, setMenuOpen]           = useState(false);
  const [menuPos, setMenuPos]             = useState({ top: 0, right: 0 });
  const [showDeleteModal, setShowDelete]  = useState(false);
  const [showReplaceModal, setShowReplace]= useState(false);
  const menuRef = useRef(null);
  const btnRef  = useRef(null);

  const { edges, deleteNode, replaceNode, getNodeID } = useStore(storeSelector, shallow);

  const handleToggleMenu = (e) => {
    e.stopPropagation();
    if (!menuOpen && btnRef.current) {
      const r = btnRef.current.getBoundingClientRect();
      setMenuPos({ top: r.bottom + 4, right: window.innerWidth - r.right });
    }
    setMenuOpen((o) => !o);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => {
      if (!menuRef.current?.contains(e.target) && !btnRef.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  const isConnected = edges.some((e) => e.source === id || e.target === id);

  const handleDelete = () => { setMenuOpen(false); isConnected ? setShowDelete(true) : deleteNode(id); };
  const handleReplace = () => { setMenuOpen(false); setShowReplace(true); };

  const nodeNum = data?.nodeNum ?? id?.split('-')[1] ?? '';

  return (
    <>
      <div style={{ position: 'relative' }}>
        {nodeNum !== '' && (
          <div title={`Node #${nodeNum}`} style={{
            position: 'absolute', top: '-14px', left: '-14px',
            width: '24px', height: '14px',
            background: 'linear-gradient(135deg, #6366f1, #818cf8)',
            borderRadius: '12px 12px 12px 0',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '10px', fontWeight: 700, color: '#fff',
            zIndex: 10, boxShadow: '0 2px 6px rgba(99,102,241,0.5)', userSelect: 'none',
          }}>
            {nodeNum}
          </div>
        )}

        <div className="custom-node" style={style}>
          <div className="custom-node-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {Icon && <Icon style={{ fontSize: '18px', color: '#818cf8', flexShrink: 0 }} />}
              {title}
            </div>
            <button ref={btnRef} onClick={handleToggleMenu} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#94a3b8', fontSize: '18px', lineHeight: 1, padding: '2px 6px', borderRadius: '4px', display: 'flex', alignItems: 'center' }} title="Node options">⋮</button>
          </div>

          <div className="custom-node-body">{children}</div>

          {handles.map((handle) => {
            const ds = {
              width: 12, height: 12, borderRadius: '50%', border: '2px solid white', background: '#6366f1',
              right: handle.position === Position.Right ? 0 : undefined,
              left:  handle.position === Position.Left  ? 0 : undefined,
              top:   handle.position === Position.Top   ? 0 : undefined,
              bottom:handle.position === Position.Bottom? 0 : undefined,
            };
            return <Handle key={handle.id} type={handle.type} position={handle.position} id={handle.id} style={{ ...ds, ...handle.style }} isConnectable />;
          })}
        </div>
      </div>

      {menuOpen && createPortal(
        <div ref={menuRef} style={{ position: 'fixed', top: menuPos.top, right: menuPos.right, zIndex: 9998, background: '#1e293b', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '10px', padding: '6px', minWidth: '150px', boxShadow: '0 10px 30px rgba(0,0,0,0.6)' }}>
          <button onClick={handleReplace} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 12px', background: 'transparent', border: 'none', color: '#f1f5f9', fontSize: '13px', cursor: 'pointer', borderRadius: '6px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.background='rgba(99,102,241,0.15)'} onMouseLeave={(e) => e.currentTarget.style.background='transparent'}>🔄 Replace with</button>
          <button onClick={handleDelete} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 12px', background: 'transparent', border: 'none', color: '#f87171', fontSize: '13px', cursor: 'pointer', borderRadius: '6px', fontWeight: 500 }} onMouseEnter={(e) => e.currentTarget.style.background='rgba(239,68,68,0.1)'} onMouseLeave={(e) => e.currentTarget.style.background='transparent'}>🗑 Delete</button>
        </div>,
        document.body
      )}

      <DeleteNodeModal isOpen={showDeleteModal} isConnected={isConnected} onConfirm={() => { deleteNode(id); setShowDelete(false); }} onCancel={() => setShowDelete(false)} />
      <ReplaceNodeModal isOpen={showReplaceModal} currentType={data?.nodeType} onSelect={(newType) => { replaceNode(id, newType, getNodeID); setShowReplace(false); }} onCancel={() => setShowReplace(false)} />
    </>
  );
};
