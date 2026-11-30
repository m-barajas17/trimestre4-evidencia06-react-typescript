import type { Incidencia } from "../types";
export const esIncidencia = (x: unknown): x is Incidencia => {
  if (!x || typeof x !== "object") return false;
  const d = x as Record<string, unknown>;
  return (
    typeof d.id === "number" &&
    typeof d.titulo === "string" &&
    typeof d.descripcion === "string" &&
    ["alta", "media", "baja"].includes(String(d.prioridad))
  );
};
export async function obtener(): Promise<Incidencia[]> {
  if (new URLSearchParams(window.location.search).get("error") === "1")
    throw new Error("Servicio no disponible. Intenta de nuevo.");
  const r = await fetch("/incidencias.json");
  if (!r.ok) throw new Error("No fue posible consultar incidencias.");
  const data: unknown = await r.json();
  if (!Array.isArray(data) || !data.every(esIncidencia))
    throw new Error("El servicio devolvió datos incompletos.");
  const raw: unknown = JSON.parse(
    localStorage.getItem("mesa-incidencias") || "[]",
  );
  if (!Array.isArray(raw) || !raw.every(esIncidencia))
    throw new Error("Los datos locales no tienen el formato esperado.");
  return [...data, ...raw];
}
export function guardar(
  titulo: string,
  prioridad: Incidencia["prioridad"],
  descripcion: string,
): Incidencia {
  if (titulo.trim().length < 5)
    throw new Error("Escribe un título de al menos 5 caracteres.");
  const item: Incidencia = {
    id: Date.now(),
    titulo: titulo.trim(),
    prioridad,
    descripcion: descripcion.trim(),
  };
  const raw: unknown = JSON.parse(
    localStorage.getItem("mesa-incidencias") || "[]",
  );
  if (!Array.isArray(raw) || !raw.every(esIncidencia))
    throw new Error("No se pudo recuperar el almacenamiento local.");
  localStorage.setItem("mesa-incidencias", JSON.stringify([...raw, item]));
  return item;
}
