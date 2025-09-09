// Fixes JSX implicit any error for Next.js pages
import React from "react";
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}
