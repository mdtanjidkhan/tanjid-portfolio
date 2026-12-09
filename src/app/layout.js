
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/theme/theme-provider";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import TapRipple from "@/components/TapRipple";
import { Toaster } from "react-hot-toast";
import ChatWidget from "@/components/ChatWidget";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://tanjid-portfolio-hazel.vercel.app";
const TITLE = "Md. Tanjid Khan | Full-Stack Web Developer";
const DESCRIPTION =
  "Full-Stack Web Developer building secure MERN applications with React, Next.js, Node.js, Express.js and MongoDB. Explore live projects with authentication, payments and AI features.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Md. Tanjid Khan",
  },
  description: DESCRIPTION,
  keywords: [
    "Full-Stack Developer",
    "MERN Stack",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Md. Tanjid Khan" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Md. Tanjid Khan",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Md. Tanjid Khan, Full-Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#1d232a",
  colorScheme: "dark light",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem={false}
        >
          <Navbar />
          <Toaster position="top-center" reverseOrder={false} />
          <main className="flex-1">{children}</main>
          <Footer  />
          <FloatingActions />
          <TapRipple />
          <ChatWidget></ChatWidget>
        </ThemeProvider>
      </body>
    </html>
  );
}