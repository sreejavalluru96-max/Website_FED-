import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import ClinicProvider from "./context/ClinicContext";

import "./index.css";
import "./App.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <BrowserRouter>
    <ClinicProvider>
      <App />
    </ClinicProvider>
  </BrowserRouter>
);