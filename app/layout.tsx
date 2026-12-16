
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites | Discover Delicious Recipes",
  description:
    "Explore delicious recipes from around the world. Find your next favourite meal with NextBites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="header-container">
            <a href="/" className="logo">
              🍽️ NextBites
            </a>
            <span className="header-tagline">
              Discover. Cook. Enjoy.
            </span>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <p>© 2026 NextBites. Made with ❤️ for food lovers.</p>
        </footer>
      </body>
    </html>
  );
}
