import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Playfair_Display, Poppins } from "next/font/google";
import { LocalizationProvider } from "@/locales";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  preload: false,
});

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kodochdesign.se"),
  title: {
    default: "Kod & Design | Fullstackutvecklare för småföretag i Östergötland",
    template: "%s | Kod & Design",
  },
  description:
    "Jag bygger webbappar, webbutiker och hemsidor åt småföretag och tar längre konsultuppdrag. Östergötland och distans.",
  keywords: [
    "UI-design",
    "Figma",
    "frontendutvecklare",
    "frontendkonsult",
    "fullstackutvecklare",
    "fullstackkonsult",
    "digital produktutveckling",
    "applikationsutveckling",
    "systemutveckling",
    "webbapp",
    "e-handel",
    "småföretag",
    "konsult",
    "webbdesign",
    "webbutveckling",
    "Next.js",
    "React",
    "responsiv design",
    "grafisk design",
    "frilans",
    "Östergötland",
    "Linköping",
  ],
  authors: [{ name: "Kod & Design", url: "https://kodochdesign.se" }],
  creator: "Kod & Design",
  publisher: "Kod & Design",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: "https://kodochdesign.se",
    siteName: "Kod & Design",
    title: "Kod & Design | Fullstackutvecklare för småföretag i Östergötland",
    description:
      "Jag bygger webbappar, webbutiker och hemsidor åt småföretag och tar längre konsultuppdrag. Östergötland och distans.",
    images: [
      {
        url: "/images/hero/laptop-code-social.jpg",
        width: 1200,
        height: 630,
        alt: "Laptop med en webbsida och kod på skärmen i en varm arbetsmiljö.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kod & Design | Fullstackutvecklare för småföretag i Östergötland",
    description:
      "Jag bygger webbappar, webbutiker och hemsidor åt småföretag och tar längre konsultuppdrag. Östergötland och distans.",
    images: ["/images/hero/laptop-code-social.jpg"],
  },
  alternates: {
    canonical: "https://kodochdesign.se",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${playfair.variable} ${plexMono.variable} ${poppins.variable} antialiased`}>
        <LocalizationProvider>{children}</LocalizationProvider>
      </body>
    </html>
  );
}
