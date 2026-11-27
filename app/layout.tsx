import type { Metadata } from "next";
import { Gabarito, Courier_Prime } from "next/font/google";
import "./globals.css";

const gabarito = Gabarito({ variable: "--font-gabarito", subsets: ["latin"] });
const courier = Courier_Prime({
  variable: "--font-courier",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Replyflow: stop typing the same reply 40 times a day",
  description:
    "Replyflow reads each support ticket, checks the order in Shopify, and drafts a reply in your store's voice. Concept project.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${gabarito.variable} ${courier.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
