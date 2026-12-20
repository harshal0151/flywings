import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { company } from "@/lib/content";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });

const description =
  "Flywings Consultants LLP delivers IT consultancy, hardware supply, cloud, software, AMC and digital services to government departments, PSUs and enterprises across India.";

export const metadata = {
  title: "Flywings Consultants LLP | IT Consultancy, Government Tenders, Cloud & IT Services",
  description,
  openGraph: {
    title: "Flywings Consultants LLP",
    description,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport = { themeColor: "#060913" };

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description,
  };
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
