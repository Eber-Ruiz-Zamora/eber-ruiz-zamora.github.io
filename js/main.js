// =============================================
// main.js — JavaScript del portafolio de Eber Ruiz Zamora
// Lo usan index.html y cv.html. Cada bloque revisa primero
// si la página tiene lo que necesita (con if), para no dar error.
// =============================================

console.log("main.js conectado correctamente");

// ===== 1. Datos de los proyectos =====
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
    // Proyecto 2 (diciembre de 2026): reemplaza a la ficha "en construcción" de salud pública
    titulo: "Dengue en Bolívar 2024–2025",
    descripcion:
      "Dashboard que muestra dónde, cuándo y a quién afecta más el dengue en Bolívar: tasa por 100.000 habitantes por municipio, curva epidémica por semana y riesgo por grupo de edad, con datos del SIVIGILA y del DANE.",
    herramientas: "Power Query, MySQL (vistas y procedimientos), Power BI y DAX",
    estado: "Publicado en diciembre de 2026",
    categoria: "Power BI",
    enlace: "https://github.com/Eber-Ruiz-Zamora/dengue-bolivar-sql-powerbi",
    // Campos opcionales: solo los tienen los proyectos con imagen o con un segundo enlace
    imagen: "assets/img/dashboard-dengue.png",
    textoImagen: "Dashboard de dengue en Bolívar con tarjetas, ranking de municipios, curva por semana y tasa por edad",
    enlace2: "https://github.com/Eber-Ruiz-Zamora/dengue-bolivar-sql-powerbi/blob/main/docs/dashboard-dengue-bolivar.pdf",
    textoEnlace2: "Ver dashboard (PDF)",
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

// ===== 2. Tarjetas de proyectos (se crean solas desde la lista) =====
// Busca el contenedor vacío de index.html donde van las tarjetas
const listaProyectos = document.querySelector("#lista-proyectos");

// Plantilla: recibe UNA ficha y devuelve el HTML de SU tarjeta.
// Las comillas invertidas permiten varias líneas y meter datos con ${ }
function crearTarjeta(proyecto) {
  // Imagen: solo si la ficha tiene el campo "imagen"; si no, queda vacío ("")
  // loading="lazy" = la imagen se carga cuando el visitante baja hasta ella
  let imagenHTML = "";
  if (proyecto.imagen) {
    imagenHTML = `<img src="${proyecto.imagen}" alt="${proyecto.textoImagen}" loading="lazy" />`;
  }

  // Segundo enlace (por ejemplo, el PDF del dashboard): solo si la ficha lo tiene
  let enlace2HTML = "";
  if (proyecto.enlace2) {
    enlace2HTML = ` | <a href="${proyecto.enlace2}" target="_blank" rel="noopener noreferrer">${proyecto.textoEnlace2}</a>`;
  }

  return `
    <article>
      ${imagenHTML}
      <h3>${proyecto.titulo}</h3>
      <p>${proyecto.descripcion}</p>
      <ul>
        <li><strong>Herramientas:</strong> ${proyecto.herramientas}</li>
        <li><strong>Estado:</strong> ${proyecto.estado}</li>
        <li><a href="${proyecto.enlace}" target="_blank" rel="noopener noreferrer">Ver en GitHub</a>${enlace2HTML}</li>
      </ul>
    </article>
  `;
}

// Dibuja SOLO las tarjetas de una categoría ("Todos" = todas)
function mostrarProyectos(categoria) {
  listaProyectos.innerHTML = ""; // vacía la caja antes de dibujar
  for (const proyecto of proyectos) {
    // || significa "o": basta con que una de las dos condiciones se cumpla
    if (categoria === "Todos" || proyecto.categoria === categoria) {
      listaProyectos.innerHTML += crearTarjeta(proyecto);
    }
  }
}

// ===== 3. Filtros =====
// Solo en las páginas que tienen el contenedor (index.html sí, cv.html no)
if (listaProyectos) {
  mostrarProyectos("Todos"); // al cargar, se ven todos

  // Cada botón de filtro, al hacer clic, se marca como activo y filtra
  const botonesFiltro = document.querySelectorAll(".filtro");
  for (const boton of botonesFiltro) {
    boton.addEventListener("click", function () {
      // 1) despinta todos los botones
      for (const otro of botonesFiltro) {
        otro.classList.remove("activo");
      }
      // 2) pinta el botón elegido
      boton.classList.add("activo");
      // 3) dibuja las tarjetas de su categoría (lee el data-categoria del botón)
      mostrarProyectos(boton.dataset.categoria);
    });
  }
}

// ===== 4. Año automático en el pie de página =====
// Busca el span con id "anio" y le pone el año actual
const spanAnio = document.querySelector("#anio");
if (spanAnio) {
  spanAnio.textContent = new Date().getFullYear();
}

// ===== 5. Menú hamburguesa (celular) =====
const botonMenu = document.querySelector(".menu-boton");
const menu = document.querySelector("nav");

