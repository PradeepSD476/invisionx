import type { Metadata } from "next";
import { Bebas_Neue, EB_Garamond, Pinyon_Script } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({ variable: "--font-bebas", weight: "400", subsets: ["latin"] });
const garamond = EB_Garamond({ variable: "--font-garamond", subsets: ["latin"] });
const pinyon = Pinyon_Script({ variable: "--font-pinyon", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "InvisionX · Sovereign Opus",
  description: "InvisionX, the academia–industry conclave at IIT Patna.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bebas.variable} ${garamond.variable} ${pinyon.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
