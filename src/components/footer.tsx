import { ABOUT_CONTENT } from "@/data/content";

export const Footer = () => {
  return (
    <footer id="contact" className="border-t border-[#242424] py-12 sm:py-14">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mb-6 flex items-baseline justify-between"><h2 className="text-lg font-medium text-white">Contact</h2><span className="font-mono text-xs text-neutral-600">04</span></div>
        <div className="flex flex-col gap-3 border-t border-[#242424] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-neutral-400">Have a problem worth solving?</p>
          <a href={"mailto:" + ABOUT_CONTENT.email} className="text-base text-[#b8f26d] hover:text-white">{ABOUT_CONTENT.email} ↗</a>
        </div>
        <div className="mt-12 flex flex-col gap-4 text-xs text-neutral-700 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Sakchham Maharjan</span>
          <div className="flex gap-4"><a href={ABOUT_CONTENT.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a><a href={ABOUT_CONTENT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a></div>
        </div>
      </div>
    </footer>
  );
};
