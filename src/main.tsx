import React from "react";
import ReactDOM from "react-dom/client";
import { FluentProvider, webDarkTheme } from "@fluentui/react-components";
import App from "./App";
import "./styles.css";

const theme = {
  ...webDarkTheme,
  colorBrandBackground: "#8b5cf6",
  colorBrandBackgroundHover: "#9b71f8",
  colorBrandForeground1: "#b69aff",
  colorBrandForeground2: "#d0bfff",
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <FluentProvider theme={theme} className="app-shell">
      <App />
    </FluentProvider>
  </React.StrictMode>,
);
