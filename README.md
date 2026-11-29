# Evidencia 06 · Laboratorio React y TypeScript

Miguel Barajas · ADSO · Cuarto trimestre.

Aplicación de incidencias con lista, detalle, filtro, formulario y seis componentes reutilizables. Se conserva el contenido funcional del material de referencia adjunto y se adapta su presentación. Los datos son ficticios.

## Ejecutar

Node.js 24 o posterior. Ejecutar `npm ci --ignore-scripts`, `npm run dev`, `npm run build`, `npm test` y `npm run typecheck`.

Rutas: `#/incidencias`, `#/incidencias/:id` y `#/nueva`. El GET usa `public/incidencias.json`; las altas se guardan en localStorage. Abrir `?error=1#/incidencias` para observar el fallo simulado y el botón Reintentar. No hay una API de producción.

## Comprobaciones

Cuatro pruebas de componentes cubren validación, carga y filtro, error de servicio y guardado. GitHub Actions ejecuta instalación, tipos, compilación y pruebas en cada cambio. Los resultados remotos se consultan en Actions; no deben confundirse con los registros originales del ejemplo.

## Referencias

Guía de aprendizaje adjunta de cuarto trimestre, evidencia 6, y laboratorio recibido como material de referencia. Los aportes de esta adaptación incluyen presentación visual, empaquetado y comprobaciones registradas durante la preparación.
