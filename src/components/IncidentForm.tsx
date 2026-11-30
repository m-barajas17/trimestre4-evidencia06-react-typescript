import { useState } from "react";
import type { Incidencia } from "../types";
import { guardar } from "../services/api";
export function IncidentForm({ onSave }: { onSave: (i: Incidencia) => void }) {
  const [titulo, T] = useState("");
  const [prioridad, P] = useState<Incidencia["prioridad"]>("media");
  const [descripcion, D] = useState("");
  const [error, E] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        try {
          onSave(guardar(titulo, prioridad, descripcion));
        } catch (x) {
          E((x as Error).message);
        }
      }}
      noValidate
    >
      <h2>Registrar incidencia</h2>
      <label htmlFor="titulo">Título</label>
      <input
        id="titulo"
        value={titulo}
        onChange={(e) => T(e.target.value)}
        aria-invalid={!!error}
        aria-describedby="error"
      />
      <p id="error" className="error" role="alert">
        {error}
      </p>
      <label htmlFor="prioridad">Prioridad</label>
      <select
        id="prioridad"
        value={prioridad}
        onChange={(e) => P(e.target.value as Incidencia["prioridad"])}
      >
        <option value="alta">Alta</option>
        <option value="media">Media</option>
        <option value="baja">Baja</option>
      </select>
      <label htmlFor="descripcion">Descripción</label>
      <textarea
        id="descripcion"
        value={descripcion}
        onChange={(e) => D(e.target.value)}
      />
      <button>Guardar incidencia</button>
    </form>
  );
}
