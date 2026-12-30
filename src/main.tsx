import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import Admin from "./components/Admin";
import { getPath } from "./lib/paths";
import "./index.css";

createRoot(document.getElementById("root")!).render(
	<StrictMode>{getPath() === "/admin" ? <Admin /> : <App />}</StrictMode>,
);
