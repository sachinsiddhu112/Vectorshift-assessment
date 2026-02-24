// store/pipelineStore.js
// Pipeline state: nodes, edges, sequential IDs, and CRUD actions.

import { create } from 'zustand';
import { addEdge, applyNodeChanges, applyEdgeChanges, MarkerType } from 'reactflow';
import { loadFromLS, persistToLS } from './graphStore';

const saved = loadFromLS();

export const useStore = create((set, get) => ({
  nodes:     saved?.nodes     ?? [],
  edges:     saved?.edges     ?? [],
  nodeCount: saved?.nodeCount ?? 0,

  getNodeID: () => {
    const count = get().nodeCount + 1;
    set({ nodeCount: count });
    return `node-${count}`;
  },

  addNode: (node) => {
    const nodes = [...get().nodes, node];
    set({ nodes });
    persistToLS(nodes, get().edges, get().nodeCount);
  },

  onNodesChange: (changes) => {
    const nodes = applyNodeChanges(changes, get().nodes);
    set({ nodes });
    persistToLS(nodes, get().edges, get().nodeCount);
  },

  onEdgesChange: (changes) => {
    const edges = applyEdgeChanges(changes, get().edges);
    set({ edges });
    persistToLS(get().nodes, edges, get().nodeCount);
  },

  onConnect: (connection) => {
    const edges = addEdge(
      { ...connection, type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' } },
      get().edges
    );
    set({ edges });
    persistToLS(get().nodes, edges, get().nodeCount);
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    const nodes = get().nodes.map((node) => {
      if (node.id === nodeId) node.data = { ...node.data, [fieldName]: fieldValue };
      return node;
    });
    set({ nodes });
    persistToLS(nodes, get().edges, get().nodeCount);
  },

  deleteNode: (nodeId) => {
    const nodes = get().nodes.filter((n) => n.id !== nodeId);
    const edges = get().edges.filter((e) => e.source !== nodeId && e.target !== nodeId);
    set({ nodes, edges });
    persistToLS(nodes, edges, get().nodeCount);
  },

  clearGraph: () => {
    set({ nodes: [], edges: [], nodeCount: 0 });
    try {
      localStorage.removeItem('pipeline_graph');
    } catch (_) {}
  },

  replaceNode: (oldNodeId, newType) => {
    const oldNode = get().nodes.find((n) => n.id === oldNodeId);
    if (!oldNode) return;

    const { NODE_TYPES_CONFIG } = require('../config/nodeConfig');
    const newConfig = NODE_TYPES_CONFIG.find(c => c.type === newType);
    
    const newNode = {
      id: oldNodeId,
      type: newType,
      position: oldNode.position,
      data: { id: oldNodeId, nodeType: newType, nodeNum: oldNode.data?.nodeNum },
    };

    // Edge remapping logic
    const edges = get().edges.map((edge) => {
      if (edge.source === oldNodeId) {
        return { 
          ...edge, 
          sourceHandle: newConfig?.mainOutput ? `${oldNodeId}-${newConfig.mainOutput}` : edge.sourceHandle 
        };
      }
      if (edge.target === oldNodeId) {
        return { 
          ...edge, 
          targetHandle: newConfig?.mainInput ? `${oldNodeId}-${newConfig.mainInput}` : edge.targetHandle 
        };
      }
      return edge;
    });

    const nodes = get().nodes.map((n) => (n.id === oldNodeId ? newNode : n));
    set({ nodes, edges });
    persistToLS(nodes, edges, get().nodeCount);
  },
}));
