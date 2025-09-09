import { Route, Routes } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import TaskTable from "./components/TaskTable";
import CreateTask from "./CreateTask";
import EditTask from "./components/EditTask";
import CompletedTaskTable from "./components/CompletedTaskTable";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/create" element={<CreateTask />} />
        <Route path="/" element={<TaskTable />} />
        <Route path="/edit/:id" element={<EditTask />} />
        <Route path="/completed-tasks" element={<CompletedTaskTable />} />
      </Routes>
    </>
  );
}

export default App;
