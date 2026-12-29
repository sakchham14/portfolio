import { EXPERIENCE_DATA } from "@/data/content";

export const Experience = () => {
  return (
    <section id="experience" className="border-t border-[#242424] py-12 sm:py-14">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-lg font-medium text-white">Experience</h2>
          <span className="font-mono text-xs text-neutral-600">01</span>
        </div>
        <div className="space-y-8">
          {EXPERIENCE_DATA.map((role) => (
            <article key={`${role.role}-${role.company}`} className="grid gap-4 border-t border-[#242424] pt-4 sm:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="text-base text-white">{role.role}</h3>
                <p className="mt-1 text-sm text-neutral-500">{role.company}</p>
                <p className="mt-1 text-sm text-neutral-700">{role.location} · {role.duration}</p>
              </div>
              <ul className="space-y-2 text-sm leading-6 text-neutral-500">
                {role.details.map((detail) => <li key={detail} className="pl-4 before:mr-2 before:text-[#b8f26d] before:content-['—']">{detail}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
