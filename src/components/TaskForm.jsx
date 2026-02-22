import React, { useState } from "react";
import "./TaskForm.css";
import Tag from "./Tag";

const TaskForm = ({ setTasks }) => {
  const [taskData, settaskData] = useState({
    taskInput: "",
    taskStatus: "todo",
    tags: [],
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    settaskData((prevData) => ({ ...prevData, [name]: value }));
  };
  const isSelected = (tag) => taskData.tags.includes(tag);
  const selectTag = (tag) => {
    settaskData((prevData) => ({
      ...prevData,
      tags: prevData.tags.includes(tag)
        ? prevData.tags.filter((t) => t !== tag)
        : [...prevData.tags, tag],
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setTasks((prevTasks) => [
      ...prevTasks,
      {
        ...taskData,
      },
    ]);
    settaskData({
      taskInput: "",
      taskStatus: "todo",
      tags: [],
    });
  };
  return (
    <header className="app-header">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={taskData.taskInput}
          className="task-input"
          placeholder="Enter your Task"
          name="taskInput"
          onChange={handleChange}
        />
        <div className="task-form-bottom">
          <div className="task-tag-group">
            <Tag
              tagName="HTML"
              selectTag={selectTag}
              isSelected={isSelected("HTML")}
            />
            <Tag
              tagName="CSS"
              selectTag={selectTag}
              isSelected={isSelected("CSS")}
            />
            <Tag
              tagName="JavaScript"
              selectTag={selectTag}
              isSelected={isSelected("JavaScript")}
            />
            <Tag
              tagName="React"
              selectTag={selectTag}
              isSelected={isSelected("React")}
            />
          </div>
          <div className="task-status-group">
            <select
              className="task-status"
              name="taskStatus"
              value={taskData.taskStatus}
              onChange={handleChange}
            >
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <button type="submit" className="task-submit">
              + Add Task
            </button>
          </div>
        </div>
      </form>
    </header>
  );
};

export default TaskForm;
