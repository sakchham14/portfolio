"use client";

import { useState } from "react";
import { SKILLS_DATA, SkillCategory } from "@/data/content";

const categories: { id: SkillCategory; label: string; desc: string }[] = [
  { id: "systems", label: "Systems", desc: "Linux administration, storage, web services, and virtualization" },
  { id: "networking", label: "Networking", desc: "Networks, monitoring, datacenter hardware, and secure access" },
  { id: "automation", label: "Automation", desc: "Python, Bash, Git, reporting, and security hardening" },
];

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("systems");
  const active = categories.find((category) => category.id === activeCategory) ?? categories[0];

  return (
    <section id="skills" className="border-t border-[#242424] py-12 sm:py-14">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mb-6 flex items-baseline justify-between"><h2 className="text-lg font-medium text-white">Skills</h2><span className="font-mono text-xs text-neutral-600">02</span></div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 border-b border-[#242424] pb-4">
          {categories.map((category) => <button key={category.id} type="button" onClick={() => setActiveCategory(category.id)} className={activeCategory === category.id ? "text-sm text-[#b8f26d]" : "text-sm text-neutral-600 hover:text-neutral-300"}>{category.label}</button>)}
        </div>
        <p className="py-5 text-sm text-neutral-500">{active.desc}</p>
        <div className="grid gap-x-8 sm:grid-cols-2">
          {SKILLS_DATA[activeCategory].map((skill) => (
            <div key={skill.name} className="border-t border-[#242424] py-4">
              <div className="flex items-baseline justify-between gap-3"><span className="text-base text-neutral-200">{skill.name}</span><span className="font-mono text-xs text-neutral-700">0{skill.level}/05</span></div>
              <p className="mt-1 text-sm leading-6 text-neutral-600">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
