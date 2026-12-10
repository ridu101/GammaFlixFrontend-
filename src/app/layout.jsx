import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import AppChrome from "@/components/layout/AppChrome.jsx";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata = {
  title: "GammaFlix — Next-Generation Cinema, Series & Live Streaming",
  description:
    "Stream GammaFlix Originals, Bangla cinema, global blockbusters, web series, Live TV, Sports, Music, and Kids entertainment.",
  openGraph: {
    title: "GammaFlix — Next-Generation Streaming Platform",
    description:
      "Stream GammaFlix Originals, Bangla cinema, global blockbusters, web series, Live TV, Sports, Music, and Kids entertainment.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GammaFlix — Next-Generation Streaming Platform",
    description:
      "Stream GammaFlix Originals, Bangla cinema, global blockbusters, web series, Live TV, Sports, Music, and Kids entertainment.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#080808] text-white font-sans antialiased selection:bg-[#ED1C24]/35 selection:text-white">
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
