import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { ColorSchemeScript, MantineProvider, createTheme } from '@mantine/core';
import '@mantine/core/styles.css';
import "./globals.css";

const displayFont = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
});

const serifFont = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata = {
  title: "Roots & Routes - Travel Blog",
  description: "Wandering where the wifi is weak.",
};

const theme = createTheme({
  fontFamily: 'var(--font-display)',
  headings: {
    fontFamily: 'var(--font-serif)',
  },
  primaryColor: 'primary',
  colors: {
    // Array of 10 shades for primary (approximated around #5F7161)
    primary: [
      '#e8ece9', '#cbd6cd', '#abbdb0', '#8aa492', '#6b8a75',
      '#5f7161', '#4b5e4d', '#3e4a3f', '#303b32', '#212923',
    ],
    // Array of 10 shades for secondary (approximated around #A08975)
    secondary: [
      '#f5f2ef', '#e5dbd4', '#d4c4b6', '#c2ac96', '#b19577',
      '#a08975', '#887361', '#725e4e', '#5b4a3c', '#46372b',
    ],
  },
  defaultRadius: '1rem',
});

import AuthProvider from '@/components/AuthProvider';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${displayFont.variable} ${serifFont.variable}`}>
        <MantineProvider theme={theme}>
          <AuthProvider>
            {children}
          </AuthProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
