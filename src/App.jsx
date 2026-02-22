import { useState } from "react";
import "./App.css";
import TaskColumn from "./components/TaskColumn";
import TaskForm from "./components/TaskForm";
import ToDoIcon from "./assets/direct-hit.png";
import InProgressIcon from "./assets/glowing-star.png";
import DoneIcon from "./assets/check-mark-button.png";

const App = () => {
  const [tasks, settasks] = useState([]);
  const handleDelete = (taskIndex) => {
    const updatedTasks = tasks.filter((task, index) => index !== taskIndex);
    settasks(updatedTasks);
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
        />
        <TaskColumn
          title="In Progress"
          icon={InProgressIcon}
          tasks={tasks.filter((task) => task.taskStatus === "in-progress")}
          handleDelete={handleDelete}
        />
        <TaskColumn
          title="Done"
          icon={DoneIcon}
          tasks={tasks.filter((task) => task.taskStatus === "done")}
          handleDelete={handleDelete}
        />
      </main>
    </div>
  );
};

export default App;
