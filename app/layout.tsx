import type { Metadata } from "next"

import "./globals.css"

export const metadata: Metadata = {
  title: "PrefAero | Private Jet Charter Quotes",
  description:
    "Request and compare private jet charter quotes from licensed operators. Luxury aviation made simple.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
