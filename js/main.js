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
  },
  {
    titulo: "Indicadores de salud pública de Bolívar",
    descripcion:
      "Tablero para hacer seguimiento a indicadores de salud pública del departamento con datos abiertos, a partir de mi experiencia como analista en la Secretaría de Salud.",
    herramientas: "MySQL, SQL, Power Query y Power BI",
    estado: "En construcción (enero de 2027)",
    categoria: "Power BI",
  },
  {
    titulo: "App de inventario farmacéutico",
    descripcion:
      "Aplicación de escritorio para controlar existencias y fechas de vencimiento de medicamentos, y así evitar pérdidas y faltantes.",
    herramientas: "Python, Tkinter, MySQL y pandas",
    estado: "En construcción (febrero de 2027)",
    categoria: "Python",
  },
];

// ===== Revisión en la consola =====
console.table(proyectos);

for (let i = 0; i < proyectos.length; i = i + 1) {
  console.log(proyectos[i].titulo + " → " + proyectos[i].estado);
}

// ===== Año automático en el pie de página =====
// Busca el <span id="anio"> y le pone el año actual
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

for (let i = 0; i < enlacesMenu.length; i = i + 1) {
  enlacesMenu[i].addEventListener("click", function () {
    menu.classList.remove("abierto");
    botonMenu.textContent = "☰";
    botonMenu.setAttribute("aria-expanded", "false");
  });
}
