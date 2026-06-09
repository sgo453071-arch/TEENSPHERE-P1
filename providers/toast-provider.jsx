"use client";

import { Toaster } from "sonner";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "rgba(30, 41, 59, 0.9)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          color: "#F8FAFC",
          fontSize: "14px",
        },
        className: "glass",
      }}
      richColors
      closeButton
    />
  );
}
