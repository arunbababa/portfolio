const skills = [
  { name: "TypeScript", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  { name: "Python", color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" },
  { name: "React", color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
  { name: "Next.js", color: "bg-zinc-500/10 text-zinc-300 border-zinc-500/20" },
  { name: "Django", color: "bg-green-500/10 text-green-400 border-green-500/20" },
  { name: "PostgreSQL", color: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" },
  { name: "Docker", color: "bg-sky-500/10 text-sky-400 border-sky-500/20" },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-8 flex items-center gap-4">
          <span className="text-blue-400 font-mono text-lg">01.</span>
          Skills
        </h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill.name}
              className={`px-4 py-2 rounded-lg border font-mono text-sm ${skill.color} transition-transform hover:scale-105`}
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
