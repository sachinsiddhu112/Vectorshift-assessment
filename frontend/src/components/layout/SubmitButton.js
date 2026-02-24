import { useState } from 'react';
import { useStore } from '../../store';
import { shallow } from 'zustand/shallow';
import { toast } from 'react-toastify';
import { CgSpinner } from 'react-icons/cg';
import { ClearGraphModal } from '../modals/ClearGraphModal';

const selector = (state) => ({ 
  nodes: state.nodes, 
  edges: state.edges,
  clearGraph: state.clearGraph 
});

export const SubmitButton = () => {
  const { nodes, edges, clearGraph } = useStore(selector, shallow);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isEmpty = nodes.length === 0 && edges.length === 0;

  const handleSubmit = async () => {
    if (isEmpty) return;
    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      const data = await response.json();
      toast.success(
        <div>
          <span>Nodes: {data.num_nodes}  </span>
          <span>Edges: {data.num_edges}  </span>
          <span>Is_DAG: {data.is_dag.toString()}</span>
        </div>,
        { autoClose: 5000 }
      );
    } catch (error) {
      console.error('Error submitting pipeline:', error);
      toast.error('Error submitting pipeline. Check console for details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmClear = async () => {
    setIsClearing(true);
    // Simulate/ensure UI has time to show spinner if clear is too fast
    await new Promise(r => setTimeout(r, 800));
    clearGraph();
    setIsClearing(false);
    setShowClearModal(false);
    toast.info('Graph cleared successfully');
  };

  const isActionsDisabled = isSubmitting || isClearing || isEmpty;

  return (
    <div 
      className="relative flex items-center justify-center gap-3 p-[10px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Custom Tooltip - Positioned below and right-aligned to avoid overflow */}
      {isEmpty && hovered && (
        <div 
          className="absolute top-full mt-2 right-0 bg-slate-900/95 backdrop-blur-md text-slate-100 text-[11px] py-1.5 px-3 rounded-md shadow-2xl border border-slate-700/50 whitespace-nowrap z-[100] pointer-events-none transition-opacity duration-200"
          style={{ 
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
            opacity: hovered ? 1 : 0
          }}
        >
          Add at least one node or edge to enable actions
          {/* Arrow pointing up - aligned to the right side */}
          <div className="absolute -top-1.5 right-8 border-x-[6px] border-x-transparent border-b-[6px] border-b-slate-900/95" />
        </div>
      )}

      <button 
        className={`flex items-center gap-2 px-4 py-2 rounded text-white border transition-all duration-200 font-medium text-sm ${
          isEmpty ? 'bg-slate-700/40 border-slate-600/30 cursor-not-allowed text-slate-400' : 
          isClearing ? 'bg-slate-600 border-transparent shadow-md' : 'bg-red-600 hover:bg-red-700 border-transparent active:scale-95 hover:shadow-lg hover:shadow-red-500/20'
        }`}
        onClick={() => !isEmpty && setShowClearModal(true)}
        disabled={isActionsDisabled}
      >
        Clear 
      </button>

      <button 
        className={`flex items-center gap-2 px-4 py-2 rounded text-white border transition-all duration-200 font-medium text-sm ${
          isEmpty ? 'bg-slate-700/40 border-slate-600/30 cursor-not-allowed text-slate-400' :
          isSubmitting ? 'bg-slate-600 border-transparent shadow-md' : 'bg-indigo-600 hover:bg-indigo-700 border-transparent active:scale-95 hover:shadow-lg hover:shadow-indigo-500/20'
        }`}
        type="submit" 
        onClick={handleSubmit}
        disabled={isActionsDisabled}
      >
        Submit
        {isSubmitting && <CgSpinner className="animate-spin text-lg" />}
      </button>

      <ClearGraphModal 
        isOpen={showClearModal}
        isClearing={isClearing}
        onConfirm={handleConfirmClear}
        onCancel={() => setShowClearModal(false)}
      />
    </div>
  );
};
