// =============================================
// main.js — JavaScript del portafolio de Eber Ruiz Zamora
// =============================================

console.log("main.js conectado correctamente");

// ===== Datos de los proyectos =====
// Un array de objetos: cada { } es un proyecto (como una fila de Excel)
// Para agregar un proyecto nuevo, se copia una ficha y se cambian sus datos.
const proyectos = [
  {
    titulo: "Mi portafolio web",
    descripcion:
      "Sitio personal para mostrar mi perfil, mi experiencia y mis proyectos en un solo lugar, accesible desde cualquier dispositivo.",
    herramientas: "HTML, CSS, JavaScript, Git y GitHub Pages",
    estado: "Publicado en diciembre de 2026",
    categoria: "Web",
    enlace: "https://github.com/Eber-Ruiz-Zamora/eber-ruiz-zamora.github.io",
  },
  {
    titulo: "Indicadores de salud pública de Bolívar",
    descripcion:
      "Tablero para hacer seguimiento a indicadores de salud pública del departamento con datos abiertos, a partir de mi experiencia como analista en la Secretaría de Salud.",
    herramientas: "MySQL, SQL, Power Query y Power BI",
    estado: "En construcción (enero de 2027)",
    categoria: "Power BI",
    enlace: "https://github.com/Eber-Ruiz-Zamora",
  },
  {
    titulo: "App de inventario farmacéutico",
    descripcion:
      "Aplicación de escritorio para controlar existencias y fechas de vencimiento de medicamentos, y así evitar pérdidas y faltantes.",
    herramientas: "Python, Tkinter, MySQL y pandas",
    estado: "En construcción (febrero de 2027)",
    categoria: "Python",
    enlace: "https://github.com/Eber-Ruiz-Zamora",
  },
];

// ===== Tarjetas de proyectos (se crean solas desde la lista) =====
// Busca el contenedor vacío de index.html donde van las tarjetas
const listaProyectos = document.querySelector("#lista-proyectos");

// Plantilla: recibe UNA ficha y devuelve el HTML de SU tarjeta
function crearTarjeta(proyecto) {
  return `
    <article>
      <h3>${proyecto.titulo}</h3>
      <p>${proyecto.descripcion}</p>
      <ul>
        <li><strong>Herramientas:</strong> ${proyecto.herramientas}</li>
        <li><strong>Estado:</strong> ${proyecto.estado}</li>
        <li><a href="${proyecto.enlace}" target="_blank">Ver en GitHub</a></li>
      </ul>
    </article>
  `;
}

// Dibuja SOLO las tarjetas de una categoría ("Todos" = todas)
function mostrarProyectos(categoria) {
  listaProyectos.innerHTML = ""; // vacía la caja antes de dibujar
  for (const proyecto of proyectos) {
    if (categoria === "Todos" || proyecto.categoria === categoria) {
      listaProyectos.innerHTML += crearTarjeta(proyecto);
    }
  }
}

// Solo en las páginas que tienen el contenedor (index.html sí, cv.html no)
if (listaProyectos) {
  mostrarProyectos("Todos"); // al cargar, se ven todos

  // Cada botón de filtro, al hacer clic, se marca como activo y filtra
  const botonesFiltro = document.querySelectorAll(".filtro");
  for (const boton of botonesFiltro) {
    boton.addEventListener("click", function () {
      for (const otro of botonesFiltro) {
        otro.classList.remove("activo");
      }
      boton.classList.add("activo");
      mostrarProyectos(boton.dataset.categoria);
    });
  }
}

// ===== Año automático en el pie de página =====
// Busca el span con id "anio" y le pone el año actual
const anioActual = new Date().getFullYear();
document.querySelector("#anio").textContent = anioActual;

// ===== Menú hamburguesa (celular) =====
const botonMenu = document.querySelector(".menu-boton");
const menu = document.querySelector("nav");

botonMenu.addEventListener("click", function () {
  // Pone o quita la clase "abierto" (como un interruptor)
  menu.classList.toggle("abierto");

  // Cambia el símbolo del botón según el estado del menú
  if (menu.classList.contains("abierto")) {
    botonMenu.textContent = "✕";
    botonMenu.setAttribute("aria-expanded", "true");
  } else {
    botonMenu.textContent = "☰";
    botonMenu.setAttribute("aria-expanded", "false");
  }
});

// Cierra el menú cuando se toca una de sus opciones
const enlacesMenu = document.querySelectorAll("nav a");

for (const enlace of enlacesMenu) {
  enlace.addEventListener("click", function () {
    menu.classList.remove("abierto");
    botonMenu.textContent = "☰";
    botonMenu.setAttribute("aria-expanded", "false");
  });
}