if (botonMenu) {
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
}

// ===== 6. Formulario de contacto =====
// Al enviar, manda los datos a FormSubmit, que los reenvía a ruzae1@gmail.com.
// No necesita servidor propio ni que el visitante tenga un programa de correo.
const formContacto = document.querySelector("#form-contacto");
const formEstado = document.querySelector("#form-estado");

if (formContacto) {
  // async = esta función tiene que ESPERAR una respuesta de internet
  formContacto.addEventListener("submit", async function (evento) {
    evento.preventDefault(); // evita que la página se recargue

    // .value = lo que el visitante escribió; .trim() quita espacios sobrantes
    const nombre = document.querySelector("#nombre").value.trim();
    const correo = document.querySelector("#correo").value.trim();
    const mensaje = document.querySelector("#mensaje").value.trim();

    formEstado.textContent = "Enviando mensaje... (puede tardar unos segundos)";

    // try / catch = "intenta enviar; si falla internet, avisa sin romper la página"
    // Límite de espera: si FormSubmit no responde en 15 segundos, se cancela.
    // AbortController = un "botón de cancelar" para el fetch.
    const cancelador = new AbortController();
    const temporizador = setTimeout(function () {
      cancelador.abort(); // pasados 30 000 milisegundos (30 s), cancela el envío
    }, 30000);

    try {
      // fetch = enviar datos a otra página de internet.
      // await = esperar la respuesta antes de seguir
      const respuesta = await fetch(
        "https://formsubmit.co/ajax/8ba69ffa96859d7de63cf8f29b613604",
        {
          method: "POST", // POST = enviar datos
          signal: cancelador.signal, // conecta el fetch con el "botón de cancelar"
          headers: {
            "Content-Type": "application/json", // los datos van en formato JSON
            Accept: "application/json", // la respuesta también
          },
          // JSON.stringify convierte la ficha en texto para enviarla
          body: JSON.stringify({
            _subject: "Nuevo mensaje desde tu portafolio", // asunto del correo
            _template: "table", // el correo llega como una tabla ordenada
            name: nombre,
            email: correo, // así puedes responderle directo al visitante
            message: mensaje,
          }),
        },
      );

      if (respuesta.ok) {
        // ok = el envío salió bien
        formEstado.textContent =
          "¡Gracias, " +
          nombre +
          "! Tu mensaje fue enviado. Te responderé pronto.";
        formContacto.reset(); // limpia los campos
      } else {
        formEstado.textContent =
          "No se pudo enviar. Escríbeme directamente a ruzae1@gmail.com.";
      }
    } catch (error) {
      // Entra aquí si no hay internet o si se cumplieron los 15 segundos
      if (error.name === "AbortError") {
        // AbortError = lo canceló el temporizador
        formEstado.textContent =
          "El envío está tardando demasiado. Escríbeme directamente a ruzae1@gmail.com.";
      } else {
        formEstado.textContent =
          "No se pudo enviar. Revisa tu conexión o escríbeme a ruzae1@gmail.com.";
      }
    } finally {
      // finally = se ejecuta SIEMPRE, salga bien o mal: apaga el temporizador
      clearTimeout(temporizador);
    }
  });
}

// ===== 7. Modo oscuro =====
// Pone o quita la clase "oscuro" en el body; el CSS cambia los colores.
// La elección se guarda en el navegador (localStorage) para la próxima visita.
const botonModo = document.querySelector(".modo-boton");

// Aplica el modo: true = oscuro, false = claro
function aplicarModo(oscuro) {
  if (oscuro) {
    document.body.classList.add("oscuro");
  } else {
    document.body.classList.remove("oscuro");
  }

  // El ícono muestra a qué modo se CAMBIA al hacer clic
  if (botonModo) {
    if (oscuro) {
      botonModo.textContent = "☀️";
      botonModo.setAttribute("aria-label", "Activar modo claro");
    } else {
      botonModo.textContent = "🌙";
      botonModo.setAttribute("aria-label", "Activar modo oscuro");
    }
  }
}

// Guarda la elección en el navegador.
// try / catch = "intenta; si el navegador no deja guardar, no pasa nada"
function guardarModo(valor) {
  try {
    localStorage.setItem("modo", valor);
  } catch (error) {
    // sin permiso para guardar: el modo solo dura mientras la página esté abierta
  }
}

// Al cargar la página: lee lo que se guardó la última vez
let modoGuardado = null;
try {
  modoGuardado = localStorage.getItem("modo");
} catch (error) {
  modoGuardado = null;
}
aplicarModo(modoGuardado === "oscuro");

// Al hacer clic en el botón: cambia al modo contrario y lo guarda
if (botonModo) {
  botonModo.addEventListener("click", function () {
    if (document.body.classList.contains("oscuro")) {
      aplicarModo(false);
      guardarModo("claro");
    } else {
      aplicarModo(true);
      guardarModo("oscuro");
    }
  });
}
