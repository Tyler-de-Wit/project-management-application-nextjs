"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const [navigationVisible, setNavigationVisible] = useState(false);

  const handleNavigationToggler = () => {
    setNavigationVisible(!navigationVisible);
  };

  const pathname = usePathname();
  return (
    <>
      {/* Mobile Sidebar Menu Toggler */}
      <div
        className="navigation-toggler-button d-block d-md-none"
        onClick={handleNavigationToggler}
      >
        <div className="hamburger-button-line"></div>
        <div className="hamburger-button-line"></div>
        <div className="hamburger-button-line"></div>
      </div>

      <nav
        className={`col-md-3 col-lg-2 sidebar p-3 d-md-block ${navigationVisible ? "" : "d-none"}`}
      >
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/" ? "active" : ""}`}
              href="/"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-house me-2"></i>Home
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/about/" ? "active" : ""}`}
              href="/about"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-file-person me-2"></i>About
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname.includes("/users/") ? "active" : ""}`}
              href="/users"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-people me-2"></i>Users
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname.includes("/projects/") ? "active" : ""}`}
              href="/projects"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-card-checklist me-2"></i>Projects
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname.includes("/milestones/") ? "active" : ""}`}
              href="/milestones"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-signpost-2 me-2"></i>Milestones
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname.includes("/tasks/") ? "active" : ""}`}
              href="/tasks"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-list-task me-2"></i>Tasks
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/nasa-api/" ? "active" : ""}`}
              href="/nasa-api"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-moon me-2"></i>NASA APOD
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
