import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";

import "./App.css";

import Footer from "./Footer-main";
import Header from "./Header-main";

import LayoutWrapper from "./components/LayoutWrapper";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
