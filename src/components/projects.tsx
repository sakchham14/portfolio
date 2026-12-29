import { ExternalLink, Code2 } from "lucide-react";
import { PROJECTS_DATA } from "@/data/content";

export const Projects = () => {
  return (
    <section id="projects" className="border-t border-[#242424] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex items-baseline justify-between"><h2 className="text-sm font-medium text-white">Selected work</h2><span className="font-mono text-[11px] text-neutral-600">02</span></div>
        <div className="border-t border-[#242424]">
          {PROJECTS_DATA.map((project) => (
            <article key={project.id} className="border-b border-[#242424] py-4">
              <div className="flex items-start justify-between gap-4">
                <div><h3 className="text-sm text-white">{project.title}</h3><p className="mt-1 max-w-xl text-xs leading-5 text-neutral-500">{project.longDescription}</p></div>
                <div className="flex shrink-0 gap-3 pt-0.5">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="Source code" className="text-neutral-600 hover:text-white"><Code2 className="h-3.5 w-3.5" /></a>
                  {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label="Live demo" className="text-neutral-600 hover:text-[#b8f26d]"><ExternalLink className="h-3.5 w-3.5" /></a>}
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-3 text-[10px] text-neutral-700">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
