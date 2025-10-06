import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.adityan.tech"),
  title: "Adityan Rai | Portfolio",
  description:
    "Portfolio of Adityan Rai – B.Tech Student, Full Stack Developer skilled in React, Next.js, Tailwind CSS, Express, and integrating LLMs. Explore my projects, skills, and achievements.",
  keywords: [
    "Adityan Rai",
    "Portfolio",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Tailwind CSS",
    "portfolio website",
  ],
  openGraph: {
    title: "Adityan Rai | Portfolio",
    description:
      "B.Tech student and developer passionate about full-stack web apps and integrating LLMs.",
    url: "https://www.adityan.tech",
    siteName: "Adityan Rai - Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Adityan Rai - Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adityan Rai | Developer Portfolio",
    description:
      "Explore Adityan Rai's projects, skills, and achievements in web development and AI.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
