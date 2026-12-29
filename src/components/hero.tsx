import { ABOUT_CONTENT } from "@/data/content";

export const Hero = () => {
  return (
    <section id="top" className="mx-auto max-w-3xl px-5 pb-16 pt-16 sm:px-8 sm:pt-20">
      <p className="mb-5 font-mono text-sm text-[#b8f26d]">Hello, I&apos;m Sakchham.</p>
      <h1 className="text-3xl font-medium tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">Full-stack developer and systems engineer.</h1>
      <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-400">
        {ABOUT_CONTENT.subtitle}. I build practical web applications, self-hosted infrastructure, and automation tools from Kathmandu.
      </p>
      <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-neutral-600">
        <span>React / Next.js</span><span>Linux / Docker</span><span>Networks / Automation</span>
      </div>
    </section>
  );
};
