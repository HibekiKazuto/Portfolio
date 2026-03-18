// ============================================================
// FILE: main.jsx
// KAAM: React application ka entry point hai — DOM pe mount karta hai
// IMPORTS:
//   - React, ReactDOM → core React library hai
//   - App → root App component import kiya
//   - index.css → global styles load hoti hain yahan se
// ============================================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";   // global CSS yahan se load hoti hai
import App from "./App.jsx";

// 'root' div mein poora React app mount karo
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
