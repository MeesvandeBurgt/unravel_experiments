import React, { useState, useEffect } from 'react';
import CodeNode from '../CodeNode/CodeNode';
import styles from './Whiteboard.module.css';

function Whiteboard({ codes }) {
  const [nodePositions, setNodePositions] = useState({});
  const [expandedNodeId, setExpandedNodeId] = useState(null);

  // Initialize node positions in a grid layout
  useEffect(() => {
    if (codes.length > 0 && Object.keys(nodePositions).length === 0) {
      const initialPositions = {};
      const cols = Math.ceil(Math.sqrt(codes.length));
      const nodeWidth = 250;
      const nodeHeight = 120;
      const spacing = 20;
      
      codes.forEach((code, index) => {
        const row = Math.floor(index / cols);
        const col = index % cols;
        initialPositions[code.code_id] = {
          x: col * (nodeWidth + spacing) + 50,
          y: row * (nodeHeight + spacing) + 50
        };
      });
      
      setNodePositions(initialPositions);
    }
  }, [codes, nodePositions]);

  const handleNodeDrag = (codeId, newPosition) => {
    setNodePositions(prev => ({
      ...prev,
      [codeId]: newPosition
    }));
  };

  const handleNodeClick = (codeId) => {
    setExpandedNodeId(expandedNodeId === codeId ? null : codeId);
  };

  if (codes.length === 0) {
    return (
      <div className={styles.whiteboard}>
        <div className={styles.loading}>Loading codes...</div>
      </div>
    );
  }

  return (
    <div className={styles.whiteboard}>
      {codes.map(code => (
        <CodeNode
          key={code.code_id}
          code={code}
          position={nodePositions[code.code_id] || { x: 0, y: 0 }}
          onDrag={handleNodeDrag}
          onClick={handleNodeClick}
          isExpanded={expandedNodeId === code.code_id}
        />
      ))}
    </div>
  );
}

export default Whiteboard;

