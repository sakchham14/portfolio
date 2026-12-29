import { ABOUT_CONTENT } from "@/data/content";

export const About = () => {
  return (
    <section id="about" className="border-t border-[#242424] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex items-baseline justify-between"><h2 className="text-sm font-medium text-white">About</h2><span className="font-mono text-[11px] text-neutral-600">03</span></div>
        <div className="grid gap-6 text-sm leading-6 text-neutral-400 sm:grid-cols-[1.5fr_1fr]">
          <p>{ABOUT_CONTENT.description}</p>
          <dl className="border-t border-[#242424] text-xs">
            <div className="flex justify-between border-b border-[#242424] py-2.5"><dt className="text-neutral-600">Based in</dt><dd>{ABOUT_CONTENT.location}</dd></div>
            <div className="flex justify-between border-b border-[#242424] py-2.5"><dt className="text-neutral-600">Focus</dt><dd>Systems &amp; web</dd></div>
            <div className="flex justify-between border-b border-[#242424] py-2.5"><dt className="text-neutral-600">Education</dt><dd>BSc CSIT</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
};
