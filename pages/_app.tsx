import { ThemeProvider } from "next-themes";
import { AppProps } from "next/app";
import { IBM_Plex_Mono, Pixelify_Sans, Space_Grotesk } from "next/font/google";
import "../styles/globals.css";
import "../styles/codeHighlighting.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-pixel",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="kp-theme"
    >
      <div
        className={`${spaceGrotesk.variable} ${pixelifySans.variable} ${plexMono.variable}`}
      >
        <Component {...pageProps} />
      </div>
    </ThemeProvider>
  );
}

export default MyApp;
