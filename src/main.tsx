import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Application } from "./application";
import "./application/styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Application />
  </StrictMode>,
);
