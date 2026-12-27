//****************************************************************************************
// Filename: Header.jsx
// Date: 26 December 2026
// Author: Kyle McColgan
// Description: This file contains the Header component for the GiftPlanner project.
//****************************************************************************************

import { useEffect, useState, useContext, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from '../../context/AuthContext';
import "./Header.css";  // Import the CSS file here.

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const avatarRef = useRef(null);
  const menuButtonRef = useRef(null);
  const navigate = useNavigate();
  
  //Close the account menu.
  function closeMenu()
  {
	  setMenuOpen(false);
  }
  
  //Handle account logout.
  async function handleLogout(){
	  closeMenu();
	  await logout(); //Call global logout logic.
	  //Redirect AFTER logout state is fully cleared.
	  navigate("/login", { replace: true }); 
  };
  
  //Handle outside clicks and Escape.
  useEffect(() => {
	  if (!menuOpen)
	  {
		  return;
	  }
	  function handlePointerDown(event){
		  if ((avatarRef.current) && (!avatarRef.current.contains(event.target)))
		  {
			  closeMenu();
		  }
	  }
	  function handleKeyDown(event){
		  if (event.key === "Escape")
		  {
			  closeMenu();
			  menuButtonRef.current?.focus();
		  }
	  }
	  document.addEventListener("pointerdown", handlePointerDown);
	  document.addEventListener("keydown", handleKeyDown);
	  return () => {
		  document.removeEventListener("pointerdown", handlePointerDown);
		  document.removeEventListener("keydown", handleKeyDown);
	  };
  }, [menuOpen]);
  
  const avatarInitial = user?.username?.trim().charAt(0).toUpperCase() || "?";
  
  return (
	  <header className="header">
		<div className="header-inner">
		
		  {/* Left Logo. */}
		  <Link
		    to="/"
			className="logo"
			aria-label="Gift Planner home"
			onClick={closeMenu}
		  >
		    Gift Planner
		  </Link>
		
		  {/* Primary Navigation. */}
		  <nav className="nav" aria-label="Primary navigation">
		    <NavLink
			  to="/"
			  end
			  className={({ isActive }) =>
			    `nav-item${isActive ? " active" : ""}`
			  }
			>
			  Home
			</NavLink>
		    <NavLink
			  to="/dashboard"
			  className={({ isActive }) =>
			    `nav-item${isActive ? " active" : ""}`
			  }
			>
			  Dashboard
			</NavLink>
		  </nav>
		
		  {/* Right Side: Auth / User Avatar. */}
		  <div className="header-actions">
		    {user ? (
		    <div className="avatar-wrapper" ref={avatarRef}>
		    <button
			  ref={menuButtonRef}
			  className="avatar-button"
			  type="button"
			  aria-label="Account options"
			  aria-expanded={menuOpen}
			  aria-controls={menuOpen ? "account-menu" : undefined}
		      onClick={() => setMenuOpen((open) => ! open)}
			>
			  <span className="avatar" aria-hidden="true">
			    {avatarInitial}
			  </span>
			</button>
			{menuOpen && (
			  <div
			    className="account-menu"
				id="account-menu"
				aria-label="Account options"
			  >
			    <Link to="/profile" className="menu-item" onClick={closeMenu}>
				  Profile
				</Link>
				<Link to="/settings" className="menu-item" onClick={closeMenu}>
				  Settings
				</Link>
				<div className="menu-divider" aria-hidden="true" />
				<button className="menu-item danger" type="button" onClick={handleLogout}>
				  Log out
				</button>
			  </div>
		      )}
			</div>
		) : (
		  <div className="auth-links">
		    <Link to="/login" className="auth-link">Login</Link>
		    <Link to="/register" className="auth-link primary">Register</Link>
		  </div>
		)}
		</div>
	  </div>
	</header>
  );
};