// submit.js
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { toast } from 'react-toastify';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);

    const handleSubmit = async () => {
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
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
        }
    };

    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <button className="bg-indigo-600 px-4 py-2 rounded text-white hover:bg-indigo-700 transition" type="submit" onClick={handleSubmit}>Submit</button>
        </div>
    );
}
