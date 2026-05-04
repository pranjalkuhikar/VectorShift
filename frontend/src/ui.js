// src/ui.js

import { useState, useRef, useCallback } from "react";
import ReactFlow, { Controls, Background, MiniMap } from "reactflow";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";
import { NodeFactory } from "./nodes/NodeFactory";
import { NODE_REGISTRY } from "./nodes/registry";

import "reactflow/dist/style.css";

// Centralised Node Types mapping using the Factory
const nodeTypes = Object.keys(NODE_REGISTRY).reduce((acc, key) => {
  acc[key] = (props) => <NodeFactory {...props} type={key} />;
  return acc;
}, {});

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [instance, setInstance] = useState(null);
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useStore(selector, shallow);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const data = JSON.parse(
        event.dataTransfer.getData("application/reactflow"),
      );
      if (!data?.nodeType) return;

      const position = instance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const id = getNodeID(data.nodeType);
      addNode({
        id,
        type: data.nodeType,
        position,
        data: { id, nodeType: data.nodeType },
      });
    },
    [instance, getNodeID, addNode],
  );

  return (
    <div ref={reactFlowWrapper} style={{ width: "100vw", height: "100%" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        onInit={setInstance}
        nodeTypes={nodeTypes}
        snapGrid={[20, 20]}
        connectionLineType="smoothstep"
        connectionLineStyle={{ stroke: "var(--accent-blue)", strokeWidth: 2 }}
        defaultEdgeOptions={{
          animated: true,
          style: { stroke: "var(--accent-blue)", strokeWidth: 2 },
        }}
      >
        <Background
          color="var(--color-graphite-800)"
          variant="dots"
          gap={20}
          size={1}
        />
        <Controls />
        {nodes.length === 0 && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: "var(--text-muted)",
              textAlign: "center",
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            <div
              style={{ fontSize: "24px", marginBottom: "8px", opacity: 0.5 }}
            >
              ✧
            </div>
            <div
              style={{
                fontSize: "14px",
                fontWeight: "500",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              Drag components to build your pipeline
            </div>
          </div>
        )}
        <MiniMap
          style={{
            background: "var(--color-graphite-950)",
            border: "1px solid var(--color-charcoal-600)",
            borderRadius: "12px",
            bottom: 20,
            right: 20,
          }}
          maskColor="rgba(0,0,0,0.4)"
          nodeColor={() => "var(--color-onyx-800)"}
        />
      </ReactFlow>
    </div>
  );
};
