import '@fontsource-variable/inter';
import '@fontsource-variable/plus-jakarta-sans';
import type { AppProps } from 'next/app';
import '@/styles/globals.css';
import '@/styles/Preloaded.css';
import '@/styles/custom.css';
import { useEffect, type CSSProperties } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: 'ease-in-out' });
  }, []);
  return (
    // Fonts are self-hosted via @fontsource (no Google Fonts download needed)
    <div
      className="font-body"
      style={
        {
          '--font-heading': "'Plus Jakarta Sans Variable'",
          '--font-body': "'Inter Variable'",
        } as CSSProperties
      }
    >
      <Component {...pageProps} />
    </div>
  );
}