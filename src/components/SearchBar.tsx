interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative w-full max-w-xs">
      <svg
        className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-[0.9375rem] placeholder:text-slate-500 focus:border-transparent focus:outline-2 focus:outline-offset-1 focus:outline-blue-600"
        placeholder="Buscar por marca o modelo…"
        aria-label="Buscar productos"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
