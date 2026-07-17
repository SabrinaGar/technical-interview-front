interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <input
      type="search"
      className="w-full max-w-xs rounded-lg border border-slate-300 px-3 py-2 text-[0.9375rem] focus:border-transparent focus:outline-2 focus:outline-offset-1 focus:outline-blue-600"
      placeholder="Buscar por marca o modelo…"
      aria-label="Buscar productos"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
