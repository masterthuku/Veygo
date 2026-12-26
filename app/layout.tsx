import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "@fontsource-variable/overpass";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veygo | Car hire in Kenya",
  description: "Hire cars from verified providers across Kenya.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-veygo-paper font-veygo text-veygo-ink antialiased">
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
