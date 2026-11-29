import { useEffect, useState } from "react";
import type { Incidencia, EstadoCarga, NuevaIncidencia } from "./types";
import { listarIncidencias, guardarIncidencia } from "./services/api";
import { Header } from "./components/Header";
import { Navigation } from "./components/Navigation";
import { SearchBox } from "./components/SearchBox";
import { IncidentCard } from "./components/IncidentCard";
import { StatusMessage } from "./components/StatusMessage";
import { IncidentForm } from "./components/IncidentForm";
import "./styles.css";

export default function App() {
  const [route, setRoute] = useState(location.hash || "#/incidencias");
  const [data, setData] = useState<Incidencia[]>([]);
  const [status, setStatus] = useState<EstadoCarga>("idle");
  const [query, setQuery] = useState("");
  useEffect(() => { const sync = () => setRoute(location.hash || "#/incidencias"); window.addEventListener("hashchange", sync); return () => window.removeEventListener("hashchange", sync); }, []);
  async function load() { setStatus("loading"); try { setData(await listarIncidencias()); setStatus("success"); } catch { setStatus("error"); } }
  useEffect(() => { void load(); }, []);
  function add(input: NuevaIncidencia) { const created = guardarIncidencia(input); setData(items => [...items, created]); location.hash = `#/incidencias/${created.id}`; }
  const shown = data.filter(item => item.titulo.toLowerCase().includes(query.toLowerCase()));
  const id = Number(route.split("/")[2]);
  const selected = Number.isFinite(id) ? data.find(item => item.id === id) : undefined;
  return <><Header/><Navigation/><main id="contenido">
    {route === "#/nueva" ? <IncidentForm onSave={add}/> : route.startsWith("#/incidencias/") ?
      <section><h1>Detalle de incidencia</h1>{selected ? <IncidentCard item={selected}/> : <StatusMessage text="No se encontró la incidencia."/>}</section> :
      <section><h1>Incidencias</h1><SearchBox value={query} onChange={setQuery}/>
        {status === "loading" && <StatusMessage text="Cargando incidencias..."/>}
        {status === "error" && <div role="alert"><p>No se pudieron cargar los datos.</p><button onClick={() => void load()}>Reintentar</button></div>}
        {status === "success" && (shown.length ? shown.map(item => <IncidentCard key={item.id} item={item}/>) : <StatusMessage text="No hay incidencias para mostrar."/>)}
      </section>}</main></>;
}
