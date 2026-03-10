import './globals.css'
import Navbar from '../components/Navbar'
import Footer from "../components/Footer"

export const metadata = {
  title: "Taru Pathak | AI Engineer",
  description: "Portfolio"
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white particles">
        <Navbar />
        <main className="max-w-4xl mx-auto p-6">
          {children}
        <div className="hero-glow top-[-200px] left-1/2 -translate-x-1/2"></div>
        </main>
        <Footer />
      </body>
    </html>
  )
}