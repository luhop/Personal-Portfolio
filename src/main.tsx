
  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  // Schriften selbst hosten statt Google Fonts: kein Request an Google-Server
  // (DSGVO) und kein render-blockierendes externes Stylesheet.
  import "@fontsource-variable/inter";
  import "@fontsource-variable/space-grotesk";
  import "@fontsource-variable/jetbrains-mono";
  import "./index.css";

  createRoot(document.getElementById("root")!).render(<App />);
  