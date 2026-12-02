import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ContactButtons from "@/components/ContactButtons";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollMemory from "@/components/ScrollMemory";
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
    <html lang="en" className={geist.variable} data-scroll-behavior="smooth">
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{history.scrollRestoration='manual'}catch(e){}" +
              "if(window.navigation)navigation.addEventListener('navigate',function(event){if(event.navigationType==='traverse'){window.__ffRestore=1;window.__ffLeavePath=location.pathname;window.__ffLeaveScroll=window.scrollY}});" +
              "addEventListener('popstate',function(){window.__ffRestore=1});",
          }}
        />
        <Navbar />
        <div className="site-main">{children}</div>
        <Footer />
        <ContactButtons />
        <ScrollMemory />
      </body>
    </html>
  );
}
