import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DonationBar from "@/components/DonationBar";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hope & Compassion Ministries | Christ-Centered Addiction Recovery",
    template: "%s | Hope & Compassion Ministries",
  },
  description:
    "Christ-centered addiction recovery in Conway, AR. Over 30 years helping people find freedom from addictions, trauma, and emotional bondage through root-cause healing.",
  keywords: [
    "addiction recovery",
    "Christian counseling",
    "inner healing",
    "deliverance ministry",
    "Conway Arkansas",
    "Hope and Compassion",
  ],
  openGraph: {
    title: "Hope & Compassion Ministries",
    description:
      "Christ-centered addiction recovery. Helping people get free for over 30 years.",
    url: "https://hopeandcompassion.org",
    siteName: "Hope & Compassion Ministries",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <DonationBar />
        <Footer />
      </body>
    </html>
  );
}
