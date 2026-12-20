//****************************************************************************************
// Filename: Header.jsx
// Date: 17 December 2026
// Author: Kyle McColgan
// Description: This file contains the Header component for the GiftPlanner project.
//****************************************************************************************

import { useEffect, useState, useContext, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from '../../context/AuthContext';
import "./Header.css";  // Import the CSS file here.

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const avatarRef = useRef(null);
  const menuButtonRef = useRef(null);
  const navigate = useNavigate();
  
  async function handleLogout(){
	  setMenuOpen(false);
	  await logout(); //Call global logout logic.
	  //Redirect AFTER logout state is fully cleared.
	  navigate("/login", { replace: true }); 
  };
  
  //Close dropdown menu on outside click listener.
  useEffect(() => {
	  if (!menuOpen)
	  {
		  return;
	  }
	  function handlePointerDown(event){
		  if ((avatarRef.current) && (!avatarRef.current.contains(event.target)))
		  {
			  setMenuOpen(false);
		  }
	  }
	  function handleKeyDown(event){
		  if (event.key === "Escape")
		  {
			  setMenuOpen(false);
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
  
  function closeMenu()
  {
	  setMenuOpen(false);
  }
  
  return (
	  <header className="header">
		<div className="header-inner">
		
		  {/* Left Logo. */}
		  <Link to="/" className="logo" aria-label="Gift Planner home">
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
			  aria-label="Open account menu"
			  aria-haspopup="menu"
			  aria-expanded={menuOpen}
			  aria-controls="account-menu"
		      onClick={() => setMenuOpen((open) => ! open)}
			>
			  <span className="avatar" aria-hidden="true">
			    {user.username?.charAt(0).toUpperCase() || "?"}
			  </span>
			</button>
			{menuOpen && (
			  <div
			    className="menu open"
				id="account-menu"
				role="menu"
				aria-label="Account menu"
			  >
			    <Link to="/profile" className="menu-item" role="menuitem" onClick={closeMenu}>
				  Profile
				</Link>
				<Link to="/settings" className="menu-item" role="menuitem" onClick={closeMenu}>
				  Settings
				</Link>
				<div className="menu-divider" />
				<button className="menu-item danger" type="button" role="menuitem" onClick={handleLogout}>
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

export default Header;