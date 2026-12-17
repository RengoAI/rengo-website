import { brandFonts, brandPalette, brandTypeScale } from "@/brand-system";
import { ErrorBoundaryFallbackProps } from "@suspensive/react";
import React from "react";

const p = brandPalette;
const d3 = brandTypeScale.d3;
const body = brandTypeScale.bodyMd;

/**
 * The last-resort error screen, shown when the app itself fails to render.
 * It sits outside the router and the Chakra provider, so it is plain markup
 * styled from the brand palette's raw values, with nothing that needs
 * either.
 */
export const ErrorComponent: React.FC<ErrorBoundaryFallbackProps> = ({
  error,
}) => (
  <main
    style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      padding: "96px 32px",
      background: p.neutral.paper,
      color: p.neutral.noir,
      fontFamily: brandFonts.sans,
    }}
  >
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 24,
        maxWidth: 640,
      }}
    >
      <h1
        style={{
          margin: 0,
          fontFamily: brandFonts.display,
          fontWeight: 400,
          fontSize: d3.fontSize,
          lineHeight: `${d3.lineHeight}px`,
          letterSpacing: d3.letterSpacing,
          color: p.blue.void,
        }}
      >
        Something went wrong
      </h1>
      <p
        style={{
          margin: 0,
          fontSize: body.fontSize,
          lineHeight: `${body.lineHeight}px`,
          fontWeight: body.fontWeight,
          color: p.neutral.graphite,
        }}
      >
        If you need help contact support.
      </p>
      <div
        style={{
          width: "100%",
          padding: 16,
          borderRadius: 4,
          border: `1px solid ${p.gray[100]}`,
          background: p.neutral.white,
          textAlign: "left",
        }}
      >
        <p
          style={{
            margin: "0 0 8px",
            fontSize: 12,
            lineHeight: "16px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: p.neutral.slate,
          }}
        >
          Error Details
        </p>
        <p
          style={{
            margin: 0,
            whiteSpace: "pre-wrap",
            fontFamily: brandFonts.mono,
            fontSize: 13,
            lineHeight: "18px",
            color: p.neutral.graphite,
          }}
        >
          {error.message}
        </p>
      </div>
      <button
        type="button"
        // Outside the router, so the browser's own history.
        onClick={() => window.history.back()}
        style={{
          height: 32,
          padding: "0 16px",
          border: 0,
          borderRadius: 4,
          // The Button's primary at size md, in raw palette values.
          background: p.blue.ink,
          color: p.neutral.white,
          fontFamily: brandFonts.sans,
          fontSize: body.fontSize,
          lineHeight: `${body.lineHeight}px`,
          fontWeight: body.fontWeight,
          cursor: "pointer",
        }}
      >
        Go back
      </button>
    </div>
  </main>
);
