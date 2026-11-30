import { useEffect, useState } from "react";
import type { Estado, Incidencia } from "./types";
import { obtener } from "./services/api";
import { Header, SearchBox, StatusMessage } from "./components/Layout";
import { IncidentCard } from "./components/IncidentCard";
import { IncidentForm } from "./components/IncidentForm";
export default function App() {
  const [items, I] = useState<Incidencia[]>([]);
  const [estado, S] = useState<Estado>("carga");
  const [error, E] = useState("");
  const [filtro, F] = useState("");
  const [ruta, R] = useState(window.location.hash || "#/incidencias");
  const [recarga, Q] = useState(0);
  useEffect(() => {
    const h = () => R(window.location.hash || "#/incidencias");
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  useEffect(() => {
    let active = true;
    S("carga");
    obtener()
      .then((d) => {
        if (active) {
          I(d);
          S(d.length ? "datos" : "vacio");
        }
      })
      .catch((x) => {
        if (active) {
          E((x as Error).message);
          S("error");
        }
      });
    return () => {
      active = false;
    };
  }, [recarga]);
  const results = items.filter((i) =>
    i.titulo.toLowerCase().includes(filtro.toLowerCase()),
  );
  const item = items.find((i) => String(i.id) === ruta.split("/")[2]);
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        {ruta === "#/nueva" ? (
          <IncidentForm
            onSave={(i) => {
              I([...items, i]);
              window.location.hash = "#/incidencias/" + i.id;
            }}
          />
        ) : estado === "carga" ? (
          <StatusMessage>Cargando incidencias...</StatusMessage>
        ) : estado === "error" ? (
          <>
            <p role="alert">{error}</p>
            <button onClick={() => Q(recarga + 1)}>Reintentar</button>
          </>
        ) : ruta.split("/").length === 3 ? (
          <section className="panel">
            {item ? (
              <>
                <h2>{item.titulo}</h2>
                <p>Prioridad {item.prioridad}</p>
                <p>{item.descripcion || "Sin descripción adicional."}</p>
              </>
            ) : (
              <h2>Incidencia no encontrada</h2>
            )}
          </section>
        ) : (
          <>
            <SearchBox value={filtro} onChange={F} />
            <StatusMessage>
              {results.length
                ? `${results.length} incidencias`
                : "No hay incidencias para mostrar."}
            </StatusMessage>
            <section className="grid">
              {results.map((item) => (
                <IncidentCard key={item.id} item={item} />
              ))}
            </section>
          </>
        )}
      </main>
      <footer>Datos ficticios · Miguel Angel Barajas</footer>
    </>
  );
}
