import Link from "next/link"

export default function Navbar() {

  return (

    <nav className="border-b border-zinc-800">

      <div className="max-w-5xl mx-auto p-4 flex justify-between">

        <div className="flex gap-6 text-zinc-300">

          <Link href="/projects">
            Projects
          </Link>

          <Link href="/about">
            About
          </Link>

        </div>

      </div>

    </nav>

  )
}