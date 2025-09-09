import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3001/tasks/${id}`)
      .then((res) => setTask(res.data))
      .catch((err) => console.error("Error fetching task", err));
  }, [id]);

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:3001/tasks/${id}`, task);
      navigate("/");
    } catch (err) {
      console.err("Error deleting task", err);
    }
  };

  if (!task) return <p> Loading... </p>;
  return (
    <div className="container">
      <h3> Edit Task #{id} </h3>
      <div className="card shadow justify-content-center w-75 mx-auto">
        <div className="row">
          <div className="col-6">
            <input
              name="title"
              className="form-control mb-2"
              placeholder="Title"
              value={task.title}
              onChange={handleChange}
            />
            <input
              name="description"
              className="form-control mb-2"
              placeholder="Description"
              value={task.description}
              onChange={handleChange}
            />
            <input
              name="assignedTo"
              className="form-control mb-2"
              placeholder="Assigned To"
              value={task.assignedTo}
              onChange={handleChange}
            />
          </div>
          <div className="col-6">
            <select
              name="status"
              value={task.status}
              onChange={handleChange}
              className="form-select mb-2"
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <select
              value={task.priority}
              name="priority"
              onChange={handleChange}
              className="form-select mb-2"
            >
              <option>Low</option>
              <option>Medium </option>
              <option>High</option>
            </select>

            <input
              name="dueDate"
              className="form-control mb-2"
              type="date"
              placeholder="Due Date"
              value={task.dueDate}
              onChange={handleChange}
            />
          </div>
          <button
            className="btn btn-primary btn-md col-3 mx-auto "
            onClick={handleUpdate}
          >
            {" "}
            Update{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTask;
