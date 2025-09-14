import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Notes App - Modern Note Taking Application",
  description: "A modern, responsive notes-taking application with user authentication, CRUD operations, and beautiful UI. Built with Next.js and Django.",
  keywords: "notes, note-taking, productivity, app, nextjs, django, fullstack",
  authors: [{ name: "Your Name" }],
  creator: "Your Name",
  publisher: "Your Company",
  robots: "index, follow",
  openGraph: {
    title: "Notes App - Modern Note Taking Application",
    description: "A modern, responsive notes-taking application with user authentication, CRUD operations, and beautiful UI.",
    url: "https://your-domain.com",
    siteName: "Notes App",
    images: [
      {
        url: "https://your-domain.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Notes App - Modern Note Taking Application",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Notes App - Modern Note Taking Application",
    description: "A modern, responsive notes-taking application with user authentication, CRUD operations, and beautiful UI.",
    images: ["https://your-domain.com/og-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}
