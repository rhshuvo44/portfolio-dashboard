import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/providers/app-providers";

export const metadata: Metadata = {
  title: "Nexus Admin Dashboard",
  description: "Premium admin dashboard template for managing portfolio website content.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col font-sans"
        style={{
          fontFamily:
            "var(--font-sans, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
        }}
      >
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
