// TipsBanner.js
import { useState, useEffect, useCallback } from 'react';
import { MdInfoOutline, MdClose } from 'react-icons/md';

const TIPS = [
  {
    id: 1,
    text: (
      <>
        <b style={{ color: '#f1f5f9' }}>Delete edge:</b> Click an edge to select it, then press{' '}
        <kbd style={{ background: '#1e293b', border: '1px solid rgba(148,163,184,0.3)', borderRadius: '4px', padding: '1px 6px', fontFamily: 'monospace', fontSize: '12px', color: '#e2e8f0' }}>Delete</kbd>
        {' '}to remove it.
      </>
    ),
  },
  {
    id: 2,
    text: (
      <>
        <b style={{ color: '#f1f5f9' }}>Reconnect edge:</b> Drag an edge's endpoint handle to a different node handle to rewire it.
      </>
    ),
  },
  {
    id: 3,
    text: (
      <>
        <b style={{ color: '#f1f5f9' }}>Node menu:</b> Click the <b style={{ color: '#818cf8' }}>⋮</b> button on any node to delete or replace it with a different node type.
      </>
    ),
  },
  {
    id: 4,
    text: (
      <>
        <b style={{ color: '#f1f5f9' }}>Dynamic handles:</b> In the <b style={{ color: '#818cf8' }}>Text Node</b>, type{' '}
        <kbd style={{ background: '#1e293b', border: '1px solid rgba(148,163,184,0.3)', borderRadius: '4px', padding: '1px 6px', fontFamily: 'monospace', fontSize: '12px', color: '#e2e8f0' }}>{'{{variable}}'}</kbd>
        {' '}to automatically create an input handle for that variable.
      </>
    ),
  },
  {
    id: 5,
    text: (
      <>
        <b style={{ color: '#f1f5f9' }}>Analyze pipeline:</b> Click <b style={{ color: '#818cf8' }}>Submit</b> to send your pipeline to the backend — it will tell you if it's a valid DAG.
      </>
    ),
  },
];

const DISPLAY_MS = 10000;   // show each tip for 10s
const GAP_MS     = 2000;    // gap between tips

export const TipsBanner = () => {
  const [tipIndex, setTipIndex]   = useState(0);
  const [visible, setVisible]     = useState(false);   // drives animation class
  const [mounted, setMounted]     = useState(false);   // drives DOM presence
  const [dismissed, setDismissed] = useState(false);
  const [done, setDone]           = useState(false);

  const showNext = useCallback((nextIndex) => {
    if (nextIndex >= TIPS.length) { setDone(true); return; }
    setTipIndex(nextIndex);
    setMounted(true);
    // Slight delay so CSS transition triggers after mount
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
  }, []);

  // Kick off the first tip
  useEffect(() => {
    const t = setTimeout(() => showNext(0), 800);
    return () => clearTimeout(t);
  }, [showNext]);

  // Auto-advance after DISPLAY_MS
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => hideTip(), DISPLAY_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, tipIndex]);

  const hideTip = () => {
    setVisible(false);
    // Wait for slide-down animation to finish, then advance
    setTimeout(() => {
      setMounted(false);
      const next = tipIndex + 1;
      if (next < TIPS.length) {
        setTimeout(() => showNext(next), GAP_MS);
      } else {
        setDone(true);
      }
    }, 400); // matches transition duration
  };

  const handleDismiss = () => {
    hideTip();
  };

  if (dismissed || done || !mounted) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: visible ? 0 : '-80px',
        left: 0,
        right: 0,
        zIndex: 500,
        transition: 'bottom 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        background: 'rgba(15, 23, 42, 0.95)',
        borderTop: '1px solid rgba(99, 102, 241, 0.4)',
        backdropFilter: 'blur(8px)',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontSize: '13px',
        color: '#94a3b8',
      }}
    >
      <MdInfoOutline style={{ color: '#818cf8', fontSize: '20px', flexShrink: 0 }} />

      <span style={{ flex: 1, lineHeight: '1.6' }}>{TIPS[tipIndex].text}</span>

      {/* Tip counter */}
      <span style={{ fontSize: '12px', color: '#475569', flexShrink: 0 }}>
        {tipIndex + 1} / {TIPS.length}
      </span>

      <button
        onClick={handleDismiss}
        title="Dismiss all tips"
        style={{
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: '#64748b', fontSize: '20px', lineHeight: 1,
          padding: '2px 4px', borderRadius: '4px', flexShrink: 0,
          display: 'flex', alignItems: 'center',
        }}
      >
        <MdClose />
      </button>
    </div>
  );
};
