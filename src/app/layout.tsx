import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sergio Castellano — Software engineer",
    template: "%s — Sergio Castellano",
  },
  description:
    "Selected work by Sergio Castellano in web development, developer tools and machine learning.",
  openGraph: {
    images: ["https://avatars.githubusercontent.com/u/61086379?v=4"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
