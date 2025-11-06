export const metadata = {
  title: "Crown IIMS Login",
  description: "Secure access to Crown IIMS",
};

import "./globals.css";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
