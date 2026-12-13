export default function FilterBar() {
  return (
    <div className="flex w-full justify-center px-4 py-4">
      <div className="group relative w-full max-w-xl">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#777782] transition-colors group-focus-within:text-[#a1a1aa]"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>

        <input
          id="search"
          type="search"
          aria-label="Search tools"
          placeholder="Search tools or what they replace"
          className="h-14 w-full rounded-xl border border-[#2b2b32] bg-[#131316] pr-24 pl-11 text-sm transition-all outline-none placeholder:text-[#777782] hover:border-[#3a3a43] focus:border-[#4b4b56] focus:ring-2 focus:ring-[#2b2b32]"
        />

        <kbd className="pointer-events-none absolute top-1/2 right-3 flex -translate-y-1/2 items-center gap-1 rounded-md border border-[#34343c] bg-[#1b1b20] px-2 py-1 text-[10px] font-medium tracking-wide text-[#94949e] shadow-sm">
          <span>CTRL</span>
          <span className="text-[#5f5f69]">+</span>
          <span>K</span>
        </kbd>
      </div>
    </div>
  )
}
