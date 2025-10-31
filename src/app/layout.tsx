import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "BookNook - Discover, Read & Share",
  description: "Your cozy corner for book reviews and reading inspiration.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-yellow-50 text-gray-800">
        {/* Navbar */}
        <header className="flex justify-between items-center p-4 bg-white shadow-md">
          <h1 className="text-2xl font-bold text-yellow-700">BookNook</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:text-yellow-700">Home</Link>
            <Link href="/about" className="hover:text-yellow-700">About</Link>
            <Link href="/contact" className="hover:text-yellow-700">Contact</Link>
          </nav>
        </header>

        {/* Main */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="text-center py-4 bg-white mt-10 text-sm text-gray-600">
          © 2025 BookNook — Discover, Read & Share.
        </footer>
      </body>
    </html>
  );
}
