// import React from "react";

// function TaskList({ tasks, toggleTaskCompletion }) {
//   return (
//     <div>
//       <h2>Task List</h2>
//       {tasks.length === 0 ? (
//         <p>No tasks available</p>
//       ) : (
//         <ul>
//           {tasks.map((task) => (
//             <li key={task.id}>
//               <strong>{task.name}</strong> - {task.description} <br />
//               {task.start_date} → {task.end_date} <br />
//               <label>
//                 Completed:
//                 <input
//                   type="checkbox"
//                   checked={task.completed}
//                   onChange={() => toggleTaskCompletion(task.id, task.completed)}
//                 />
//               </label>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default TaskList;



import React from "react";

function TaskList({ tasks, toggleTaskCompletion }) {
  return (
    <div>
      <h2 style={{ color: "#2c3e50" }}>Task List</h2>
      {tasks.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((task) => (
            <li 
              key={task.id} 
              style={{
                background: task.completed ? "#d5f5e3" : "#f9e79f",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "8px",
                transition: "0.2s"
              }}
            >
              <strong style={{ fontSize: "18px" }}>{task.name}</strong>
              <div style={{ color: "#7f8c8d" }}>{task.description}</div>
              <small style={{ color: "#555" }}>
                {task.start_date} → {task.end_date}
              </small>
              <br />
              <label style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "8px" }}>
                Completed:
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTaskCompletion(task.id, task.completed)}
                />
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
