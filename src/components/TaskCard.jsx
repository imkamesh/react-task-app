import React from "react";
import "./TaskCard.css";
import Tag from "./Tag";
import DeleteIcon from "../assets/delete.png";

const TaskCard = ({ title, tags, handleDelete, onDragStart }) => {
  return (
    <article
      className="task-card"
      draggable
      onDragStart={onDragStart}
      onDragEnd={() => onDragStart(null)}
    >
      <p className="task-card-description">{title}</p>
      <div className="task-card-bottom">
        <div className="task-card-tags">
          {tags.map((tag) => (
            <Tag key={tag} tagName={tag} isSelected={true} />
          ))}
        </div>
        <div className="task-card-delete" onClick={handleDelete}>
          <img className="delete-icon" src={DeleteIcon} alt="Delete Icon" />
        </div>
      </div>
    </article>
  );
};

export default TaskCard;
