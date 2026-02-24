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

  const handleSubmit = async () => {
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

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '10px' }}>
      <button 
        className={`flex items-center gap-2 px-4 py-2 rounded text-white transition ${isClearing ? 'bg-gray-600' : 'bg-red-600 hover:bg-red-700'}`}
        onClick={() => setShowClearModal(true)}
        disabled={isSubmitting || isClearing}
      >
        Clear 
      </button>

      <button 
        className={`flex items-center gap-2 px-4 py-2 rounded text-white transition ${isSubmitting ? 'bg-gray-600' : 'bg-indigo-600 hover:bg-indigo-700'}`}
        type="submit" 
        onClick={handleSubmit}
        disabled={isSubmitting || isClearing}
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
