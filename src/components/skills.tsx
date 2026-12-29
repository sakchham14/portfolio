"use client";

import { useState } from "react";
import { SKILLS_DATA, SkillCategory } from "@/data/content";

const categories: { id: SkillCategory; label: string; desc: string }[] = [
  { id: "full-stack", label: "Full-Stack", desc: "Modern web apps with React, Next.js, and Node.js" },
  { id: "system-admin", label: "Systems", desc: "Linux servers, Docker containers, and NGINX" },
  { id: "automation", label: "Automation", desc: "Ansible, CI/CD pipelines, and network automation" },
];

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("full-stack");
  const active = categories.find((category) => category.id === activeCategory) ?? categories[0];

  return (
    <section id="skills" className="border-t border-[#242424] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex items-baseline justify-between"><h2 className="text-sm font-medium text-white">Skills</h2><span className="font-mono text-[11px] text-neutral-600">01</span></div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 border-b border-[#242424] pb-4">
          {categories.map((category) => <button key={category.id} type="button" onClick={() => setActiveCategory(category.id)} className={activeCategory === category.id ? "text-xs text-[#b8f26d]" : "text-xs text-neutral-600 hover:text-neutral-300"}>{category.label}</button>)}
        </div>
        <p className="py-4 text-xs text-neutral-500">{active.desc}</p>
        <div className="grid gap-x-8 sm:grid-cols-2">
          {SKILLS_DATA[activeCategory].map((skill) => (
            <div key={skill.name} className="border-t border-[#242424] py-3">
              <div className="flex items-baseline justify-between gap-3"><span className="text-sm text-neutral-200">{skill.name}</span><span className="font-mono text-[10px] text-neutral-700">0{skill.level}/05</span></div>
              <p className="mt-1 text-xs leading-5 text-neutral-600">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
