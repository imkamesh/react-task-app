import React from "react";
import "./TaskColumn.css";
import TaskCard from "./TaskCard";

const TaskColumn = ({ title, icon, tasks, handleDelete }) => {
  return (
    <section className="task-column">
      <h2 className="task-column-heading">
        <img className="task-column-icon" src={icon} alt="Icon" />
        {title}
      </h2>
      <div className="task-column-tasks">
        {tasks.map((task, index) => (
          <TaskCard
            key={index}
            title={task.taskInput}
            tags={task.tags}
            handleDelete={() => handleDelete(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default TaskColumn;
