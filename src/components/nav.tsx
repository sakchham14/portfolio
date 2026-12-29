"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const FloatingNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-[#242424]">
      <nav className="mx-auto flex min-h-16 max-w-3xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <a href="#top" className="font-mono text-sm text-white hover:text-[#b8f26d]">sakchham.dev</a>
        <div className="hidden items-center gap-5 sm:flex">
          {NAV_ITEMS.map((item) => <a key={item.label} href={item.href} className="text-sm text-neutral-500 transition-colors hover:text-white">{item.label}</a>)}
          <a href="https://github.com/sakchham14" target="_blank" rel="noopener noreferrer" className="text-sm text-neutral-500 transition-colors hover:text-[#b8f26d]">GitHub ↗</a>
        </div>
        <button type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={open} className="p-1 text-neutral-500 hover:text-white sm:hidden">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-[#242424] px-5 py-4 sm:hidden">
          <div className="mx-auto flex max-w-3xl flex-wrap gap-x-5 gap-y-3">
            {NAV_ITEMS.map((item) => <a key={item.label} href={item.href} onClick={() => setOpen(false)} className="text-sm text-neutral-400 hover:text-white">{item.label}</a>)}
            <a href="https://github.com/sakchham14" target="_blank" rel="noopener noreferrer" className="text-sm text-neutral-400 hover:text-[#b8f26d]">GitHub ↗</a>
          </div>
        </div>
      )}
    </header>
  );
};
