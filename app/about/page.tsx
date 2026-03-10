export default function About() {
  return (
    <div className="relative z-10 px-4"> 
      <section 
        id="about" 
        className="about-section mt-[120px] p-[60px] rounded-[16px] bg-white border border-gray-200 relative z-20"
      >
        <h2 className="text-4xl font-bold text-black">
          About
        </h2>

        <p className="mt-6 text-black leading-7">
          I'm Taru Pathak, a final-year computer science student
          focused on building intelligent AI systems.
          <br /><br />
          My work explores retrieval-augmented generation,
          hybrid search systems, and adaptive learning engines.
          <br /><br />
          I enjoy designing systems where machine learning
          models interact with real software architecture
          such as APIs, vector databases, and reasoning pipelines.
        </p>
      </section>
    </div> 
  )
}