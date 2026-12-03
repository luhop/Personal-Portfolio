
  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  // Fonts selbst hosten statt Google Fonts: kein Request an Google-Server
  // (DSGVO) und kein render-blockierendes externes Stylesheet.
  import "@fontsource-variable/inter";
  import "@fontsource-variable/space-grotesk";
  import "./index.css";

  createRoot(document.getElementById("root")!).render(<App />);
  