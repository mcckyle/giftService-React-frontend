//****************************************************************************************
// Filename: AddGift.jsx
// Date: 16 December 2026
// Author: Kyle McColgan
// Description: This file contains the gift adding component for the GiftPlanner project.
//****************************************************************************************

import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { createGift } from "../../services/GiftService";
import "./AddGift.css";

export default function AddGift({ personId, onAdded }) {
	const { accessToken } = useContext(AuthContext);
	const [title, setTitle] = useState("");
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	
	async function submit(event)
	{
		event.preventDefault();
		const trimmed = title.trim();
		if ((!trimmed) || (saving))
		{
			return;
		}
		setSaving(true);
		setError("");
		
		try
		{
			const newGift = await createGift(personId, { title: trimmed }, accessToken);
			onAdded(newGift);
			setTitle("");
		}
		catch
		{
			setError("Could not add this gift idea. Please try again.");
		}
		finally
		{
			setSaving(false);
		}
	}
	
	return (
	  <div className="add-gift-wrapper">
		  <form
		    className="add-gift"
			onSubmit={submit}
			aria-label="Add gift idea"
		  >
		    <label className="visually-hidden" htmlFor="add-gift-title">
			  Gift idea
			</label>
			<input
			  id="add-gift-title"
			  className="add-gift-input"
			  type="text"
			  placeholder="Add a gift idea..."
			  value={title}
			  onChange={(event) => {
				  setTitle(event.target.value);
				  setError("");
			  }}
			  autoComplete="off"
			  maxLength={200}
			  required
			/>
			
			<button
			  className="add-gift-button"
			  type="submit"
			  disabled={(!title.trim()) || (saving)}
			>
			  {saving ? "Adding..." : "Add Gift"}
			</button>
		  </form>
		  {error && (
		    <p className="add-gift-error" role="alert">
			  {error}
			</p>
		  )}
	</div>
	);
}