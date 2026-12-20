//****************************************************************************************
// Filename: EditPerson.jsx
// Date: 19 December 2026
// Author: Kyle McColgan
// Description: This file contains the person editing component for the GiftPlanner project.
//****************************************************************************************

import { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { getPerson, updatePerson } from "../../services/PeopleService";
import "./EditPerson.css";

export default function EditPerson() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { accessToken } = useContext(AuthContext);
	
	const [name, setName] = useState("");
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	
	useEffect(() => {
		let active = true;
		async function loadPerson() {
			setLoading(true);
			setError("");
			
			try
			{
				const person = await getPerson(id, accessToken);
				
				if (!active)
				{
					return;
				}
				
				if (!person)
				{
					navigate("/dashboard", { replace: true });
					return;
				}
				
				setName(person.name || "");
			}
			catch
			{
				if (active)
				{
					setError("Could not load this person. Please try again.");
				}
			}
			finally
			{
				if (active)
				{
					setLoading(false);
				}
			}
		}
		loadPerson();
		return () => {
			active = false;
		};
	}, [id, accessToken, navigate]);
	
	async function handleSave(event) {
		event.preventDefault();
		const trimmedName = name.trim();
		if ((!trimmedName) || (saving))
		{
			return;
		}
		
		setSaving(true);
		setError("");
		
		try
		{
			await updatePerson(id, { name: trimmedName }, accessToken);
			navigate("/dashboard");
		}
		catch
		{
			setError("Could not save your changes. Please try again.");
		}
		finally
		{
			setSaving(false);
		}		
	}
	
	if (loading)
	{
		return (
		  <div className="edit-person-loading" role="status" aria-live="polite">
		    <span className="edit-person-spinner" aria-hidden="true" />
			<p>Loading recipient details...</p>
		  </div>
		);
	}
	
	return (
	  <form className="edit-person" onSubmit={handleSave}>
	    <header className="edit-person-header">
		  <span className="edit-person-eyebrow">Recipient Details</span>
		  <h1>Edit Person</h1>
		  <p>Update the name associated with this gift list.</p>
		</header>
		
		<div className="edit-person-field">
		  <label htmlFor="edit-person-name">Name</label>
		    <input
			  id="edit-person-name"
			  type="text"
			  value={name}
			  onChange={(event) => setName(event.target.value)}
			  placeholder="Person's name"
			  autoFocus
			  maxLength={100}
			  required
			/>
		</div>
		
		{error && (
		  <p className="edit-person-error" role="alert">
		    {error}
		  </p>
		)}
		
		<footer className="edit-person-actions">
		  <button
		    className="edit-person-save"
			type="submit"
			disabled={(!name.trim()) || (saving)}
		  >
		    {saving ? "Saving..." : "Save Changes"}
		  </button>
		  <button
		    className="edit-person-cancel"
			type="button"
			onClick={() => navigate("/dashboard")}
			disabled={saving}
		  >
		    Cancel
		  </button>
		</footer>
	  </form>
	);
}