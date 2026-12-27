//****************************************************************************************
// Filename: GiftCard.jsx
// Date: 26 December 2026
// Author: Kyle McColgan
// Description: This file contains the GiftCard component for the GiftPlanner project.
//****************************************************************************************

import { useState } from "react";
import EditGift from "../EditGift/EditGift";
import "./GiftCard.css";

export default function GiftCard({ gift, onUpdated, onDeleted }) {
	const [isEditorOpen, setIsEditorOpen] = useState(false);
	const price = Number(gift.price);
	const hasPrice =
	   gift.price !== null &&
	   gift.price !== undefined &&
	   gift.price !== "" &&
	   Number.isFinite(price);
	   
	return (
	  <>
	    <article className={`gift-card ${gift.purchased ? " is-purchased" : ""}`}>
		  <header className="gift-card-header">
		    <div className="gift-card-heading">
				<h3 className="gift-title">{gift.title}</h3>
				{gift.purchased && (
				  <span className="gift-status">Purchased</span>
				)}
			</div>
		  
		    <button
			  type="button"
		      className="gift-edit-btn"
			  onClick={() => setIsEditorOpen(true)}
			  aria-label={`Edit ${gift.title}`}
		    >
		      Edit
		    </button>
		  </header>
		  
		  {hasPrice && (
		    <p className="gift-price">
			  ${price.toFixed(2)}
			</p>
		  )}
		
		  {gift.url && (
		    <a
			  href={gift.url}
			  target="_blank"
			  rel="noopener noreferrer"
			  className="gift-link"
			  aria-label={`View ${gift.title} in a new tab`}
			>
			  View gift
			  <span aria-hidden="true"> ↗</span> 
			</a>
		    )}
	    </article>
		
		{isEditorOpen && (
		  <EditGift
		    gift={gift}
			onClose={() => setIsEditorOpen(false)}
			onUpdated={onUpdated}
			onDeleted={onDeleted}
		  />
		)}
	  </>
	);
}