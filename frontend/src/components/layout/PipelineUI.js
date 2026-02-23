// components/layout/PipelineUI.js

import { useState, useRef, useCallback, useEffect } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { shallow } from 'zustand/shallow';
import { useStore } from '../../store';
import { useGraphStore } from '../../store';
import { InputNode } from '../../nodes/inputNode';
import { LLMNode } from '../../nodes/llmNode';
import { OutputNode } from '../../nodes/outputNode';
import { TextNode } from '../../nodes/textNode';
import { FilterNode } from '../../nodes/filterNode';
import { TransformNode } from '../../nodes/transformNode';
import { MergeNode } from '../../nodes/mergeNode';
import { APINode } from '../../nodes/apiNode';
import { DatabaseNode } from '../../nodes/databaseNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode, llm: LLMNode, customOutput: OutputNode,
  text: TextNode, filter: FilterNode, transform: TransformNode,
  merge: MergeNode, api: APINode, database: DatabaseNode,
};

const selector = (state) => ({
  nodes: state.nodes, edges: state.edges,
  getNodeID: state.getNodeID, addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const { nodes, edges, getNodeID, addNode, onNodesChange, onEdgesChange, onConnect } = useStore(selector, shallow);
  const syncGraph = useGraphStore((s) => s.sync);

  useEffect(() => { syncGraph(nodes, edges); }, [nodes, edges, syncGraph]);

  const getInitNodeData = (nodeID, type) => {
    const nodeNum = parseInt(nodeID.split('-')[1], 10);
    return { id: nodeID, nodeType: type, nodeNum };
  };

  const onDrop = useCallback((event) => {
    event.preventDefault();
    const bounds = reactFlowWrapper.current.getBoundingClientRect();
    if (event?.dataTransfer?.getData('application/reactflow')) {
      const { nodeType: type } = JSON.parse(event.dataTransfer.getData('application/reactflow'));
      if (!type) return;
      const position = reactFlowInstance.project({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
      const nodeID = getNodeID();
      addNode({ id: nodeID, type, position, data: getInitNodeData(nodeID, type) });
    }
  }, [reactFlowInstance, getNodeID, addNode]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onReconnect = useCallback((oldEdge, newConnection) => {
    onEdgesChange([{ type: 'remove', id: oldEdge.id }]);
    onConnect(newConnection);
  }, [onEdgesChange, onConnect]);

  return (
    <div ref={reactFlowWrapper} style={{ width: '100%', height: '70vh' }}>
      <ReactFlow
        nodes={nodes} edges={edges}
        onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}
        onConnect={onConnect} onDrop={onDrop} onDragOver={onDragOver}
        onInit={setReactFlowInstance} nodeTypes={nodeTypes}
        proOptions={proOptions} snapGrid={[gridSize, gridSize]}
        connectionLineType='smoothstep'
        deleteKeyCode="Delete" onReconnect={onReconnect} edgesReconnectable={true}
      >
        <Background color="#aaa" gap={gridSize} />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
};
