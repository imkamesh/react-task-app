import React from "react";
import "./TaskColumn.css";
import TaskCard from "./TaskCard";
import DropArea from "./DropArea";

const TaskColumn = ({
  title,
  icon,
  tasks,
  handleDelete,
  setDraggedTask,
  onDrop,
}) => {
  return (
    <section className="task-column">
      <h2 className="task-column-heading">
        <img className="task-column-icon" src={icon} alt="Icon" />
        {title}
      </h2>
      <div className="task-column-tasks">
        <DropArea />
        {tasks.map((task, index) => (
          <React.Fragment key={index}>
            <TaskCard
              title={task.taskInput}
              tags={task.tags}
              handleDelete={() => handleDelete(index)}
              onDragStart={() => setDraggedTask(task)}
            />
            <DropArea
              onDrop={(position) => onDrop(task.taskStatus, position)}
            />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default TaskColumn;
