import Image from "next/image"
import Link from "next/link"
import ProjectCard from "@/components/ProjectCard"

export default function Home() {

  return (

    <div className="relative">

      <div className="hero-glow top-[-200px] left-1/2 -translate-x-1/2"></div>

      {/* HERO */}

      <section className="flex flex-col items-center text-center py-28">

        <Image
          src="/avatar.jpeg"
          alt="Taru Pathak"
          width={160}
          height={160}
          className="rounded-full border border-zinc-700 shadow-lg"
        />

        <h1 className="text-6xl font-bold gradient-text mt-6">
          Taru Pathak
        </h1>

        <p className="mt-6 text-xl text-gray-400 max-w-2xl">
          Final-year engineering student building AI systems,
          RAG pipelines, and adaptive learning engines.
        </p>

        <div className="mt-10 flex gap-6">

          <a href="#projects" className="btn-outline">
            View Projects
          </a>

          <a
            href="https://github.com/tarupathak30"
            target="_blank"
            className="btn-outline"
          >
            GitHub
          </a>

        </div>

      </section>


      {/* PROJECTS */}

      <section
        id="projects"
        className="py-24"
      >

        <h2 className="text-5xl font-bold text-center">
          Projects
        </h2>

        <p className="text-gray-400 text-center mt-4 max-w-xl mx-auto">
          AI systems and research prototypes I’ve built.
        </p>

        <div className="mt-14 grid md:grid-cols-2 gap-8">

          <ProjectCard
            title="TechDocs RAG API"
            desc="Hybrid retrieval pipeline combining FAISS embeddings with BM25 keyword search and reranking."
            link="https://github.com/tarupathak30/tech-docs-rag"
          />

          <ProjectCard
            title="MCP Expense Tracker Server"
            desc="Local MCP server integrating Claude Desktop with SQLite for financial reasoning and analytics."
            link="https://github.com/tarupathak30/mcp-expense-tracker-goal-savings-simulation-server"
          />
          
          <ProjectCard
            title="Adaptive Test Engine"
            desc="Adaptive AI testing engine that dynamically adjusts question difficulty and generates study plans."
            link="https://github.com/tarupathak30/adaptive-diagnostic-engine"
          />

          <ProjectCard
            title="Confidence Aware RAG"
            desc="Hybrid dense + sparse retrieval pipeline with confidence scoring to reduce hallucinated responses."
            link="#"
          />

        </div>

      </section>


      {/* ABOUT */}

      <section
        id="about"
        className="py-24"
      >

        <h2 className="text-5xl font-bold text-center">
          About
        </h2>

        <p className="mt-8 text-gray-300 max-w-3xl mx-auto text-center leading-7">

          I'm Taru Pathak, a final-year computer science student
          focused on building intelligent AI systems.

          My work explores retrieval-augmented generation,
          hybrid search systems, and adaptive learning engines.

          I enjoy designing systems where machine learning models
          interact with real software architecture — APIs,
          vector databases, and reasoning pipelines.

        </p>

      </section>

    </div>

  )

}