import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CompletedTaskTable from "./CompletedTaskTable";

const CompletedTasksPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const completedTasks = location.state?.completedTasks || [];

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Completed Tasks</h3>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Back to Task List
        </button>
      </div>

      {completedTasks.length > 0 ? (
        <CompletedTaskTable tasks={completedTasks} />
      ) : (
        <p>No completed tasks found.</p>
      )}
    </div>
  );
};

export default CompletedTasksPage;
