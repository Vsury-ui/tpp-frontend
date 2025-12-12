import type { Metadata } from "next";
import "./globals.css";
import StoreProvider from "@/lib/store/StoreProvider";

export const metadata: Metadata = {
  title: "TPP - Third Party Administrator",
  description: "Third Party Administrator Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
