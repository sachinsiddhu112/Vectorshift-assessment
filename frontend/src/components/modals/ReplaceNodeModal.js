// components/modals/ReplaceNodeModal.js
import React from 'react';
import { NODE_TYPES_CONFIG } from '../../config/nodeConfig';

export const ReplaceNodeModal = ({ isOpen, onSelect, onCancel, currentType }) => {
  if (!isOpen) return null;
  const options = NODE_TYPES_CONFIG.filter((n) => n.type !== currentType);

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
          borderRadius: '16px', padding: '28px', maxWidth: '420px', width: '90%',
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '18px', fontWeight: 600 }}>Replace Node With</h2>
          <button onClick={onCancel} style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '22px', cursor: 'pointer', lineHeight: 1 }}>×</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {options.map(({ type, label, icon: Icon }) => (
            <button
              key={type}
              onClick={() => onSelect(type)}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '10px', border: '1px solid rgba(99,102,241,0)', background: 'rgba(30,41,59,0.8)', color: '#f1f5f9', cursor: 'pointer', textAlign: 'left', fontSize: '14px', fontWeight: 500, transition: 'all 0.15s' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.15)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(30,41,59,0.8)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0)'; }}
            >
              <span style={{ color: '#818cf8', fontSize: '18px', display: 'flex', alignItems: 'center' }}><Icon /></span>
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
