import type { Incidencia } from "../types";
export function IncidentCard({ item }: { item: Incidencia }) {
  return (
    <article className="card">
      <span className="badge">Prioridad {item.prioridad}</span>
      <h2>{item.titulo}</h2>
      <a href={"#/incidencias/" + item.id}>Ver detalle</a>
    </article>
  );
}
