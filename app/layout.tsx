import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Wedding Invitation | Kanza Anmol & Muhammad Salman",
  description:
    "Mr. & Mrs. Altaf Hussain request the pleasure of your company at the Wedding Ceremony of Kanza Anmol with Muhammad Salman.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased selection:bg-rose-200">
        {children}
      </body>
    </html>
  );
}
