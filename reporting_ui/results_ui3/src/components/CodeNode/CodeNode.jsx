import React, { useState, useRef, useEffect } from 'react';
import CodeExpansion from '../CodeExpansion/CodeExpansion';
import styles from './CodeNode.module.css';

function CodeNode({ code, position, onDrag, onClick, isExpanded }) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const nodeRef = useRef(null);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return; // Only handle left mouse button
    // Don't drag if clicking on expansion content
    if (e.target.closest('[data-expansion]')) return;
    
    const rect = nodeRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setIsDragging(true);
    setHasMoved(false);
    e.preventDefault();
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      const newPosition = {
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y
      };
      setHasMoved(true);
      onDrag(code.code_id, newPosition);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      // Small delay to allow click handler to check hasMoved
      setTimeout(() => setHasMoved(false), 100);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, code.code_id, onDrag]);

  const handleClick = (e) => {
    // Only trigger click if we didn't just drag
    // Check if click happened on the expansion area
    if (e.target.closest('[data-expansion]')) {
      return;
    }
    if (!hasMoved && !isDragging) {
      onClick(code.code_id);
    }
  };

  return (
    <div
      ref={nodeRef}
      className={`${styles.node} ${isDragging ? styles.dragging : ''} ${isExpanded ? styles.expanded : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        zIndex: isExpanded ? 10 : 1
      }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <div className={styles.nodeContent}>
        <h3 className={styles.nodeTitle}>{code.code}</h3>
        <div className={styles.nodeMetadata}>
          <span className={styles.occurrences}>{code.quantity} occurrences</span>
          <span className={styles.participants}>{code.unique_participants} participants</span>
        </div>
      </div>
      {isExpanded && (
        <CodeExpansion code={code} />
      )}
    </div>
  );
}

export default CodeNode;

