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
              className={`nav-link ${pathname.includes("/projects/") && !pathname.includes("/milestones") ? "active" : ""}`}
              href="/projects"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-folder me-2"></i>Projects
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname.includes("/milestones/") ? "active" : ""}`}
              href="/projects/milestones"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-flag me-2"></i>Milestones
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname.includes("/tasks/") && !pathname.includes("/checklist-items") ? "active" : ""}`}
              href="/tasks"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-clipboard-check me-2"></i>Tasks
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname.includes("/checklist-items/") ? "active" : ""}`}
              href="/tasks/checklist-items"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-list-check me-2"></i>Checklist Items
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname.includes("/comments/") ? "active" : ""}`}
              href="/comments"
              onClick={handleNavigationToggler}
            >
              <i className="bi bi-chat me-2"></i>Comments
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
        </ul>
      </nav>
    </>
  );
}
