// store/graphStore.js
// Maintains an adjacency list graph mirroring the ReactFlow edges.
// DSA-style: { nodeId: { in: [nodeId], out: [nodeId] } }

import { create } from 'zustand';

const LS_KEY = 'pipeline_graph';

// ---------- helpers ----------
const buildAdjacency = (nodes, edges) => {
  const adj = {};
  nodes.forEach((n) => { adj[n.id] = { in: [], out: [] }; });
  edges.forEach((e) => {
    if (adj[e.source]) adj[e.source].out.push(e.target);
    if (adj[e.target]) adj[e.target].in.push(e.source);
  });
  return adj;
};

export const loadFromLS = () => {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_) { return null; }
};

export const persistToLS = (nodes, edges, nodeCount) => {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({ nodes, edges, nodeCount }));
  } catch (_) {}
};

export const clearLS = () => localStorage.removeItem(LS_KEY);

// ---------- store ----------
export const useGraphStore = create((set, get) => ({
  adjacency: {},

  sync: (nodes, edges) => {
    set({ adjacency: buildAdjacency(nodes, edges) });
  },

  getNeighbours: (nodeId) => {
    const entry = get().adjacency[nodeId];
    return entry ?? { in: [], out: [] };
  },
}));
