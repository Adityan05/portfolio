import localFont from "next/font/local";
import { site } from "./data/site";
import "./globals.css";

const GeistSans = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const GeistMono = localFont({
  src: "../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

const title = `${site.name} | ${site.role} Portfolio`;
const images = [{ url: "/og-image.png", alt: "Adityan Rai’s portfolio" }];

export const metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: site.url },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title,
    description: site.description,
    siteName: site.name,
    url: site.url,
    images,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.getItem("theme") === "light") {
              document.documentElement.dataset.theme = "light";
            }
          } catch {}
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
