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
              Home
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/about/" ? "active" : ""}`}
              href="/about"
              onClick={handleNavigationToggler}
            >
              About
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/users/" ? "active" : ""}`}
              href="/users"
              onClick={handleNavigationToggler}
            >
              Users
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/projects/" ? "active" : ""}`}
              href="/projects"
              onClick={handleNavigationToggler}
            >
              Projects
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/milestones/" ? "active" : ""}`}
              href="/milestones"
              onClick={handleNavigationToggler}
            >
              Milestones
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/tasks/" ? "active" : ""}`}
              href="/tasks"
              onClick={handleNavigationToggler}
            >
              Tasks
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/nasa-api/" ? "active" : ""}`}
              href="/nasa-api"
              onClick={handleNavigationToggler}
            >
              NASA APOD
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
