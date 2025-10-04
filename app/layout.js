import "./globals.css";
export const metadata = {
  title: "Your Name - Portfolio",
  description: "B.Tech Student | Web Developer | ML Enthusiast",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
