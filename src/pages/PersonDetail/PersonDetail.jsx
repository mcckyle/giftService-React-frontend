//****************************************************************************************
// Filename: PersonDetail.jsx
// Date: 19 December 2026
// Author: Kyle McColgan
// Description: This file contains the PersonDetail component for the GiftPlanner project.
//****************************************************************************************

import { useEffect, useState, useContext, useCallback } from "react";
import { useParams } from "react-router-dom";
import Layout from "../../components/Layout/Layout.jsx";
import GiftCard from "../../components/GiftCard/GiftCard.jsx";
import AddGift from "../../components/AddGift/AddGift.jsx";
import { getGifts } from "../../services/GiftService";
import { AuthContext } from "../../context/AuthContext";
import "./PersonDetail.css";

export default function PersonDetail() {
	const { id } = useParams();
	const { accessToken } = useContext(AuthContext);
	const [gifts, setGifts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	
	const loadGifts = useCallback(async () => {
		setLoading(true);
		setError("");
		
		try
		{
			const data = await getGifts(id, accessToken);
			setGifts(data || []);
		}
		catch
		{
			setError("Your gift ideas could not be loaded! Please try again.");
		}
		finally
		{
			setLoading(false);
		}
	}, [id, accessToken]);

	useEffect(() => {
		let active = true;
		async function fetchGifts() {
			setLoading(true);
			setError("");
			
			try
			{
				const data = await getGifts(id, accessToken);
				
				if (active)
				{
					setGifts(data || []);
				}
			}
			catch
			{
				if (active)
				{
					setError("Your gift ideas could not be loaded! Please try again.");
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
		fetchGifts();
		return () => {
			active = false;
		};
	}, [id, accessToken]);
	
	function handleAdded(gift) {
		setGifts((current) => [...current, gift]);
	}
	
	function handleGiftUpdated(updatedGift) {
		setGifts((current) =>
		  current.map((gift) => (gift.id === updatedGift.id ? updatedGift : gift))
		);
	}
	
	function handleGiftDeleted(deletedId) {
		setGifts((current) =>
		  current.filter((gift) => gift.id !== deletedId)
		);
	}
	
	return (
	  <Layout>
	    <header className="person-detail-header">
		  <div className="person-detail-heading">
		    <span className="person-detail-eyebrow">Thoughtful Gifting</span>
		    <h1 className="person-detail-title">Gift Ideas</h1>
			<p className="person-detail-subtitle">
			  Save little thoughts as they come to mind. Even the simplest
			  idea can grow into something meaningful.
			</p>
		  </div>
		  
		  <AddGift personId={id} onAdded={handleAdded} />
		</header>
		
		{error && (
		  <section className="person-detail-message" role="alert">
		    <p>{error}</p>
			<button type="button" onClick={loadGifts}>
			  Try Again
			</button>
		  </section>
		)}
		{loading && (
		  <div className="person-detail-loading" role="status" aria-live="polite">
		    <span className="person-detail-spinner" aria-hidden="true" />
			<p>Gathering your gift ideas...</p>
		  </div>
		)}
		{!loading && !error && gifts.length === 0 && (
		  <section className="person-detail-empty">
		    <span className="person-detail-empty-icon" aria-hidden="true">
			  ✦
			</span>
		    <h2>A little inspiration goes a long way.</h2>
			<p>
			  Start with a single thought or reminder. You can always
			  add more as inspiration strikes.
			</p>
		  </section>
		)}
		{!loading && !error && gifts.length > 0 && (
		  <section className="gifts-section" aria-label="Saved gift ideas">
		    <div className="gifts-grid">
			  {gifts.map((gift) => (
			    <GiftCard
				  key={gift.id}
				  gift={gift}
				  onUpdated={handleGiftUpdated}
				  onDeleted={handleGiftDeleted}
				/>
			  ))}
			</div>
		  </section>
		)}
	  </Layout>
	);
}