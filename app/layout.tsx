import type { Metadata } from "next";
import { Manrope, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./theme.css";
import "./globals.css";
import "./projects.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const bodyFont = DM_Sans({
  variable: "--body-font",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--mono-font",
  subsets: ["latin"],
});

const heading = Manrope({ variable: "--heading", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fahri Can Genc | Web & Mobile Developer",
  description:
    "The portfolio of Fahri Can Genc, a web and mobile developer building thoughtful digital experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`dark ${bodyFont.variable} ${mono.variable} ${heading.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
