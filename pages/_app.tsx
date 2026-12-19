import type { AppProps } from "next/app";
import {
  IBM_Plex_Mono,
  Instrument_Sans,
  Pixelify_Sans,
} from "next/font/google";
import "../styles/globals.css";

const pixel = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixel",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div
      className={`${pixel.variable} ${mono.variable} ${instrument.variable}`}
    >
      <Component {...pageProps} />
    </div>
  );
}
