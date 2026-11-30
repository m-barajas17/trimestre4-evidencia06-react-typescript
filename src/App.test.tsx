import { render, screen, fireEvent } from "@testing-library/react";
import { vi, beforeEach, it, expect } from "vitest";
import App from "./App";
import { guardar, obtener } from "./services/api";
const items = [
  {
    id: 1,
    titulo: "Error de acceso",
    prioridad: "alta",
    descripcion: "Descripción ficticia",
  },
];
beforeEach(() => {
  localStorage.clear();
  window.location.hash = "#/incidencias";
  window.history.replaceState({}, "", "/");
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, json: async () => items }),
  );
});
it("carga y filtra incidencias", async () => {
  render(<App />);
  expect(await screen.findByText("Error de acceso")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Filtrar por título"), {
    target: { value: "no existe" },
  });
  expect(
    screen.getByText("No hay incidencias para mostrar."),
  ).toBeInTheDocument();
});
it("rechaza titulo corto sin guardar", () => {
  expect(() => guardar("ab", "media", "")).toThrow("al menos 5");
  expect(localStorage.getItem("mesa-incidencias")).toBeNull();
});
it("guarda y recupera una solicitud simulada", async () => {
  guardar("Solicitud válida", "media", "detalle");
  expect((await obtener()).length).toBe(2);
});
it("muestra error recuperable de red", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Sin conexión")));
  render(<App />);
  expect(await screen.findByRole("alert")).toHaveTextContent("Sin conexión");
  expect(screen.getByText("Reintentar")).toBeInTheDocument();
});
it("rechaza una respuesta incompleta", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, json: async () => [{ id: 1 }] }),
  );
  await expect(obtener()).rejects.toThrow("incompletos");
});
it("muestra el detalle por id", async () => {
  window.location.hash = "#/incidencias/1";
  render(<App />);
  expect(await screen.findByText("Descripción ficticia")).toBeInTheDocument();
});
