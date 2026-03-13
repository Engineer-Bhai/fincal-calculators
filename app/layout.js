import "./globals.css"

export const metadata = {
  title: "FinCal Winner - Financial Goal Calculator",
  description: "Calculate your SIP requirements with AI insights and 3D visualizations",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
