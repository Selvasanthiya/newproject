// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import TaskList from "./components/TaskList";
// import TaskForm from "./components/TaskForm";

// function App() {
//   const [tasks, setTasks] = useState([]);

//   // Fetch tasks from backend
//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const fetchTasks = async () => {
//     try {
//       const response = await axios.get("http://127.0.0.1:8000/api/tasks/");
//       setTasks(response.data);
//     } catch (error) {
//       console.error("Error fetching tasks:", error);
//     }
//   };

//   // Add new task
//   const addTask = async (taskData) => {
//     try {
//       const response = await axios.post("http://127.0.0.1:8000/api/tasks/", taskData);

//       setTasks([...tasks, response.data]);
//     } catch (error) {
//       console.error("Error adding task:", error);
//     }
//   };

//   // Toggle completion
//   const toggleTaskCompletion = async (id, completed) => {
//     try {
//       const task = tasks.find((t) => t.id === id);
//       const response = await axios.put(`http://127.0.0.1:8000/api/tasks/${id}/`, {
//         ...task,
//         completed: !completed,
//       });
//       setTasks(tasks.map((t) => (t.id === id ? response.data : t)));
//     } catch (error) {
//       console.error("Error updating task:", error);
//     }
//   };

//   return (
//     <div style={{ margin: "20px" }}>
//       <h1>Task Management System</h1>
//       <TaskForm addTask={addTask} />
//       <TaskList tasks={tasks} toggleTaskCompletion={toggleTaskCompletion} />
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from "react";
import axios from "axios";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/tasks/");
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const addTask = async (taskData) => {
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/tasks/", taskData);
      setTasks([...tasks, response.data]);
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const toggleTaskCompletion = async (id, completed) => {
    try {
      const task = tasks.find((t) => t.id === id);
      const response = await axios.put(`http://127.0.0.1:8000/api/tasks/${id}/`, {
        ...task,
        completed: !completed,
      });
      setTasks(tasks.map((t) => (t.id === id ? response.data : t)));
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  return (
    <div style={{
      maxWidth: "700px",
      margin: "40px auto",
      padding: "25px",
      background: "#fff",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      fontFamily: "Arial, sans-serif"
    }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50" }}>Task Management System</h1>
      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} toggleTaskCompletion={toggleTaskCompletion} />
    </div>
  );
}

export default App;
