//****************************************************************************************
// Filename: HomePage.jsx
// Date: 26 December 2026
// Author: Kyle McColgan
// Description: This file contains the HomePage component for the GiftPlanner project.
//****************************************************************************************

import { Link } from "react-router-dom";
import "./HomePage.css";

export default function HomePage() {
	return (
	  <div className="home">
	    {/* Hero Section. */}
	    <section className="home-hero" aria-labelledby="home-title">	  
		    <h1 className="home-title" id="home-title">
			  Make every gift meaningful.
			</h1>
			
			<p className="home-description">
		      A thoughtful space to organize gift ideas and make
			  giving feel a little more effortless.
		    </p>
		  <Link to="/dashboard" className="home-cta">
			Open Your Gift Planner
			<span aria-hidden="true">→</span>
		  </Link>
		</section>
		
		{/* Feature Cards Grid. */}
		<section className="home-grid" aria-label="Gift Planner features">
		  <article className="home-card">
		    <h2 className="home-card-title">Stay organized</h2>
			<p className="home-card-text">
			  Keep the people you care about and their gift ideas together in one thoughtful place.
			</p>
		  </article>
		  
		  <article className="home-card">
		    <h2 className="home-card-title">Capture inspiration</h2>
			<p className="home-card-text">
			  Save ideas whenever they come to mind, so the perfect thought
			  never gets lost.
			</p>
		  </article>
		  
		  <article className="home-card">
		    <h2 className="home-card-title">Give with purpose</h2>
			<p className="home-card-text">
			  Remember meaningful details and past gifts to make every
			  gesture feel personal.
			</p>
		  </article>
		</section>
	  </div>
	);
};