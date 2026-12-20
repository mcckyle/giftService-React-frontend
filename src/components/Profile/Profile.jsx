//****************************************************************************************
// Filename: Profile.jsx
// Date: 17 December 2026
// Author: Kyle McColgan
// Description: This file contains the Profile component for the GiftPlanner project.
//****************************************************************************************

import { useContext, useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./Profile.css"; // Import the CSS file.

export default function Profile()
{
	const navigate = useNavigate();
	const { user, logout, accessToken, setUser } = useContext(AuthContext);
	
	const [openEdit, setOpenEdit] = useState(false);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	const usernameRef = useRef(null);
	
	const [editData, setEditData] = useState({
		username: "",
		email: "",
		bio: ""
	});
	
	function openEditor() {
		setEditData({
			username: user.username || "",
			email: user.email || "",
			bio: user.bio || "",
		});
		setError("");
		setOpenEdit(true);
	};
	function closeEditor() {
		if (!saving)
		{
			setOpenEdit(false);
			setError("");
		}
	}
	function handleChange(event) {
		const { name, value } = event.target;
		setEditData((current) => ({
			...current,
			[name]: value,
		}));
	}
	
	useEffect(() => {
		if (!openEdit)
		{
			return;
		}
		usernameRef.current?.focus();
		
		function handleKeyDown(event) {
			if ((event.key === "Escape") && (!saving))
			{
				closeEditor();
			}
		}
		
		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [openEdit, saving]);
	
	//Save profile changes.
	async function handleSave(event) {
		event.preventDefault();
		const payload = {
			username: editData.username.trim(),
			email: editData.email.trim(),
			bio: editData.bio.trim(),
		};
		if ((!payload.username) || (!payload.email) || (saving))
		{
			return;
		}
		
		setSaving(true);
		setError("");
		
		try
		{
			const response = await fetch("http://localhost:8080/api/users/update", {
				method: "PUT",
				credentials: "include", //Use cookie-based auth.
				headers: {
					"Content-Type": "application/json",
                    Authorization: `Bearer ${accessToken}`,
				},
				body: JSON.stringify(payload),
			});
			
			if (!response.ok)
			{
				throw new Error("Your profile could not be updated!");
			}
			
			const result = await response.json();
			setUser(result.user);
			setOpenEdit(false);
		}
		catch (err)
		{
			setError(err.message || "Unable to update your profile.");
		}
		finally
		{
			setSaving(false);
		}
	};
	
	async function handleLogout() {
		await logout();
		navigate("/login", { replace: true });
	};
	
	//Early return if user is null.
	if (!user)
	{
		return (
		  <div className="profile-loading">
		    Preparing your profile...
		  </div>
		);
	}
	
	return (
	  <section className="profile-card" aria-labelledby="profile-title">
	    <header className="profile-header">
		  <span className="profile-eyebrow">Your Account</span>
		  <h1 id="profile-title">{user.username}</h1>
		  <p>Manage your personal details and account information.</p>
		</header>
		
		<div className="profile-info">
		  <div className="profile-info-item">
		    <span>Email Address</span>
			<p>{user.email}</p>
		  </div>
		  <div className="profile-info-item">
		    <span>About You</span>
		    <p>{user.bio || "No bio added yet."}</p>
		  </div>
		</div>
		
		<div className="profile-actions">
		    <button
			  className="profile-button primary"
			  type="button"
			  onClick={openEditor}
			>
			  Edit Profile
			</button>
			<button
			  className="profile-button danger"
			  type="button"
			  onClick={handleLogout}
			>
			  Log Out
			</button>
		</div>
		
		{/* Modal */}
		{openEdit && (
		   <div
		     className="profile-modal-overlay"
			 onMouseDown={(event) => {
				 if (event.target === event.currentTarget)
				 {
					 closeEditor();
				 }
			 }}
		   >
		    <form
			  className="profile-modal"
			  onSubmit={handleSave}
			  role="dialog"
			  aria-modal="true"
			  aria-labelledby="profile-modal-title"
			>
			  <header className="profile-modal-header">
			    <span className="profile-eyebrow">Account Details</span>
				<h2 id="profile-modal-title">Edit Profile</h2>
			  </header>
			  
			  <div className="profile-field">
			    <label htmlFor="profile-username">Username</label>
			    <input
				  ref={usernameRef}
				  id="profile-username"
				  name="username"
				  value={editData.username}
				  onChange={handleChange}
				  autoComplete="username"
				  maxLength={100}
				  required
			    />
			  </div>
			  
			  <div className="profile-field">
			    <label htmlFor="profile-email">Email Address</label>
			    <input
				  id="profile-email"
				  type="email"
			      name="email"
				  value={editData.email}
				  onChange={handleChange}
				  autoComplete="email"
				  required
			    />
			  </div>
			  
			  <div className="profile-field">
			    <label htmlFor="profile-bio">About You</label>
			    <textarea
				  id="profile-bio"
				  name="bio"
				  rows={3}
				  value={editData.bio}
				  onChange={handleChange}
				  maxLength={500}
				  placeholder="A little about yourself..."
			    />
			  </div>
			  
			  {error && (
			    <p className="profile-error" role="alert">
				  {error}
				</p>
			  )}
			  
			  <footer className="modal-actions">
			    <button
				  className="profile-button primary"
				  type="submit"
				  disabled={saving}
				>
				  {saving ? "Saving..." : "Save Changes"}
				</button>
				
				<button
				  className="profile-button secondary"
				  type="button"
				  onClick={closeEditor}
				  disabled={saving}
				>
				  Cancel
				</button>
			  </footer>
			</form>
		  </div>
		)}
	  </section>		  
    );
};