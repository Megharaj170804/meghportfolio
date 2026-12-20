import { createRoot } from "react-dom/client";
import Clarity from "@microsoft/clarity";
import App from "./App";
import "./index.css";
import { AnimatePresence } from "framer-motion";

const clarityProjectId = (
  import.meta.env.VITE_CLARITY_PROJECT_ID as string | undefined
)?.trim();

if (import.meta.env.PROD && clarityProjectId) {
  Clarity.init(clarityProjectId);
}

createRoot(document.getElementById("root")!).render(
  <AnimatePresence>
    <App />
  </AnimatePresence>,
);
