import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const TaskTable = () => {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const navigate = useNavigate();
  //fetch tasks
  const fetchTasks = () => {
    axios
      .get("http://localhost:3001/tasks")
      .then((response) => setTasks(response.data))
      .catch((error) => console.error("Error fetching Tasks", error));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  //Delete tasks
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Error deleting Tasks", error);
    }
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const getSortIndicator = (key) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === "asc" ? " ↑" : " ↓";
    }
    return "";
  };

  const sortedTasks = useMemo(() => {
    let sortableTasks = [...tasks];
    if (sortConfig.key) {
      sortableTasks.sort((a, b) => {
        const aVal = a[sortConfig.key]?.toString().toLowerCase() || "";
        const bVal = b[sortConfig.key]?.toString().toLowerCase() || "";
        if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return sortableTasks;
  }, [tasks, sortConfig]);

  const filteredTasks = sortedTasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.priority.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const incompleteTasks = filteredTasks.filter(
    (task) => task.status.toLowerCase() !== "completed"
  );

  const completedTasks = filteredTasks.filter(
    (task) => task.status.toLowerCase() === "completed"
  );

  //csv export
  const exportToCSV = () => {
    const headers = [
      "ID",
      "Title",
      "Description",
      "Status",
      "Priority",
      "Due Date",
      "Assigned To",
    ];
    const rows = filteredTasks.map((task, index) => [
      index + 1,
      task.title,
      task.description,
      task.status,
      task.priority,
      task.dueDate,
      task.assignedTo,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      headers.join(",") +
      "\n" +
      rows.map((e) => e.join(",")).join("\n");

    const encodeUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodeUri);
    link.setAttribute("download", "task_list.csv");
    document.body.appendChild(link);
    link.click();
  };

  // filter task based on search

  return (
    <div className="container">
      <div className="row">
        <h3> Task List </h3>
        <div className="d-flex justify-content-between">
          <div>
            <input
              type="text"
              className="form-control col-3"
              placeholder="Search Tasks"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <button
              className="btn btn-success  mb-3 ms-auto"
              onClick={exportToCSV}
            >
              Export to CSV
            </button>

            <button
              className="btn btn-secondary ms-2 mb-3"
              onClick={() =>
                navigate("/completed-tasks", { state: { completedTasks } })
              }
            >
              View Completed Tasks
            </button>
          </div>
        </div>

        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th> ID </th>
              <th onClick={() => handleSort("title")}>
                Title{getSortIndicator("title")}
              </th>
              <th onClick={() => handleSort("description")}>
                Description{getSortIndicator("description")}
              </th>
              <th onClick={() => handleSort("status")}>
                Status {getSortIndicator("status")}
              </th>
              <th onClick={() => handleSort("priority")}>
                Priority {getSortIndicator("priority")}
              </th>
              <th onClick={() => handleSort("dueDate")}>
                Due Date {getSortIndicator("dueDate")}
              </th>
              <th onClick={() => handleSort("assignedTo")}>
                Assigned To {getSortIndicator("assignedTo")}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {incompleteTasks.map((task, index) => (
              <tr key={task.id}>
                <td> {index + 1} </td>
                <td> {task.title} </td>
                <td> {task.description} </td>
                <td> {task.status} </td>
                <td> {task.priority} </td>
                <td> {task.dueDate} </td>
                <td> {task.assignedTo} </td>
                <td>
                  <Link to={`/edit/${task.id}`}>
                    <button className="btn btn-primary me-2">Edit</button>
                  </Link>

                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskTable;
