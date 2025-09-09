import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const CompletedTaskTable = () => {
  const [tasks, setTasks] = useState([]);
  const fetchTasks = () => {
    axios
      .get("http://localhost:3001/tasks")
      .then((response) => setTasks(response.data))
      .catch((error) => console.error("Error fetching Tasks", error));
  };
  useEffect(() => {
    fetchTasks();
  }, []);

  const completedTasks = tasks.filter(
    (task) => task.status.toLowerCase() === "completed"
  );
  if (tasks.length === 0) {
    return <p> No completed tasks </p>;
  }

  return (
    <div className="container mt-4">
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Due Date</th>
            <th> Owner</th>
          </tr>
        </thead>
        <tbody>
          {completedTasks.map((task, index) => (
            <tr key={task.id}>
              <td>{index + 1}</td>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>{task.status}</td>
              <td>{task.priority}</td>
              <td>{task.dueDate}</td>
              <td>{task.assignedTo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompletedTaskTable;
