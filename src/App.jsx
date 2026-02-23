import { useState, useEffect } from "react";
import "./App.css";
import TaskColumn from "./components/TaskColumn";
import TaskForm from "./components/TaskForm";
import ToDoIcon from "./assets/direct-hit.png";
import InProgressIcon from "./assets/glowing-star.png";
import DoneIcon from "./assets/check-mark-button.png";

const oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];

const App = () => {
  const [tasks, settasks] = useState(oldTasks);
  const [draggedTask, setDraggedTask] = useState(null);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  const handleDelete = (taskIndex) => {
    const updatedTasks = tasks.filter((task, index) => index !== taskIndex);
    settasks(updatedTasks);
  };
  const onDrop = (status, position) => {
    console.log("Dropped on", status, position);
  };
  return (
    <div className="app">
      <TaskForm setTasks={settasks} />
      <main className="app-main">
        <TaskColumn
          title="To Do"
          icon={ToDoIcon}
          tasks={tasks.filter((task) => task.taskStatus === "todo")}
          handleDelete={handleDelete}
          setDraggedTask={setDraggedTask}
          onDrop={onDrop}
        />
        <TaskColumn
          title="In Progress"
          icon={InProgressIcon}
          tasks={tasks.filter((task) => task.taskStatus === "in-progress")}
          handleDelete={handleDelete}
          setDraggedTask={setDraggedTask}
          onDrop={onDrop}
        />
        <TaskColumn
          title="Done"
          icon={DoneIcon}
          tasks={tasks.filter((task) => task.taskStatus === "done")}
          handleDelete={handleDelete}
          setDraggedTask={setDraggedTask}
          onDrop={onDrop}
        />
      </main>
    </div>
  );
};

export default App;
