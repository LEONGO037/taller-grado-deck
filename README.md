# DiscoveryAI · Defensa de Taller de Grado I

Presentación académica interactiva de Leonardo Delgado Medrano. React, Vite, Motion y SVG propios. Frontend estático sin backend, base de datos ni llamadas a proveedores de IA.

## Desarrollo

Requiere Node.js 22.12 o superior.

```sh
npm ci
npm run dev
```

La ruta local es `http://127.0.0.1:5173/taller-grado-deck/`.

```sh
npm test
npm run build
npm run preview
```

## Navegación

- **Presentación:** una sección por pantalla; botones Anterior/Siguiente, flechas izquierda/derecha, Page Up/Page Down o espacio. Home y End llevan al inicio y cierre.
- **Recorrido:** las 16 secciones en una página continua. La dirección se actualiza con la sección visible.
- **Índice:** acceso directo a cualquier sección.
- **F:** pantalla completa. El botón de pausa desactiva las animaciones. Se respeta la preferencia de movimiento reducido del sistema.
- **Ampliar:** abre los diagramas y maquetas con control de zoom; Escape cierra el diálogo.

Las rutas usan hash para funcionar al recargar en GitHub Pages. Ejemplos: `#/presentacion/problema`, `#/recorrido/arquitectura`. No hay cronómetros ni tiempos por pantalla.

## Contenido e interacciones

Las 16 secciones siguen `Defensa_Taller_Grado_I_Leonardo_Delgado_v3.pptx` y `Guion_defensa_Taller_I.md` del proyecto de tesis. El Ishikawa corresponde a la figura 1.1 del PDF entregado.

Los diagramas UML y C4 se reconstruyeron como SVG a partir de las relaciones y textos de los scripts originales. Las maquetas WF-04, WF-05 y WF-09 conservan la organización y los ejemplos del documento, adaptados al navegador.

Las acciones de las maquetas son ilustrativas y viven en memoria: seleccionar fuentes, filtrar, aprobar, rechazar, editar un título y simular la exportación. No se realiza extracción real ni se envían datos a Jira/Trello. Los ejemplos no constituyen evidencia de campo ni mediciones del proyecto.

## Publicación

El workflow `.github/workflows/deploy.yml` instala con `npm ci`, ejecuta pruebas de navegación y compila. En una PR verifica el proyecto; en `main` o mediante ejecución manual publica `dist` en GitHub Pages.

En el repositorio, **Settings → Pages → Source → GitHub Actions**. El entorno de despliegue es `github-pages`. La configuración de Vite usa la base `/taller-grado-deck/`.

URL prevista: https://leongo037.github.io/taller-grado-deck/

## Estructura

| Archivo | Responsabilidad |
|---|---|
| `src/App.jsx` | Las 16 secciones, navegación y ampliación |
| `src/graphics.jsx` | Ilustraciones SVG, Ishikawa, UML y C4 |
| `src/wireframes.jsx` | Maquetas interactivas |
| `src/routing.js` | Catálogo de secciones y rutas |
| `src/styles.css` | Paleta, composición y adaptación a pantalla |
| `tests/routing.test.mjs` | Rutas directas, límites y recuperación |

## Créditos

Contenido académico: Leonardo Delgado Medrano. Gráficos e ilustraciones implementados para esta presentación. Motion y React se distribuyen bajo sus licencias MIT; Vite bajo MIT. La fuente Manrope se carga desde Google Fonts, con respaldo local Segoe UI; Manrope usa SIL Open Font License.
