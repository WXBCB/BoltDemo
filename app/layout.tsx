import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Invite Links - Premium Invite Collection",
    template: "%s | Invite Links",
  },
  description: "Discover and share invite links for AI tools, VPN services, software, and more. Get exclusive access to premium platforms.",
  keywords: ["invite links", "AI tools", "VPN", "software", "premium", "exclusive", "beta", "waitlist"],
  authors: [{ name: "Invite Links Team" }],
  creator: "Invite Links Team",
  publisher: "Invite Links",
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: "Invite Links - Premium Invite Collection",
    description: "Discover and share invite links for AI tools, VPN services, software, and more.",
    type: "website",
    locale: "zh-CN",
    url: "https://invitelinks.com",
    siteName: "Invite Links",
  },
  twitter: {
    card: "summary_large_image",
    title: "Invite Links",
    description: "Discover exclusive invite links",
    creator: "@invitelinks",
  },
  verification: {
    google: "",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
