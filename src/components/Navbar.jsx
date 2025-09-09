// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
    <div className="container">
      <Link className="navbar-brand" to="/">
        Task Manager
      </Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/create">
              Create Tasks
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/">
              All Tasks
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/completed-tasks">
              Completed
            </Link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
);

export default Navbar;
