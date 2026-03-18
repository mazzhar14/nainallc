import "./styles/theme.css";
import "./App.css";   // 👈 THIS IS CRITICAL
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import "./styles/theme.css"; // 👈 IMPORTANT

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);