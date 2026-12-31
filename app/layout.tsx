
import type { Metadata, Viewport } from "next";
import { Lora, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const switzer = localFont({
  variable: "--font-switzer",
  src: "../public/fonts/Switzer-Variable.woff2",
  weight: "300 900",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  preload: false,
});

// Handwriting for the scrapbook parts (Patrick Hand, OFL, cut down to basic Latin).
const patrickHand = localFont({
  src: "../public/fonts/PatrickHand-subset.woff2",
  variable: "--font-patrick-hand",
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "The V3 Company | Communication training in Nigeria",
    template: "%s | The V3 Company",
  },
  description:
    "Communication training, coaching and speaking across what you say, how you sound and how you show up. Verbal. Vocal. Visual.",
};

export const viewport: Viewport = { themeColor: "#f4f1ed" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${switzer.variable} ${lora.variable} ${patrickHand.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
