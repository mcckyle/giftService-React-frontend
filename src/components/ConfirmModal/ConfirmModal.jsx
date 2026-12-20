//****************************************************************************************
// Filename: ConfirmModal.jsx
// Date: 19 December 2026
// Author: Kyle McColgan
// Description: This file contains the confirm modal component for the GiftPlanner project.
//****************************************************************************************

import { useEffect, useRef } from "react";
import "./ConfirmModal.css";

const ConfirmModal = ({ open, title, message, confirmLabel, onConfirm, onClose, busy = false, confirmDisabled = false, }) => {
	const modalRef = useRef(null);
	const cancelRef = useRef(null);
	
	useEffect(() => {
		if (!open)
		{
			return;
		}
		
		cancelRef.current?.focus();
		function handleKeyDown(event) {
			if ((event.key === "Escape") && (!busy))
			{
				onClose();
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
	}, [open, busy, onClose]);
	
	if (!open)
	{
		return null;
	}
	
	return (
	  <div
	    className="confirm-backdrop"
		onMouseDown={(event) => {
			if ((event.target === event.currentTarget) && (!busy))
			{
				onClose();
			}
		}}
	  >
	    <div
		  ref={modalRef}
		  className="confirm-modal"
		  role="dialog"
		  aria-modal="true"
		  aria-labelledby="confirm-title"
		  aria-describedby="confirm-message"
		>
		  <span className="confirm-eyebrow">Please Confirm</span>
		  <h2 className="confirm-title" id="confirm-title">{title}</h2>
		  <div className="confirm-message" id="confirm-message">{message}</div>
		  
		  <footer className="confirm-actions">
		    <button
			  ref={cancelRef}
			  className="confirm-btn cancel"
			  type="button"
			  onClick={onClose}
			  disabled={busy}
			>
			  Cancel
			</button>
			
			<button
			  className="confirm-btn confirm"
			  type="button"
			  onClick={onConfirm}
			  disabled={(busy) || (confirmDisabled)}
			>
			  {busy ? "Please wait..." : confirmLabel}
			</button>
		  </footer>
		</div>
	  </div>
	);
};

export default ConfirmModal;