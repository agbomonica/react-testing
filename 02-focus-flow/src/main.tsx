import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// import App from './App.tsx'
import AppWithContext from "./AppWithContext";
import { FlowContextProvider } from "./FlowContext";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FlowContextProvider>
      <AppWithContext />
    </FlowContextProvider>
  </StrictMode>
);
