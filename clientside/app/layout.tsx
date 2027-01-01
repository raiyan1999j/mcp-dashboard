import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito_Sans } from "next/font/google";
import SiteHeader from "../components/layout/site-header";
import SiteFooter from "../components/layout/site-footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600"] });
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Nikkah — Find a Meaningful Connection",
  description: "Meet compatible people, build genuine connections and take the first step towards a life together.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${cormorant.variable} ${nunito.variable}`}><SiteHeader />{children}<SiteFooter /></body></html>;
}
