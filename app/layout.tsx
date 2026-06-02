import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PomeloKit — AI that records, transcribes & summarizes your meetings",
  description:
    "PomeloKit records, transcribes, and summarizes every call with AI — so you can ditch the frantic note-taking and actually show up.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
