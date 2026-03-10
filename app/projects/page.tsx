import ProjectCard from "@/components/ProjectCard"

export default function Projects() {

  return (

    <div>

      <h1 className="text-5xl font-bold text-center">
        Projects
      </h1>

      <p className="text-gray-400 text-center mt-4 max-w-xl mx-auto">
        Systems I’ve built around AI, retrieval pipelines,
        and adaptive learning.
      </p>

      <div className="mt-14 grid md:grid-cols-2 gap-8">

        <ProjectCard
          title="TechDocs RAG API"
          desc="Hybrid retrieval system using FAISS + BM25 with reranking for answering technical documentation queries."
          link="https://github.com/tarupathak30/tech-docs-rag"
        />

        <ProjectCard
          title="MCP Expense Tracker"
          desc="Local MCP server connecting Claude Desktop with SQLite for structured financial reasoning and analytics."
          link="https://github.com/tarupathak30/mcp-expense-tracker-goal-savings-simulation-server"
        />

        <ProjectCard
          title="Confidence Aware RAG"
          desc="Hybrid dense + sparse retrieval pipeline with confidence scoring to reduce hallucinated responses."
          link="#"
        />

        <ProjectCard
          title="Adaptive Test Engine"
          desc="AI-powered adaptive testing system that dynamically adjusts question difficulty and generates study plans."
          link="#"
        />

      </div>

    </div>

  )

}