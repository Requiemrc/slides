/* =====================================================================
   ✏️  TUS PRESENTACIONES
   Para agregar una nueva:
     1. Copia el archivo .html de la presentación a la carpeta presentaciones/
     2. Copia uno de los bloques { ... } de abajo, pégalo al inicio de la
        lista (separado por una coma) y cambia sus datos.
   Los textos con { es: "...", en: "..." } tienen versión en español e inglés.
   ===================================================================== */
const PRESENTACIONES = [
  {
    archivo: "presentaciones/presentacion-calidad-it4.html",
    proyecto: "KateToys",
    titulo: {
      es: "Evaluación final y certificación de calidad (IT4)",
      en: "Final evaluation and quality certification (IT4)"
    },
    descripcion: {
      es: "Auditoría de entregables con V&V, análisis de código con SonarQube en Docker (backend Node.js y frontend React) y pruebas funcionales, comparando las iteraciones IT2, IT3 e IT4 hasta el dictamen final.",
      en: "Deliverable audit with V&V, code analysis with SonarQube in Docker (Node.js backend and React frontend) and functional testing, comparing iterations IT2, IT3 and IT4 up to the final verdict."
    },
    lugar: "Universidad Ricardo Palma",
    periodo: "2026-2",
    herramienta: "HTML + Tailwind",
    diapositivas: 25,
    temas: ["V&V", "SonarQube", "Docker", "QA"],
    demo: false            // true = se muestra abajo, en "Plantillas de prueba"
  },
  {
    archivo: "presentaciones/demo-reveal.html",
    proyecto: "",
    titulo: { es: "Demo con Reveal.js", en: "Reveal.js demo" },
    descripcion: {
      es: "Plantilla de prueba: navegación en dos dimensiones, diapositivas en Markdown y resaltado de código.",
      en: "Test template: two-dimensional navigation, Markdown slides and code highlighting."
    },
    lugar: "",
    periodo: "",
    herramienta: "Reveal.js",
    diapositivas: 4,
    temas: [],
    demo: true
  },
  {
    archivo: "presentaciones/demo-marp.html",
    proyecto: "",
    titulo: { es: "Demo con Marp", en: "Marp demo" },
    descripcion: {
      es: "Plantilla de prueba: diapositivas escritas en Markdown y compiladas a un solo archivo HTML.",
      en: "Test template: slides written in Markdown and compiled into a single HTML file."
    },
    lugar: "",
    periodo: "",
    herramienta: "Marp",
    diapositivas: 3,
    temas: [],
    demo: true
  }
];
