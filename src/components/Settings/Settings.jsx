//****************************************************************************************
// Filename: Settings.jsx
// Date: 18 December 2026
// Author: Kyle McColgan
// Description: This file contains the Settings component for the GiftPlanner project.
//****************************************************************************************

import { useContext, useEffect, useState } from "react";
import ConfirmModal from "../ConfirmModal/ConfirmModal.jsx";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import "./Settings.css";

export default function Settings() {
	const { accessToken } = useContext(AuthContext);
	const [theme, setTheme] = useState(localStorage.getItem("theme") || "system");
	const [fontSize, setFontSize] = useState(localStorage.getItem("fontSize") || "medium");
	
	//Modal State.
	const [showChangePassword, setShowChangePassword] = useState(false);
	const [showDeleteAccount, setShowDeleteAccount] = useState(false);
	
	const [newPassword, setNewPassword] = useState("");
	const [passwordBusy, setPasswordBusy] = useState(false);
	const [deleteBusy, setDeleteBusy] = useState(false);
	
	//Apply the Selected Theme.
	useEffect(() => {
		const root = document.documentElement;
		const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
		
		function applyTheme(value) {
			root.dataset.theme =
			 value === "system"
			   ? mediaQuery.matches
			     ? "dark"
				 : "light"
			   : value;
		};
		
		applyTheme(theme);
		localStorage.setItem("theme", theme);
		
		//Live update when using system theme.
		if (theme !== "system")
		{
			return;
		}
		
		function handleSystemThemeChange(event) {
			root.dataset.theme = event.matches ? "dark" : "light";
		}
		
		mediaQuery.addEventListener("change", handleSystemThemeChange);
		
		return () => {
			mediaQuery.removeEventListener("change", handleSystemThemeChange);
		};
	}, [theme]);
	
	//Apply Font Size.
	useEffect(() => {
		document.documentElement.dataset.fontSize = fontSize;
		localStorage.setItem("fontSize", fontSize);
	}, [fontSize]);
	
	//Change Password Handler.
	async function handleChangePassword() {
		const trimmedPassword = newPassword.trim();
		
		if ((!trimmedPassword) || (passwordBusy))
		{
			return;
		}
		
		setPasswordBusy(true);
		try {
			const response = await fetch("http://localhost:8080/api/auth/change-password", {
				method: "PUT",
				headers: { 
				  "Content-Type": "application/json",
				  Authorization: `Bearer ${accessToken}`,
				},
				body: JSON.stringify({ newPassword: trimmedPassword })
			});
			
			if (!response.ok)
			{
				throw new Error();
			}
			
			toast.success("Password updated successfully!");
			setShowChangePassword(false);
			setNewPassword("");
		}
		catch
		{
			toast.error("Unable to update password!");
		}
		finally
		{
			setPasswordBusy(false);
		}
	};
	
	//Delete Account Handler.
	async function handleDeleteAccount() {
		if (deleteBusy)
		{
			return;
		}
		setDeleteBusy(true);
		try {
			const response = await fetch("http://localhost:8080/api/auth/delete-account", {
				method: "DELETE",
				headers: { Authorization: `Bearer ${accessToken}` }
			});
			
			if (!response.ok)
			{
				throw new Error();
			}
			
			toast.success("Your account has been deleted!");
			window.location.replace("/login");
		}
		catch
		{
			toast.error("Unable to delete your account!");
			setDeleteBusy(false);
		}
	};
	
	return (
	  <main className="settings-page">
	    <header className="settings-header">
		  <span className="settings-eyebrow">Personalize Your Planner</span>
	      <h1 className="settings-title">Settings</h1>
		  <p className="settings-subtitle">
		    Make your gift planner feel right for you.
		  </p>
		</header>
		
		{/* Preferences Section. */}
		<section className="settings-section" aria-labelledby="preferences-title">
		  <h2 className="settings-section-title" id="preferences-title">Preferences</h2>
		  
		  {/* Theme. */}
		  <div className="settings-card">
		    <div className="settings-card-header">
			  <h3 className="settings-card-title">Appearance</h3>
			  <p className="settings-card-subtitle">Choose how your planner looks.</p>
			</div>
			<fieldset className="settings-fieldset">
			  <legend className="settings-legend">Theme</legend>
			  <div className="settings-options">
			  {["light", "dark", "system"].map((value) => (
			    <label key={value} className="settings-option">
			    <input
				  type="radio"
				  name="theme"
				  value={value}
				  checked={theme === value}
				  onChange={() => setTheme(value)}
				/>
				<span>
				  {value.charAt(0).toUpperCase() + value.slice(1)}
				</span>
			  </label>
			  ))}
			</div>
		  </fieldset>
		  
		    {/* Font Size. */}
			<fieldset className="settings-fieldset">
			  <legend className="settings-legend">Text Size</legend>
			  <div className="settings-options">
			    {["small", "medium", "large"].map((value) => (
				<label key={value} className="settings-option">
			    <input
				  type="radio"
				  name="fontSize"
				  value={value}
				  checked={fontSize === value}
				  onChange={() => setFontSize(value)}
				/>
				<span>
				  {value.charAt(0).toUpperCase() + value.slice(1)}
				</span>
			  </label>
			))}
			</div>
		  </fieldset>
		 </div>
		</section>
		
		{/* Account Section. */}
		<section className="settings-section" aria-labelledby="account-title">
		  <h2 className="settings-section-title" id="account-title">Account</h2>
		  <div className="settings-card">
		    <div className="settings-card-header">
			  <h3 className="settings-card-title">Account Security</h3>
			  <p className="settings-card-subtitle">Manage your password and account</p>
			</div>
			<div className="settings-actions">
			  <button
			    className="settings-action-btn"
				type="button"
				onClick={() => setShowChangePassword(true)}
			  >
			    Change Password
			  </button>
			  <button
			    className="settings-action-btn danger"
				type="button"
				onClick={() => setShowDeleteAccount(true)}
			  >
			    Delete Account
			  </button>
			</div>
		  </div>
		</section>
		
		{/* Change Password Modal. */}
		<ConfirmModal
		  open={showChangePassword}
		  title="Change Password"
		  message={
			  <div className="settings-password-content">
			    <p>Enter a new password for your account.</p>
				<label
				  className="visually-hidden"
				  htmlFor="settings-new-password"
				>
				  New password
				</label>
				<input
				  id="settings-new-password"
				  className="settings-password-input"
				  type="password"
				  autoComplete="new-password"
				  value={newPassword}
				  onChange={(event) => setNewPassword(event.target.value)}
				  placeholder="New password"
				/>
			  </div>
		  }
		  confirmLabel="Update Password"
		  onConfirm={handleChangePassword}
		  onClose={() => {
			  if (!passwordBusy)
			  {
				  setShowChangePassword(false);
				  setNewPassword("");
			  }
		  }}
		  busy={passwordBusy}
		  confirmDisabled={!newPassword.trim()}
		/>
		
		{/* Delete Account Modal. */}
		<ConfirmModal
		  open={showDeleteAccount}
		  title="Delete Account"
		  message="This will permanently delete your account and associated planner data. This action cannot be undone."
		  confirmLabel="Delete Account"
		  onConfirm={handleDeleteAccount}
		  onClose={() => {
			  if (!deleteBusy)
			  {
				  setShowDeleteAccount(false);
			  }
		  }}
		  busy={deleteBusy}
		/>
	  </main>
	);
};