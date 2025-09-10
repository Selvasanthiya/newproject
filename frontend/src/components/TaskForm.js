// import React, { useState } from "react";

// function TaskForm({ addTask }) {
//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//     start_date: "",
//     end_date: "",
//     completed: false,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === "checkbox" ? checked : value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     addTask(formData);
//     setFormData({
//       name: "",
//       description: "",
//       start_date: "",
//       end_date: "",
//       completed: false,
//     });
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
//       <input
//         type="text"
//         name="name"
//         placeholder="Task Name"
//         value={formData.name}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="text"
//         name="description"
//         placeholder="Description"
//         value={formData.description}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="date"
//         name="start_date"
//         value={formData.start_date}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="date"
//         name="end_date"
//         value={formData.end_date}
//         onChange={handleChange}
//         required
//       />
//       <label>
//         Completed
//         <input
//           type="checkbox"
//           name="completed"
//           checked={formData.completed}
//           onChange={handleChange}
//         />
//       </label>
//       <button type="submit">Add Task</button>
//     </form>
//   );
// }

// export default TaskForm;




import React, { useState } from "react";

function TaskForm({ addTask }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    start_date: "",
    end_date: "",
    completed: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(formData);
    setFormData({
      name: "",
      description: "",
      start_date: "",
      end_date: "",
      completed: false,
    });
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}
    >
      <input
        type="text"
        name="name"
        placeholder="Task Name"
        value={formData.name}
        onChange={handleChange}
        required
        style={{ flex: "1 1 45%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
        style={{ flex: "1 1 45%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
      />
      <input
        type="date"
        name="start_date"
        value={formData.start_date}
        onChange={handleChange}
        required
        style={{ flex: "1 1 45%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
      />
      <input
        type="date"
        name="end_date"
        value={formData.end_date}
        onChange={handleChange}
        required
        style={{ flex: "1 1 45%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
      />
      <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        Completed
        <input
          type="checkbox"
          name="completed"
          checked={formData.completed}
          onChange={handleChange}
        />
      </label>
      <button 
        type="submit" 
        style={{
          flex: "1 1 100%", 
          padding: "10px", 
          background: "#3498db", 
          color: "white", 
          border: "none", 
          borderRadius: "8px", 
          fontWeight: "bold", 
          cursor: "pointer"
        }}
      >
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
