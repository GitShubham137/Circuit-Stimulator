  import { ReactFlow, Background, Controls, BackgroundVariant, applyEdgeChanges, applyNodeChanges } from '@xyflow/react';
  import '@xyflow/react/dist/style.css';
  import React, { useState, useCallback } from 'react';

  const initialNodes = [
    {
      id: 'n1',
      position: { x: 300, y: 300 },
      data: { label: 'Node 1' },
      type: 'input',
    },
    {
      id: 'n2',
      position: { x: 400, y: 400 },
      data: { label: 'Node 2' },
    },
  ];


  const initialEdges = [
    {
      id: 'n1-n2',
      source: 'n1',
      target: 'n2',
      animated: true,
    },
  ];

  export default function Canvas() {
    const [nodes, setNodes] = useState(initialNodes);
    const [edges, setEdges] = useState(initialEdges);

    const onNodesChange = useCallback(
      (changes) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
      [],
    );
    const onEdgesChange = useCallback(
      (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
      [],
    );

    return (
      <div style={{ height: '100%', width: '100%' }}>
        <ReactFlow nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView>
          <Background bgColor='#cbd5e0' color="black" variant={BackgroundVariant.Dots} />
          <Controls />
        </ReactFlow>
      </div>
    );
  }