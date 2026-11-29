import type { Incidencia, NuevaIncidencia } from "../types";
const storageKey = "adso-incidencias-demo";
export async function listarIncidencias(): Promise<Incidencia[]> {
  if (location.search.includes("error=1")) throw new Error("Fallo simulado del servicio");
  const response = await fetch("/incidencias.json");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const seed = (await response.json()) as Incidencia[];
  const stored = JSON.parse(localStorage.getItem(storageKey) || "[]") as Incidencia[];
  return [...seed, ...stored];
}
export function guardarIncidencia(item: NuevaIncidencia): Incidencia {
  const stored = JSON.parse(localStorage.getItem(storageKey) || "[]") as Incidencia[];
  const created: Incidencia = { id: Date.now(), titulo: item.titulo.trim(), prioridad: item.prioridad, estado: "abierta" };
  localStorage.setItem(storageKey, JSON.stringify([...stored, created]));
  return created;
}
