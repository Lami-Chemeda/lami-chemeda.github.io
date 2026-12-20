import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://lami-chemeda-github-io-75n7.vercel.app"),
  title: {
    default: "Lami Chemeda Kitila | Software Developer & AI Engineer",
    template: "%s | Lami Chemeda Kitila",
  },
  description:
    "Portfolio of Lami Chemeda Kitila, software developer and AI engineer at OTech, working on Odoo ERP modules including inventory, sales, procurement, HR, fleet, and MRP.",
  keywords: [
    "Lami Chemeda Kitila",
    "Lami Chemeda GitHub",
    "Lami Chemeda README",
    "Lami Chemeda portfolio",
    "Ethiopian Government Online Voting System",
    "Ethiopian Government Online Voting System Lami Chemeda",
    "ethiopian government online voting onrender",
    "Software Developer Ethiopia",
    "AI Engineer Ethiopia",
    "Odoo ERP Developer",
    "ERP Developer Ethiopia",
    "Lami Chemeda OTech",
    "React Native Developer",
    "ASP.NET Developer Ethiopia",
    "Node.js Developer",
    "information technology student in ethiopia",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Lami Chemeda Kitila | Software Developer & AI Engineer",
    description:
      "Software developer and AI engineer at OTech, working across Odoo ERP and business workflows.",
    url: "https://lami-chemeda-github-io-75n7.vercel.app",
    siteName: "Lami Chemeda Portfolio",
    type: "website",
    images: [
      {
        url: "/images/graduate photo.jpg",
        width: 1200,
        height: 630,
        alt: "Lami Chemeda Kitila - Software Developer and AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lami Chemeda Kitila | Software Developer & AI Engineer",
    description:
      "Software developer and AI engineer at OTech, working on Odoo ERP and business software.",
    images: ["/images/graduate photo.jpg"],
  },
  verification: {
    google: "QhYDvWoXxFOTzppztipcAYW7Gkrdf1TB99Q2LkLcKtg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="theme-light">{children}</body>
    </html>
  );
}

