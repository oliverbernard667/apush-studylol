import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "APUSH 5 Academy — A Patriot's Path to a 5",
  description: "The ultimate AP U.S. History prep platform. Practice tests, AI feedback, perfect-score essay examples, flashcards, and a tutor chatbot — all designed to help you score a 5.",
  keywords: ["APUSH", "AP US History", "AP exam prep", "score a 5", "DBQ", "LEQ", "SAQ"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
