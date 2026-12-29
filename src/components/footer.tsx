import { ABOUT_CONTENT } from "@/data/content";

export const Footer = () => {
  return (
    <footer id="contact" className="border-t border-[#242424] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex items-baseline justify-between"><h2 className="text-sm font-medium text-white">Contact</h2><span className="font-mono text-[11px] text-neutral-600">04</span></div>
        <div className="flex flex-col gap-3 border-t border-[#242424] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-neutral-400">Have a problem worth solving?</p>
          <a href={"mailto:" + ABOUT_CONTENT.email} className="text-sm text-[#b8f26d] hover:text-white">{ABOUT_CONTENT.email} ↗</a>
        </div>
        <div className="mt-12 flex justify-between text-[11px] text-neutral-700">
          <span>© {new Date().getFullYear()} Sakchham Maharjan</span>
          <div className="flex gap-4"><a href={ABOUT_CONTENT.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a><a href={ABOUT_CONTENT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a></div>
        </div>
      </div>
    </footer>
  );
};
