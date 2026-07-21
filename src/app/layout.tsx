import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "AMESA Limpopo | Association for Mathematics Education of South Africa",
  description: "Promoting excellence in mathematics teaching and learning across Limpopo Province.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${inter.variable} antialiased font-inter`}>
        {children}
      </body>
    </html>
  );
}
