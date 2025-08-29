import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "antd/dist/reset.css";

document.body.style.margin = 0;
document.body.style.height = "100vh";
document.body.style.width = "100vw";
document.documentElement.style.margin = 0;
document.documentElement.style.height = "100%";
document.documentElement.style.width = "100%";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
