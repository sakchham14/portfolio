import { PROJECTS_DATA } from "@/data/content";

export const Projects = () => {
  return (
    <section id="projects" className="border-t border-[#242424] py-12 sm:py-14">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-lg font-medium text-white">Selected work</h2>
          <span className="font-mono text-xs text-neutral-600">03</span>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          {PROJECTS_DATA.map((project) => (
            <article key={project.title} className="border-t border-[#242424] pt-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#b8f26d]">{project.type}</p>
              <h3 className="mt-3 text-base text-white">{project.title}</h3>
              <p className="mt-2 text-xs text-neutral-600">{project.stack}</p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-neutral-500">
                {project.details.map((detail) => <li key={detail} className="pl-4 before:mr-2 before:text-[#b8f26d] before:content-['—']">{detail}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
