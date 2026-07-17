import './SearchBar.css'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <input
      type="search"
      className="search-bar"
      placeholder="Buscar por marca o modelo…"
      aria-label="Buscar productos"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
