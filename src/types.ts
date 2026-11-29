export type Incidencia = { id: number; titulo: string; estado: string; prioridad: "alta" | "media" | "baja" };
export type EstadoCarga = "idle" | "loading" | "success" | "error";
export type NuevaIncidencia = Pick<Incidencia, "titulo" | "prioridad">;
