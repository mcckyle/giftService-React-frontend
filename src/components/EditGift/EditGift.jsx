//****************************************************************************************
// Filename: EditGift.jsx
// Date: 26 December 2026
// Author: Kyle McColgan
// Description: This file contains the gift editing component for the GiftPlanner project.
//****************************************************************************************

import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { updateGift, deleteGift } from "../../services/GiftService";
import "./EditGift.css";

export default function EditGift({ gift, onClose, onUpdated, onDeleted }) {
	const { accessToken } = useContext(AuthContext);
	const modalRef = useRef(null);
	const titleRef = useRef(null);
	const [deleting, setDeleting] = useState(false);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	
	const [title, setTitle] = useState(gift.title || "");
	const [notes, setNotes] = useState(gift.notes || "");
	const [price, setPrice] = useState(gift.price != null ? String(gift.price) : "");
	const [url, setUrl] = useState(gift.url || "");
	const [purchased, setPurchased] = useState(Boolean(gift.purchased));
	const busy = saving || deleting;
	
	useEffect(() => {
		titleRef.current?.focus();
		
		function handleKeyDown(event) {
			if ((event.key === "Escape") && (!busy))
			{
				onClose();
				return;
			}
			
			if ((event.key !== "Tab") || (!modalRef.current))
			{
				return;
			}
			
			const focusable = modalRef.current.querySelectorAll(
			  'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), a[href]'
			);
			
			if (!focusable.length)
			{
				event.preventDefault();
				return;
			}
			
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			
			if ((event.shiftKey) && (document.activeElement === first))
			{
				event.preventDefault();
				last.focus();
			}
			else if ((!event.shiftKey) && (document.activeElement === last))
			{
				event.preventDefault();
				first.focus();
			}
		}
		
		document.addEventListener("keydown", handleKeyDown);
		
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [busy, onClose]);
	
	async function save(event) {
		event.preventDefault();
		
		const trimmedTitle = title.trim();
		const trimmedUrl = url.trim();
		const numericPrice = price.trim() ? Number(price) : null;
		
		if ((!trimmedTitle) || (busy))
		{
			return;
		}
		
		if ((numericPrice !== null) && ((!Number.isFinite(numericPrice)) || (numericPrice < 0)))
		{
			setError("Enter a valid, non-negative price.");
			return;
		}
		
		setSaving(true);
		setError("");
		try
		{
			const payload = {
				title: trimmedTitle,
				notes: notes.trim(),
				price: numericPrice,
				url: trimmedUrl,
				purchased,
			};
			
			const updated = await updateGift(gift.id, payload, accessToken);
			onUpdated(updated);
			onClose();
		}
		catch
		{
			setError("Could not save your changes! Please try again.");
		}
		finally
		{
			setSaving(false);
		}
	}
	
	async function handleDelete() {
		if (busy)
		{
			return;
		}
		const confirmed = window.confirm(
		  `Delete "${gift.title}"? This cannot be undone.`
		);
		
		if (!confirmed)
		{
			return;
		}
		
		setDeleting(true);
		setError("");
		
		try
		{
			await deleteGift(gift.id, accessToken);
			onDeleted(gift.id);
			onClose();
		}
		catch (error)
		{
			setError("Could not delete this gift! Please try again.");
		}
		finally
		{
			setDeleting(false);
		}
	}
	
	return (
	  <div
	    className="edit-gift-overlay"
		onMouseDown={(event) => {
			if ((event.target === event.currentTarget) && (!busy))
			{
				onClose();
			}
		}}
	  >
	    <form
		  ref={modalRef}
		  className="edit-gift-modal"
		  onSubmit={save}
		  role="dialog"
		  aria-modal="true"
		  aria-labelledby="edit-gift-title"
		  aria-describedby="edit-gift-description"
		>
		  <header className="edit-gift-header">
		    <h2 className="edit-gift-title" id="edit-gift-title">Edit Gift</h2>
			<p className="edit-gift-subtitle" id="edit-gift-description">
			  Update the details of this gift idea.
			</p>
		  </header>
		  
		  <div className="edit-gift-field">
		    <label htmlFor="edit-gift-name">Title</label>
			<input
			  ref={titleRef}
			  id="edit-gift-name"
			  type="text"
			  value={title}
			  onChange={(event) => setTitle(event.target.value)}
			  autoComplete="off"
			  maxLength={200}
			  required
			/>
		  </div>
		  
		  <div className="edit-gift-field">
		    <label htmlFor="edit-gift-notes">Notes</label>
			<textarea
			  id="edit-gift-notes"
			  rows={3}
			  value={notes}
			  onChange={(event) => setNotes(event.target.value)}
			/>
		  </div>
		  
		  <div className="edit-gift-field">
		    <label htmlFor="edit-gift-price">Price</label>
			  <input
			    id="edit-gift-price"
			    type="number"
			    min="0"
			    step="0.01"
				inputMode="decimal"
			    value={price}
			    onChange={(event) => setPrice(event.target.value)}
			  />
		  </div>
		  
		  <div className="edit-gift-field">
		    <label htmlFor="edit-gift-url">Gift link</label>
			  <input
			    id="edit-gift-url"
				type="url"
			    value={url}
				onChange={(event) => setUrl(event.target.value)}
				placeholder="https://"
				autoComplete="url"
			  />
		  </div>
		  
		  <label className="edit-gift-toggle">
		    <input
			  type="checkbox"
			  checked={purchased}
			  onChange={(event) => setPurchased(event.target.checked)}
			/>
			  <span>Mark as purchased</span>
		  </label>
		  
		  {error && (
		    <p className="edit-gift-error" role="alert">
			  {error}
			</p>
          )}
		  
		  <footer className="edit-gift-actions">
		    <button
			  className="edit-gift-save"
			  type="submit"
			  disabled={(busy) || (!title.trim())}
			>
			  {saving ? "Saving..." : "Save Changes"}
			</button>
			
			<button
			  className="edit-gift-cancel"
			  type="button"
			  onClick={onClose}
			  disabled={busy}
			>
			  Cancel
			</button>
			
			<button
			  className="edit-gift-delete"
			  type="button"
			  onClick={handleDelete}
			  disabled={busy}
			>
			  {deleting ? "Deleting..." : "Delete Gift"}
			</button>
		  </footer>
		</form>
	  </div>
	);
}