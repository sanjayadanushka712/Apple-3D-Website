import { Geist, Geist_Mono } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Apple Iphone",
  icons: { icon: "/apple.svg" },

  // description: "Your description",
}

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <Script id="theme-init" strategy="beforeInteractive">{`
          (function () {
            try {
              var stored = localStorage.getItem("theme");
              var systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
              var theme = stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
              var resolved = theme === "system" ? (systemDark ? "dark" : "light") : theme;
              var root = document.documentElement;
              root.classList.toggle("dark", resolved === "dark");
              root.style.colorScheme = resolved;
            } catch (e) {}
          })();
        `}</Script>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
