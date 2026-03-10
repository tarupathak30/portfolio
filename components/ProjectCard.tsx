type ProjectCardProps = {
  title: string
  desc: string
  link: string
  tech?: string[]
}


export default function ProjectCard({
  title,
  desc,
  link
}: ProjectCardProps) {

  return (

    <div className="card">

      <h2 className="text-2xl font-semibold">
        {title}
      </h2>

      <p className="mt-3 text-gray-400">
        {desc}
      </p>

      <a
        href={link}
        target="_blank"
        className="text-blue-400 mt-4 inline-block"
      >
        View Repository →
      </a>

    </div>

  )
}