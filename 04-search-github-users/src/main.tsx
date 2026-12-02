// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ApolloProvider } from "@apollo/client/react";

import { Toaster } from "./components/ui/sonner";
import App from "./App";
import client from "./apolloClient";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <ApolloProvider client={client}>
    <App />
    <Toaster position="top-right" richColors />
  </ApolloProvider>
);
