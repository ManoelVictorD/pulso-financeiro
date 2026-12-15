import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/sora/400.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import "./index.css";
import App from "./App";

// Frame-buster (baseline A7/A39): o GitHub Pages não permite header CSP,
// então a proteção anti-framing é feita aqui, em JS embutido (nunca
// inline no HTML — inline viola script-src 'self'). A diretiva
// frame-ancestors NÃO vai para a <meta> (só vale por header).
try {
  if (window.top && window.top !== window.self) {
    window.top.location.href = window.self.location.href;
  }
} catch {
  // iframe sandboxed sem allow-top-navigation: não quebrar o render.
}

const root = document.getElementById("root");
if (!root) throw new Error("elemento #root ausente");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
