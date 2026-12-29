import { ABOUT_CONTENT, EDUCATION_DATA } from "@/data/content";

export const About = () => {
  return (
    <section id="about" className="border-t border-[#242424] py-12 sm:py-14">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mb-6 flex items-baseline justify-between"><h2 className="text-lg font-medium text-white">About</h2><span className="font-mono text-xs text-neutral-600">04</span></div>
        <div className="grid gap-6 text-base leading-7 text-neutral-400 sm:grid-cols-[1.5fr_1fr]">
          <p>{ABOUT_CONTENT.description}</p>
          <dl className="border-t border-[#242424] text-sm">
            <div className="flex justify-between gap-4 border-b border-[#242424] py-2.5"><dt className="text-neutral-600">Based in</dt><dd className="text-right">{ABOUT_CONTENT.location}</dd></div>
            <div className="flex justify-between gap-4 border-b border-[#242424] py-2.5"><dt className="text-neutral-600">Focus</dt><dd className="text-right">Infrastructure</dd></div>
            <div className="flex justify-between gap-4 border-b border-[#242424] py-2.5"><dt className="text-neutral-600">Education</dt><dd className="text-right">BSc CSIT · {EDUCATION_DATA.period}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
};
