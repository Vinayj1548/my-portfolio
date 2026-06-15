import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
// Allow side-effect CSS import without type declarations
// @ts-ignore: CSS modules/types might not be declared in this environment
import "./globals.css"
import { ThemeProvider } from "@/components/shared/theme-provider"
import { Header } from "@/components/shared/header"
import { Footer } from "@/components/shared/footer"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: "Vinay Jangid - Full Stack Developer",
  description:
    "I build scalable web applications and delightful user experiences. Passionate about modern technologies and clean code.",
  keywords: [
    "Vinay Jangid",
    "Developer",
    "Full Stack",
    "React",
    "Next.js",
    "Web Development",
    "Portfolio",
  ],
  authors: [{ name: "Vinay Jangid" }],
  creator: "Vinay Jangid",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Vinay Jangid - Full Stack Developer",
    description:
      "I build scalable web applications and delightful user experiences.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />
      </head>
      <body className={`${poppins.variable} font-poppins antialiased`}>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
