import { useState } from "react";
import axios from "axios";

const CreateTask = () => {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "To Do",
    priority: "Medium",
    dueDate: "",
    assignedTo: "",
  });
  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3001/tasks", task);

      setTask({
        title: "",
        description: "",
        status: "",
        priority: "",
        dueDate: "",
        assignedTo: "",
      });
    } catch (error) {
      console.error("Error Creating Task", error);
    }
  };
  return (
    <div className="container">
      <h3>Create Task </h3>
      <form onSubmit={handleSubmit} className="p-3">
        <div className="row justify-content-center">
          <div className="col-5 shadow p-3">
            <div className="card">
              <input
                type="text"
                name="title"
                placeholder="Title"
                className="form-control mb-2"
                value={task.title}
                onChange={handleChange}
              />
              <input
                type="text"
                name="description"
                placeholder="Description"
                className="form-control mb-2"
                value={task.description}
                onChange={handleChange}
              />
              <select
                name="status"
                className="form-control mb-2"
                value={task.status}
                onChange={handleChange}
              >
                <option> In Progress </option>
                <option> Completed </option>
                <option> To Do </option>
              </select>
              <select
                name="priority"
                className="form-control mb-2"
                value={task.priority}
                onChange={handleChange}
              >
                <option> Low </option>
                <option> Medium</option>
                <option> High </option>
              </select>
              <input
                type="date"
                name="dueDate"
                placeholder="Priority"
                className="form-control mb-2"
                value={task.dueDate}
                onChange={handleChange}
              />
              <input
                type="text"
                name="assignedTo"
                placeholder="Assigned To "
                className="form-control mb-2"
                value={task.assignedTo}
                onChange={handleChange}
              />
              <button className="btn btn-primary col-3 mt-2" type="submit">
                Add Task
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
export default CreateTask;
