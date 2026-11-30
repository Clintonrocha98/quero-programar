import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/jetbrains-mono";
import App from "@/app/App.tsx";
import "./index.css";

const raiz = document.getElementById("root");
if (!raiz) throw new Error("index.html não tem o elemento #root");

ReactDOM.createRoot(raiz).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
