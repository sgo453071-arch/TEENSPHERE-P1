import { Geist, Geist_Mono } from "next/font/google";
import AuthProvider from "@/providers/auth-provider";
import ToastProvider from "@/providers/toast-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "TeenSphere — Your Safe Space to Grow",
    template: "%s | TeenSphere",
  },
  description:
    "TeenSphere helps teenagers understand emotions, build confidence, improve habits, and navigate life's challenges. A safe, friendly space for teens aged 13-19.",
  keywords: [
    "teen mental health",
    "teenager support",
    "anxiety help for teens",
    "teen wellness",
    "student mental health",
    "confidence building",
    "stress management",
  ],
  authors: [{ name: "TeenSphere" }],
  creator: "TeenSphere",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://teensphere.app",
    siteName: "TeenSphere",
    title: "TeenSphere — Your Safe Space to Grow",
    description:
      "TeenSphere helps teenagers understand emotions, build confidence, improve habits, and navigate life's challenges.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TeenSphere",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TeenSphere — Your Safe Space to Grow",
    description:
      "TeenSphere helps teenagers understand emotions, build confidence, improve habits, and navigate life's challenges.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        <AuthProvider>
          {children}
          <ToastProvider />
        </AuthProvider>
      </body>
    </html>
  );
}
