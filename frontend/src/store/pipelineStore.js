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

  replaceNode: (oldNodeId, newType) => {
    const oldNode = get().nodes.find((n) => n.id === oldNodeId);
    if (!oldNode) return;
    const newNode = {
      id: oldNodeId,
      type: newType,
      position: oldNode.position,
      data: { id: oldNodeId, nodeType: newType, nodeNum: oldNode.data?.nodeNum },
    };
    const nodes = get().nodes.map((n) => (n.id === oldNodeId ? newNode : n));
    set({ nodes });
    persistToLS(nodes, get().edges, get().nodeCount);
  },
}));
