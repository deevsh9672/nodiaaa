import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/theme.css";
import { Product } from "./types";

const rootEl = document.getElementById("root")!;

async function bootstrap() {
  if (rootEl.innerHTML.trim().length > 0) {
    try {
      const res = await fetch("/assets/products.json");
      const products = (await res.json()) as Product[];
      ReactDOM.hydrateRoot(
        rootEl,
        <React.StrictMode>
          <App initialProducts={products} />
        </React.StrictMode>
      );
      return;
    } catch {
      // Fallback to client render if preloaded catalog fetch fails
    }
  }

  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

bootstrap();
