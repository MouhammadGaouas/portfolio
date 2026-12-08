import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/app/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "MG — Software Engineer & Full-Stack Developer",
  description: "Full-stack software engineer & machine learning practitioner portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} antialiased dark`}>
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){const root=document.documentElement;try{const saved=localStorage.getItem('mg-theme');if(saved==='light')root.classList.remove('dark');}catch(e){}})();`,
          }}
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="m-0 p-0 min-h-[1024px] bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background font-body antialiased transition-colors duration-theme-switch ease-theme-switch">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
