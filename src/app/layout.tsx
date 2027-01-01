import type { Metadata } from "next";
import { Poppins, Inter, Geist, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import logo from '../../public/logo.jpeg'
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner"
import Providers from "../components/Providers";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const poppins = Poppins({
  variable: "--poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage-sans"
})

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans"
})

export const metadata: Metadata = {
  title: "Namuna Multilingual Academy",
  description: "Namuna Multilingual Academy",
  icons: [logo.src]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable, geist.variable, bricolage.variable)}>
      <body
        className={`${poppins.variable} antialiased`}
      >
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <Toaster />
        </Providers>
      </body>
    </html >
  );
}
