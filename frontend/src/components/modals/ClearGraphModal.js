// components/modals/ClearGraphModal.js
import React from 'react';
import { MdWarning } from 'react-icons/md';
import { CgSpinner } from 'react-icons/cg';

export const ClearGraphModal = ({ isOpen, onConfirm, onCancel, isClearing }) => {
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <MdWarning style={{ color: '#ef4444', fontSize: '24px' }} />
          <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '18px', fontWeight: 600 }}>
            Clear Graph
          </h2>
        </div>

        <p style={{ color: '#94a3b8', fontSize: '14px', margin: '0 0 24px', lineHeight: '1.6' }}>
          Are you sure you want to clear the entire graph? This will delete all nodes and edges. This action cannot be undone.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button
            onClick={onCancel}
            disabled={isClearing}
            style={{
              padding: '8px 18px', borderRadius: '8px', border: '1px solid rgba(148,163,184,0.3)',
              background: 'transparent', color: '#94a3b8', cursor: 'pointer',
              fontSize: '14px', fontWeight: 500, transition: 'all 0.2s',
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isClearing}
            style={{
              padding: '8px 18px', borderRadius: '8px', border: 'none',
              background: '#ef4444', color: '#fff', cursor: isClearing ? 'not-allowed' : 'pointer',
              fontSize: '14px', fontWeight: 500, transition: 'all 0.2s',
              display: 'flex', alignItems: 'center', gap: '8px'
            }}
          >
            Clear
            {isClearing && <CgSpinner className="animate-spin text-lg" />}
          </button>
        </div>
      </div>
    </div>
  );
};
