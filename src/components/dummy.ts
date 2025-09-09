import React, { useEffect, useState } from "react";
import axios from "axios";

const TaskTable = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = () => {
    axios
      .get("http://localhost:3001/tasks")
      .then((response) => setTasks(response.data))
      .catch((error) => console.error("Error fetching tasks:", error));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `http://localhost:3000/tasks/${editingTask.id}`,
        editingTask
      );
      setEditingTask(null);
      fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const handleChange = (e) => {
    setEditingTask({ ...editingTask, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h3>Task List</h3>
      <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Due Date</th>
            <th>Assigned To</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>{task.status}</td>
              <td>{task.priority}</td>
              <td>{task.dueDate}</td>
              <td>{task.assignedTo}</td>
              <td>
                <button onClick={() => handleEdit(task)}>Edit</button>
                <button
                  onClick={() => handleDelete(task.id)}
                  style={{ marginLeft: "8px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editingTask && (
        <div style={{ marginTop: "20px" }}>
          <h3>Edit Task</h3>
          <input
            name="title"
            value={editingTask.title}
            onChange={handleChange}
          />
          <input
            name="description"
            value={editingTask.description}
            onChange={handleChange}
          />
          <select
            name="status"
            value={editingTask.status}
            onChange={handleChange}
          >
            <option>To Do</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <select
            name="priority"
            value={editingTask.priority}
            onChange={handleChange}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <input
            name="dueDate"
            type="date"
            value={editingTask.dueDate}
            onChange={handleChange}
          />
          <input
            name="assignedTo"
            value={editingTask.assignedTo}
            onChange={handleChange}
          />
          <button onClick={handleUpdate}>Update</button>
        </div>
      )}
    </div>
  );
};

export default TaskTable;
