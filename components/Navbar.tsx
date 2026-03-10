import Link from "next/link"
export default function Navbar() {

  return (

    <nav className="sticky top-0 backdrop-blur-md border-b border-zinc-800">

      <div className="max-w-5xl mx-auto p-4 flex justify-between items-center">

        <div className="flex gap-6 text-zinc-300">

          <a href="#projects" className="btn-primary">
            Projects
          </a>

          <a href="#about" className="btn-primary">
            About
          </a>

        </div>

      </div>

    </nav>

  )

}