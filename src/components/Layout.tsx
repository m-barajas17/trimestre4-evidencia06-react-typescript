import type { ReactNode } from "react";
export function Header() {
  return (
    <header>
      <p>LABORATORIO REACT + TYPESCRIPT</p>
      <h1>Mesa de incidencias</h1>
      <Navigation />
    </header>
  );
}
export function Navigation() {
  return (
    <nav aria-label="Principal">
      <a href="#/incidencias">Incidencias</a>
      <a href="#/nueva">Nueva incidencia</a>
    </nav>
  );
}
export function SearchBox({
  value,
  onChange,
}: {
  value: string;
  onChange: (s: string) => void;
}) {
  return (
    <div>
      <label htmlFor="filtro">Filtrar por título</label>
      <input
        id="filtro"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
export function StatusMessage({ children }: { children: ReactNode }) {
  return <p role="status">{children}</p>;
}
