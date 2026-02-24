// components/modals/DeleteNodeModal.js
import React from 'react';
import { MdWarning } from 'react-icons/md';

export const DeleteNodeModal = ({ isOpen, onConfirm, onCancel, isConnected }) => {
  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
      onClick={onCancel}
    >
      <div 
        style={{
          background: '#1e293b', border: '1px solid rgba(148,163,184,0.2)',
          borderRadius: '16px', padding: '28px', maxWidth: '380px', width: '90%',
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{ margin: '0 0 12px', color: '#f1f5f9', fontSize: '18px', fontWeight: 600 }}>Delete Node</h2>

        {isConnected && (
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: '10px',
            background: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251,191,36,0.3)',
            borderRadius: '8px', padding: '12px', marginBottom: '16px',
          }}>
            <MdWarning style={{ color: '#fbbf24', fontSize: '20px', flexShrink: 0, marginTop: '1px' }} />
            <span style={{ color: '#fbbf24', fontSize: '13px', lineHeight: '1.5' }}>
              This node is connected to other nodes. Deleting it will also remove all its edges.
            </span>
          </div>
        )}

        <p style={{ color: '#94a3b8', fontSize: '14px', margin: '0 0 24px', lineHeight: '1.6' }}>
          Are you sure you want to delete this node? This action cannot be undone.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button onClick={onCancel} style={{ padding: '8px 18px', borderRadius: '8px', border: '1px solid rgba(148,163,184,0.3)', background: 'transparent', color: '#94a3b8', cursor: 'pointer', fontSize: '14px', fontWeight: 500 }}>Cancel</button>
          <button onClick={onConfirm} style={{ padding: '8px 18px', borderRadius: '8px', border: 'none', background: '#ef4444', color: '#fff', cursor: 'pointer', fontSize: '14px', fontWeight: 500 }}>Delete</button>
        </div>
      </div>
    </div>
  );
};
