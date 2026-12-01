import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ContactButtons from "@/components/ContactButtons";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geist = Geist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Form & Field Studio | Interior Architecture",
  description:
    "Thoughtful interior architecture and design for homes, workplaces and places to gather in Ahmedabad.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <Navbar />
        <div className="site-main">{children}</div>
        <Footer />
        <ContactButtons />
      </body>
    </html>
  );
}
