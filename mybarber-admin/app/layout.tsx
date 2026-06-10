import type { Metadata } from "next";
import { Poppins, Oswald } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

// MyBarber Brand Fonts - matching Flutter app
const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});

const oswald = Oswald({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
});

export const metadata: Metadata = {
  title: "MyBarber Admin Dashboard",
  description: "Admin dashboard for MyBarber application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${oswald.variable} font-sans antialiased`}>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
