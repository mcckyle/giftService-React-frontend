//****************************************************************************************
// Filename: main.jsx
// Date: 5 December 2026
// Author: Kyle McColgan
// Description: This file contains the React entry point for the GiftPlanner project.
//****************************************************************************************

import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from './context/AuthContext';

import "./styles/theme.css";
import "./styles/global.css";
import "./index.css";

import App from "./App.jsx";

//Apply persisted appearance BEFORE React renders.
const htmlRoot = document.documentElement;

const savedTheme = localStorage.getItem("theme") || "system";
const savedFontSize = localStorage.getItem("fontSize") || "medium";
const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");

htmlRoot.dataset.theme = savedTheme === "system" ? colorScheme.matches ? "dark" : "light" : savedTheme;
htmlRoot.dataset.fontSize = savedFontSize;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
	</AuthProvider>
  </React.StrictMode>
);