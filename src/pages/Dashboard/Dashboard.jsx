//****************************************************************************************
// Filename: Dashboard.jsx
// Date: 5 December 2026
// Author: Kyle McColgan
// Description: This file contains the Dashboard component for the GiftPlanner project.
//****************************************************************************************

import { useEffect, useState, useContext, useCallback } from "react";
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
	
	const loadPeople = useCallback(async () => {
		setLoading(true);
		setError("");
		
		try
		{
			const data = await getPeople(accessToken);
			setPeople(data || []);
		}
		catch
		{
			setError("Your people could not be loaded. Please try again.");
		}
		finally
		{
			setLoading(false);
		}
	}, [accessToken]);
	
	useEffect(() =>
	{
		let active = true;
		
		async function fetchPeople() {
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
					setError("Your people could not be loaded. Please try again.");
				}
			}
			finally
			{
				if (active) {
					setLoading(false);
				}
			}
		}
		fetchPeople();
		return () => {
			active = false;
		};
	}, [accessToken]);
	
	function handleAdded(person) {
		setPeople((current) => [...current, person]);
	}
	
	async function handleDeletePerson(id) {
		try
		{
			await deletePerson(id, accessToken);
			setPeople((current) => current.filter((person) => person.id !== id));
		}
		catch
		{
			setError("That person could not be deleted. Please try again.");
		}
	}
	
	const isEmpty = (!loading) && (!error) && (people.length === 0);
	
	return (
	  <Layout>
	    <header className="dashboard-header">
		  <div className="dashboard-heading">
		    <span className="dashboard-eyebrow">Your Gift Planner</span>
		    <h1 className="dashboard-title">Your People</h1>
			<p className="dashboard-subtitle">
			  Keep the people who matter most close to every thoughtful gift.
			</p>
		  </div>
		  
		  <AddPerson onAdded={handleAdded} />
		</header>
		
		{error && (
		  <section className="dashboard-message dashboard-error" role="alert">
		    <p>{error}</p>
			<button type="button" onClick={loadPeople}>Try Again</button>
		  </section>
        )}
		{loading && (
		  <div className="dashboard-loading" role="status" aria-live="polite">
		    <span className="dashboard-spinner" aria-hidden="true" />
			<p>Gathering your people...</p>
		  </div>
        )}
		{isEmpty && (
		  <section className="dashboard-empty">
		    <span className="empty-icon" aria-hidden="true">✦</span>
		    <h2>A thoughtful list starts here.</h2>
			<p>Add someone to begin collecting gift ideas and moments worth remembering.</p>
		  </section>
        )}
	   {!loading && !error && people.length > 0 && (
		  <section className="people-section" aria-label="Your gift recipients">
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
	  </Layout>
	);
}