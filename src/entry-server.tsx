import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes } from "./App";
import { Product } from "./types";

export function render(url: string, initialProducts: Product[]): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes initialProducts={initialProducts} />
    </StaticRouter>
  );
}
