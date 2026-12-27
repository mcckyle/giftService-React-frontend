//****************************************************************************************
// Filename: Dashboard.jsx
// Date: 26 December 2026
// Author: Kyle McColgan
// Description: This file contains the Dashboard component for the GiftPlanner project.
//****************************************************************************************

import { useEffect, useState, useContext } from "react";
import Layout from "../../components/Layout/Layout.jsx";
import PersonCard from "../../components/PersonCard/PersonCard.jsx";
import AddPerson from "../../components/AddPerson/AddPerson.jsx";
import { getPeople, deletePerson } from "../../services/PeopleService";
import { AuthContext } from "../../context/AuthContext";

import "./Dashboard.css";

export default function Dashboard() {
	const { accessToken } = useContext(AuthContext);
	const [people, setPeople] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [reloadKey, setReloadKey] = useState(0);
	
	//Load recipients.
	useEffect(() =>
	{
		let active = true;
		
		async function loadPeople() {
			setLoading(true);
			setError("");
			try
			{
				const data = await getPeople(accessToken);
				if (active) {
					setPeople(data || []);
				}
			}
			catch
			{
				if (active) {
					setError("Your people could not be loaded! Please try again.");
				}
			}
			finally
			{
				if (active) {
					setLoading(false);
				}
			}
		}
		loadPeople();
		return () => {
			active = false;
		};
	}, [accessToken, reloadKey]);
	
	//Add recipient to the existing collection.
	function handleAdded(person) {
		setPeople((current) => [...current, person]);
		setError("");
	}
	
	//Delete recipient.
	async function handleDeletePerson(id) {
		try
		{
			await deletePerson(id, accessToken);
			setPeople((current) => current.filter((person) => person.id !== id));
		}
		catch
		{
			setError("That person could not be deleted! Please try again.");
		}
	}
	
	const isEmpty = (!loading) && (!error) && (people.length === 0);
	
	return (
	  <Layout>
	    <section className="dashboard" aria-labelledby="dashboard-title">
	    <header className="dashboard-header">
		  <div className="dashboard-heading">
		    <h1 className="dashboard-title" id="dashboard-title">Your people</h1>
			<p className="dashboard-description">
			  Keep the people you care about and their gift ideas
			  together in one place.
			</p>
		  </div>
		  
		  <AddPerson onAdded={handleAdded} />
		</header>
		
		{loading && (
		  <div className="dashboard-loading" role="status" aria-live="polite">
		    <span className="dashboard-spinner" aria-hidden="true" />
			<p>Gathering your people...</p>
		  </div>
        )}
		{error && (
		  <section className="dashboard-message" role="alert">
		    <p>{error}</p>
			<button
			  type="button"
			  className="dashboard-retry"
			  onClick={() => setReloadKey((key) => key + 1)}
			>
			  Try again
			</button>
		  </section>
        )}
		{isEmpty && (
		  <section className="dashboard-empty">
		    <div className="empty-mark" aria-hidden="true">
			  <span>+</span>
			</div>
		    <h2>Start with someone special.</h2>
			<p>
			  Add a person above to begin collecting gift ideas
			  and remembering the little things.
			</p>
		  </section>
        )}
	   {!loading && !error && people.length > 0 && (
		  <section className="people-section" aria-label="Your gift recipients">
		    <div className="people-heading">
			  <h2>Gift recipients</h2>
			  <span className="people-count">
			    {people.length}
				{" "}
				{people.length === 1 ? "person" : "people"}
			  </span>
			</div>
			<div className="people-list">
			  {people.map((person) => (
			    <PersonCard
				  key={person.id}
				  person={person}
				  onDelete={handleDeletePerson}
				/>
			  ))}
		  </div>
		</section>
	   )}
	   </section>
	  </Layout>
	);
}