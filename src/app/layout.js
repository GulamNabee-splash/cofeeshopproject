import "./globals.css"

export const metadata = {
  title: "Coffee Shop",
  description: "Coffee Project",
}

export default function RootLayout({ children }) {

  return (

    <html lang="en">

      <body>

        {children}

      </body>

    </html>
  )
}