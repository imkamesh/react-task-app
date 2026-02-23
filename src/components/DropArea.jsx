import React, { useState } from "react";
import "./DropArea.css";

const DropArea = ({ onDrop }) => {
  const [showDrop, setShowDrop] = useState(false);
  return (
    <section
      onDragEnter={() => setShowDrop(true)}
      onDragLeave={() => setShowDrop(false)}
      onDrop={(e) => {
        e.preventDefault();
        onDrop(e.currentTarget.dataset.position);
      }}
      data-position={onDrop ? "top" : null}
      className={showDrop ? "drop-area" : "hide-drop-area"}
    >
      DropArea
    </section>
  );
};

export default DropArea;
