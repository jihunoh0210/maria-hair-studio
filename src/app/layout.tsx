import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maria Hair Studio | Premium Hair Salon in San Jose, CA",
  description:
    "Maria Hair Studio offers expert haircuts, coloring, perms, head spa, and treatments in San Jose, CA. Book your appointment today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
