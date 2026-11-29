import { useState } from "react"; import type { NuevaIncidencia } from "../types";
export function IncidentForm({onSave}:{onSave:(input:NuevaIncidencia)=>void}) {
  const [title,setTitle] = useState(""); const [priority,setPriority] = useState<NuevaIncidencia["prioridad"]>("media"); const [error,setError] = useState("");
  return <section><h1>Nueva incidencia</h1><form onSubmit={event=>{event.preventDefault(); if(title.trim().length<5){setError("Escriba al menos cinco caracteres.");return;} setError("");onSave({titulo:title,prioridad:priority});}}>
    <label htmlFor="titulo">Título</label><input id="titulo" value={title} onChange={e=>setTitle(e.target.value)} aria-invalid={Boolean(error)} aria-describedby="titulo-error"/>
    <p id="titulo-error" role="alert">{error}</p><label htmlFor="prioridad">Prioridad</label><select id="prioridad" value={priority} onChange={e=>setPriority(e.target.value as NuevaIncidencia["prioridad"])}><option>alta</option><option>media</option><option>baja</option></select>
    <button type="submit">Guardar</button></form></section>;
}