import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://lami-chemeda-github-io-75n7.vercel.app"),
  title: {
    default: "Lami Chemeda | Full-Stack & ERP Developer | Ethiopian Government Online Voting System",
    template: "%s | Lami Chemeda",
  },
  description:
    "Official portfolio and engineering projects of Lami Chemeda, Full-Stack and ERP Developer. Creator of the Ethiopian Government Online Voting System (live demo: https://ethiopian-government-online-voting.onrender.com/). Explore verified GitHub repositories, profile README, and enterprise solutions.",
  keywords: [
    "Lami Chemeda",
    "Lami Chemeda GitHub",
    "Lami Chemeda README",
    "Lami Chemeda portfolio",
    "Ethiopian Government Online Voting System",
    "Ethiopian Government Online Voting System Lami Chemeda",
    "ethiopian government online voting onrender",
    "Full-Stack Developer Ethiopia",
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
    title: "Lami Chemeda | Full-Stack Developer & Ethiopian Government Online Voting System",
    description:
      "Explore enterprise platforms and GitHub projects by Lami Chemeda, including the live Ethiopian Government Online Voting System (https://ethiopian-government-online-voting.onrender.com/).",
    url: "https://lami-chemeda-github-io-75n7.vercel.app",
    siteName: "Lami Chemeda Portfolio",
    type: "website",
    images: [
      {
        url: "/images/graduate photo.jpg",
        width: 1200,
        height: 630,
        alt: "Lami Chemeda - Full-Stack Developer & ERP Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lami Chemeda | Full-Stack Developer & Ethiopian Government Online Voting System",
    description:
      "Full-stack and ERP developer in Ethiopia. Creator of the Ethiopian Government Online Voting System. View GitHub profile, README, and live demo.",
    images: ["/images/graduate photo.jpg"],
  },
  verification: {
    google: "QhYDvWoXxFOTzppztipcAYW7Gkrdf1TB99Q2LkLcKtg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

