import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/content/profile";

const description =
  "Ziyang Zhang — Columbia University Data Science student working across data engineering, analytics, financial and business analysis, and applied AI. Seeking Summer 2027 internships.";

export const metadata: Metadata = {
  title: `${profile.name} — Data, Analytics & Applied AI`,
  description,
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — Data, Analytics & Applied AI`,
    description,
    type: "profile",
  },
  twitter: { card: "summary", title: profile.name, description },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#F7F4EE",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Enable reveal animations only when JS runs */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__reveal)document.documentElement.classList.remove('js')},2500)" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
