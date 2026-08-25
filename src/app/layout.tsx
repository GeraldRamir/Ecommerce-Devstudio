import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { DemoNavigationGuard } from "@/components/demo/demo-navigation-guard";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: {
    default: "Fashion Forge — Premium Garments",
    template: "%s · Fashion Forge",
  },
  description:
    "Premium garments built for comfort and made to elevate your everyday. Shop the Fashion Forge collection.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
        <DemoNavigationGuard />
      </body>
    </html>
  );
}
