import "@fontsource-variable/geist";
import "@fontsource-variable/newsreader/standard.css";
import { App } from "@/app/app";
import { appInit } from "@/app/init/app-init";
import { listenForStaleChunks } from "@/shared/utils/stale-chunks";
import { ErrorBoundary } from "@suspensive/react";
import React from "react";
import { createRoot } from "react-dom/client";

import { IndexError } from "@/components/error/index-error";

// Keep the trial faces out of production bundles.
if (import.meta.env.DEV) import("./theme/preview/gt-canon.css");

appInit();
// A tab open across a deploy reloads onto the new build (stale-chunks).
listenForStaleChunks();

const container = document.getElementById("root")!;
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <ErrorBoundary fallback={IndexError}>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
