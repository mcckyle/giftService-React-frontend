//****************************************************************************************
// Filename: PrivateRoute.jsx
// Date: 5 December 2026
// Author: Kyle McColgan
// Description: This file contains the PrivateRoute component for the GiftPlanner project.
//****************************************************************************************

import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

// PrivateRoute Component
const PrivateRoute = ({ element }) => {
	const authorized = useAuth();
	
	if (authorized === null)
	{
		return (
		  <div className="loading-screen" role="status" aria-live="polite">
		    <div className="loading-spinner" aria-hidden="true" />
			<p>Preparing your gift planner...</p>
		  </div>
		);
	}
	
    return authorized ? element : <Navigate to="/login" replace />;
};

export default PrivateRoute;