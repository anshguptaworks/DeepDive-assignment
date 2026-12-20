import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brand Mention Tracker · Northline Coffee",
  description: "Explore fictional conversations about Northline Coffee.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
