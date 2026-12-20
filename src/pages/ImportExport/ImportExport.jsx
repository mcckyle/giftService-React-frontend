//****************************************************************************************
// Filename: ImportExport.jsx
// Date: 19 December 2026
// Author: Kyle McColgan
// Description: This file contains the ImportExport component for the GiftPlanner project.
//****************************************************************************************

import { useContext, useRef, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import "./ImportExport.css";

export default function ImportExport() {
	const { accessToken } = useContext(AuthContext);
	const fileInputRef = useRef(null);
	
	const [fileName, setFileName] = useState("");
	const [status, setStatus] = useState("");
	const [statusType, setStatusType] = useState("");
	const [busy, setBusy] = useState(false);
	
	function updateStatus(message, type = "") {
		setStatus(message);
		setStatusType(type);
	}
	
	async function handleExport() {
		if (busy)
		{
			return;
		}
		
		setBusy(true);
		updateStatus("Preparing your backup...");
		let downloadUrl;
		
		try
		{
			const response = await fetch("http://localhost:8080/api/export", {
				headers: { Authorization: `Bearer ${accessToken}` },
			});
			
			if (!response.ok)
			{
				throw new Error("Export request failed.");
			}
			
			const data = await response.json();
			
			const blob = new Blob([JSON.stringify(data, null, 2)], {
				type: "application/json",
			});
			
			downloadUrl = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = downloadUrl;
			link.download = "giftplanner-export.json";
			
			document.body.appendChild(link);
			link.click();
			link.remove();
			updateStatus("Your backup is ready!", "success");
		}
		catch
		{
			updateStatus("Export failed!", "error");
		}
		finally
		{
			if (downloadUrl)
			{
				window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
			}
			setBusy(false);
		}
	}
	
	async function handleImport(event) {
		const file = event.target.files?.[0];
		
		if ((!file) || (busy))
		{
			return;
		}
		
		setFileName(file.name);
		setBusy(true);
		updateStatus("Restoring your planner...");
		
		try
		{
			const contents = await file.text();
			const json = JSON.parse(contents);
			
			const response = await fetch("http://localhost:8080/api/import", {
				method: "POST",
				headers: {
					Authorization: `Bearer ${accessToken}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify(json),
			});
			
			if (!response.ok)
			{
				throw new Error("Import request failed!");
			}
			
			updateStatus("Your planner has been restored!", "success");
		}
		catch
		{
			updateStatus("Import failed! Check that the file is valid and try again.", "error");
		}
		finally
		{
			setBusy(false);
			if (fileInputRef.current)
			{
				fileInputRef.current.value = "";
			}
		}
	}
	
	return (
	  <main className="import-export">
	    <header className="ie-header">
		  <span className="ie-eyebrow">Your Planner Data</span>
		  <h1 className="ie-title">Import & Export </h1>
		  <p className="ie-subtitle">
		    Keep a backup of your gift planner or restore your information
			from a previous export.
		  </p>
		</header>
		
		<div className="ie-card">
		  <div className="ie-card-copy">
		  <span className="ie-card-eyebrow">Backup</span>
		  <h2>Export Data</h2>
		  <p>
		    Download a JSON backup of your people and gift ideas to keep
			your information safe.
		  </p>
		</div>
		  
		  <button
		    className="ie-button"
			type="button"
			onClick={handleExport}
			disabled={busy}
		  >
		    {busy ? "Please Wait..." : "Download Backup"}
		  </button>
		</div>
		
		<div className="ie-card">
		  <div className="ie-card-copy">
		  <span className="ie-card-eyebrow">Restore</span>
		  <h2>Your Import Data</h2>
		  <p>
		    Restore your planner using a JSON backup created by Gift Planner.
		  </p>
		</div>
		  
		<label
		  className={`ie-file-picker${busy ? " disabled" : ""}`}
		  htmlFor="ie-file"
		>
		<span>{fileName || "Choose a JSON file"}</span>
			<input
			  ref={fileInputRef}
			  id="ie-file"
			  type="file"
			  accept=".json,application/json"
			  onChange={handleImport}
			  disabled={busy}
			/>
		  </label>
		</div>
		
		{status && (
		  <p
		    className={`ie-status${statusType ? ` ${statusType}` : ""}`}
			role="status"
			aria-live="polite"
		  >
		    {status}
		  </p>
		)}
	  </main>
	);
};