import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;
const normalise = (path: string) => path.replace(/\/*$/, "/");

// Only hydrate HTML that was pre-rendered for this address. A server may fall back
// to the home page's HTML for other paths, which must be rendered from scratch.
if (root.dataset.path && normalise(root.dataset.path) === normalise(window.location.pathname)) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
