//****************************************************************************************
// Filename: main.jsx
// Date: 26 December 2026
// Author: Kyle McColgan
// Description: This file contains the React entry point for the GiftPlanner project.
//****************************************************************************************

import React from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from './context/AuthContext';

import App from "./App.jsx";
import "./index.css";

//Read persisted preferences safely.
function readPreference(key, fallback)
{
	try
	{
		return localStorage.getItem(key) || fallback;
	}
	catch
	{
		return fallback;
	}
}

const rootElement = document.documentElement;

const savedTheme = readPreference("theme", "system");
const savedFontSize = readPreference("fontSize", "medium");

const validThemes = ["light", "dark", "system"];
const validFontSizes = ["small", "medium", "large"];

const theme = validThemes.includes(savedTheme) ? savedTheme : "system";
const fontSize = validFontSizes.includes(savedFontSize) ? savedFontSize : "medium";

//Resolve the initial appearance before React renders.
const colorScheme = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

function applyTheme()
{
	rootElement.dataset.theme = theme === "system" ? colorScheme?.matches ? "dark" : "light" : theme;
}

rootElement.dataset.fontSize = fontSize;

applyTheme();

//Follow operating-system appearance changes when using system mode.
if ((theme === "system") && (colorScheme))
{
	const handleAppearanceChange = () => applyTheme();
	
	if (colorScheme.addEventListener)
	{
		colorScheme.addEventListener("change", handleAppearanceChange);
	}
	else
	{
		colorScheme.addListener(handleAppearanceChange);
	}
}

//Initialize the application.
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
	</AuthProvider>
  </React.StrictMode>
);