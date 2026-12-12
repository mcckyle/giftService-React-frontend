//****************************************************************************************
// Filename: AddPerson.jsx
// Date: 11 December 2026
// Author: Kyle McColgan
// Description: This file contains the AddPerson component for the GiftPlanner project.
//****************************************************************************************

import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { createPerson } from "../../services/PeopleService";
import "./AddPerson.css";

export default function AddPerson({ onAdded }) {
	const { accessToken } = useContext(AuthContext);
	const [name, setName] = useState("");
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	
	async function submit(event)
	{
		event.preventDefault();
		const trimmed = name.trim();
		if ((!trimmed) || (saving))
		{
			return;
		}
		setSaving(true);
		setError("");
		try
		{
			const newPerson = await createPerson({ name: trimmed }, accessToken);
			onAdded(newPerson);
			setName("");
		}
		catch
		{
			setError("Could not add this person. Please try again.");
		}
		finally
		{
			setSaving(false);
		}
	}
	
	return (
	<div className="add-person-wrapper">
	  <form
	    className="add-person"
	    onSubmit={submit}
	    aria-label="Add a gift recipient"
	  >
	    <label className="visually-hidden" htmlFor="add-person-name">
		  Person's name
		</label>
	    <input
		  id="add-person-name"
		  className="add-person-input"
		  type="text"
		  placeholder="Add someone..."
		  value={name}
		  onChange={(event) => {
			  setName(event.target.value);
			  setError("");
		  }}
		  autoComplete="off"
		  maxLength={100}
		  required
		/>
		
		<button
		  className="add-person-button"
		  type="submit"
		  disabled={((!name.trim()) || (saving))}
		>
		  {saving ? "Adding..." : "Add Person"}
		</button>
	  </form>
	  {error && (
	    <p className="add-person-error" role="alert">
		  {error}
		</p>
      )}
	</div>
	);
}