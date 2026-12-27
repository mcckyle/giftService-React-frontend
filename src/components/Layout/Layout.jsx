//****************************************************************************************
// Filename: Layout.jsx
// Date: 26 December 2026
// Author: Kyle McColgan
// Description: This file contains the Layout component for the GiftPlanner project.
//****************************************************************************************

import { NavLink } from "react-router-dom";
import "./Layout.css";

export default function Layout({ children }) {
	return (
	  <section className="layout">
	   <header className="layout-header">
	    <nav className="layout-nav" aria-label="Gift planner sections">
		  <NavLink
		    to="/dashboard"
			end
			className={({ isActive }) =>
			  `layout-link ${isActive ? " active" : ""}`
			}
		  >
		    People
		  </NavLink>
		  
		  <NavLink
		    to="/import"
			className={({ isActive }) =>
			  `layout-link ${isActive ? " active" : ""}`
			}
		  >
		    Import & Export
		  </NavLink>
		</nav>
	   </header>
		
		<main className="layout-content">
		  {children}
		</main>
	  </section>
	);
}