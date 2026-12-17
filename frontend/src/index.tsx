import "@fontsource-variable/geist";
import { App } from "@/app/app";
import { appInit } from "@/app/init/app-init";
import { listenForStaleChunks } from "@/shared/utils/stale-chunks";
import { ErrorBoundary } from "@suspensive/react";
import React from "react";
import { createRoot } from "react-dom/client";

import { IndexError } from "@/components/error/index-error";

appInit();
// A tab open across a deploy reloads onto the new build (stale-chunks).
listenForStaleChunks();

// Agentation's annotation toolbar, on the dev server only; the dynamic import
// keeps it out of the production bundle.
const Agentation = import.meta.env.DEV
  ? React.lazy(() =>
      import("agentation").then((m) => ({ default: m.Agentation })),
    )
  : null;

const container = document.getElementById("root")!;
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <ErrorBoundary fallback={IndexError}>
      <App />
    </ErrorBoundary>
    {Agentation && (
      <React.Suspense fallback={null}>
        <Agentation />
      </React.Suspense>
    )}
  </React.StrictMode>,
);
