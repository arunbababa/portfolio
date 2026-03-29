import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Project 1",
    description: "プロジェクトの説明文がここに入ります。技術スタックや概要など。",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    notionUrl: "https://notion.so/",
  },
  {
    title: "Project 2",
    description: "プロジェクトの説明文がここに入ります。技術スタックや概要など。",
    tags: ["Django", "Python", "Docker"],
    notionUrl: "https://notion.so/",
  },
  {
    title: "Project 3",
    description: "プロジェクトの説明文がここに入ります。技術スタックや概要など。",
    tags: ["React", "TypeScript", "REST API"],
    notionUrl: "https://notion.so/",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-8 flex items-center gap-4">
          <span className="text-blue-400 font-mono text-lg">02.</span>
          Projects
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.notionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-blue-500/50 transition-all hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <ExternalLink className="w-5 h-5 text-zinc-500 group-hover:text-blue-400 transition-colors" />
              </div>
              <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-zinc-500 bg-zinc-800 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
