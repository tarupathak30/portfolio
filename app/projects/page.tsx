import Link from "next/link"

export default function Home() {
  return (
    <div>

      <h1 className="text-5xl font-bold">
        Taru Pathak
      </h1>

      <p className="mt-4 text-xl text-gray-400">
        Final-year engineering student building AI systems,
        retrieval pipelines, and adaptive learning engines.
      </p>

      <div className="mt-8 flex gap-4">

        <Link
          href="/projects"
          className="btn-primary"
        >
          View Projects
        </Link>

        <a
          href="https://github.com/tarupathak30"
          target="_blank"
          className="btn-primary"
        >
          GitHub
        </a>

      </div>

    </div>
  )
}