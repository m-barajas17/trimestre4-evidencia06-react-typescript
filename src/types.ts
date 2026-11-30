export type Incidencia = {
  id: number;
  titulo: string;
  prioridad: "alta" | "media" | "baja";
  descripcion: string;
};
export type Estado = "carga" | "datos" | "vacio" | "error";
