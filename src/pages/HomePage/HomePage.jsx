//****************************************************************************************
// Filename: HomePage.jsx
// Date: 5 December 2026
// Author: Kyle McColgan
// Description: This file contains the HomePage component for the GiftPlanner project.
//****************************************************************************************

import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
	return (
	  <main className="home">
	    {/* Hero Section. */}
	    <section className="home-hero" aria-labelledby="home-title">
		  <span className="home-eyebrow">Thoughtful Gifting</span>
		  
		    <h1 className="home-title" id="home-title">
			  Make every gift meaningful.
			</h1>
			
			<p className="home-subtitle">
		      A thoughtful space to organize gift ideas and make
			  giving feel a little more effortless.
		    </p>
			
			<div className="home-actions">
		      <Link to="/dashboard" className="home-cta">
			    Open Your Gift Planner
			  </Link>
		    </div>
		</section>
		
		{/* Feature Cards Grid. */}
		<section className="home-grid" aria-label="Gift planner features">
		  <article className="home-card">
		    <span className="home-card-number" aria-hidden="true">01</span>
		    <h2 className="home-card-title">Stay Organized</h2>
			<p className="home-card-text">
			  Keep the people you care about and gift ideas together in one thoughtful place.
			</p>
		  </article>
		  
		  <article className="home-card">
		    <span className="home-card-number" aria-hidden="true">02</span>
		    <h2 className="home-card-title">Capture Inspiration</h2>
			<p className="home-card-text">
			  Save gift ideas as they come to mind, so the perfect thought
			  never gets lost.
			</p>
		  </article>
		  
		  <article className="home-card">
		    <span className="home-card-number" aria-hidden="true">03</span>
		    <h2 className="home-card-title">Give with Purpose</h2>
			<p className="home-card-text">
			  Remember meaningful details and past gifts to make every
			  gesture feel personal.
			</p>
		  </article>
		</section>
	  </main>
	);
};

export default HomePage;