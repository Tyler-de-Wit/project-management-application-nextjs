"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <nav className="col-md-3 col-lg-2 d-md-block sidebar p-3">
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/" ? "active" : ""}`}
              href="/"
            >
              Home
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/about/" ? "active" : ""}`}
              href="/about"
            >
              About
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/users/" ? "active" : ""}`}
              href="/users"
            >
              Users
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/projects/" ? "active" : ""}`}
              href="/projects"
            >
              Projects
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/milestones/" ? "active" : ""}`}
              href="/milestones"
            >
              Milestones
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/tasks/" ? "active" : ""}`}
              href="/tasks"
            >
              Tasks
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              className={`nav-link ${pathname === "/nasa-api/" ? "active" : ""}`}
              href="/nasa-api"
            >
              NASA APOD
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
