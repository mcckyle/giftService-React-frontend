//****************************************************************************************
// Filename: PageContainer.jsx
// Date: 5 December 2026
// Author: Kyle McColgan
// Description: This file contains the PageContainer component for the GiftPlanner project.
//****************************************************************************************

//Reusable Wrapper for Consistent Page Spacing.
export default function PageContainer({ children }) {
  return <div className="page-wrapper">{children}</div>;
}