import { ABOUT_CONTENT } from "@/data/content";

export const Hero = () => {
  return (
    <section id="top" className="mx-auto max-w-3xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
      <p className="mb-4 font-mono text-xs text-[#b8f26d]">Hello, I&apos;m Sakchham.</p>
      <h1 className="text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl">Full-stack developer and systems engineer.</h1>
      <p className="mt-5 max-w-2xl text-sm leading-6 text-neutral-400">
        {ABOUT_CONTENT.subtitle}. I build practical web applications, self-hosted infrastructure, and automation tools from Kathmandu.
      </p>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-600">
        <span>React / Next.js</span><span>Linux / Docker</span><span>Networks / Automation</span>
      </div>
    </section>
  );
};
