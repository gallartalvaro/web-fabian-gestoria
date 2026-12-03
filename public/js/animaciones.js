/* ============================================================
   Animaciones con Motion — página de automatización
   ------------------------------------------------------------
   Esto no anima nada por su cuenta. Publica dos funciones en
   window.vtAnim y son los guiones de siempre (casos.js y
   automatizacion.js) los que las llaman, así:

       if (window.vtAnim) window.vtAnim.entrarPanel(panel);

   Está hecho a propósito con esa forma, y conviene no cambiarla:

   · Si este módulo no llega a cargarse —red que falla, navegador
     antiguo sin módulos, una extensión de por medio—, la web
     funciona igual. Las pestañas cambian, el catálogo se amplía;
     simplemente aparecen sin cascada. Nunca se queda nada
     invisible esperando a una animación que no va a venir, que es
     la avería clásica de meter una librería de animación en una
     web que ya funcionaba.

   · Solo se anima lo que el visitante provoca con un clic. Nada
     en la primera pintura de la página: así no hay parpadeo ni se
     retrasa lo que se ve al entrar, y Google no tiene nada que
     esperar.

   · Quien pide menos movimiento en su sistema no recibe ninguna:
     se comprueba abajo y las funciones se quedan en nada.

   Motion «mini» usa las animaciones nativas del navegador, que
   corren fuera del hilo principal. Por eso solo se tocan opacidad
   y desplazamiento: son las dos propiedades que el navegador
   anima sin rehacer la maquetación.

   Este archivo y motion-mini.js son módulos, pero se llaman .js y
   no .mjs a propósito: el .htaccess responde 404 a todo lo que
   acabe en .mjs (para no servir los archivos del repositorio que
   el gestor de git de Hostinger deja en el servidor), y el flujo
   de publicación solo le pone la versión a las rutas .css y .js.
   Con .mjs no se cargarían y, si se cargaran, quedarían cacheados
   para siempre. Lo que hace que sea un módulo es el
   type="module" de la etiqueta, no la extensión.
   ============================================================ */
import { animate } from "./motion-mini.js";

/* La variante «mini» solo trae animate() y animateSequence(): no
   incluye el ayudante stagger, que vive en el paquete grande. No
   merece la pena cargar el paquete grande por eso, porque un
   escalonado es una multiplicación: cada elemento arranca un poco
   más tarde que el anterior. Es lo que hace escalonar(). */
function escalonar(elementos, paso, arranque, propiedades, opciones) {
  var lista = [].slice.call(elementos);
  for (var i = 0; i < lista.length; i++) {
    var o = {};
    for (var k in opciones) if (Object.hasOwn(opciones, k)) o[k] = opciones[k];
    o.delay = (arranque || 0) + i * paso;
    animate(lista[i], propiedades, o);
  }
}

/* ---------- Menos movimiento, si así se pide ---------- */

var quietoParado = false;
try {
  var consulta = window.matchMedia("(prefers-reduced-motion: reduce)");
  quietoParado = consulta.matches;
  // Se puede cambiar sin recargar la página (en el móvil, al
  // activar el ahorro de batería, pasa).
  if (consulta.addEventListener) {
    consulta.addEventListener("change", function (e) {
      quietoParado = e.matches;
    });
  }
} catch (e) {
  /* Navegador sin matchMedia: se anima. */
}

/* ---------- Los dos movimientos ---------- */

// Al cambiar de pestaña. El panel entra entero y, dentro, los
// pasos del recorrido caen en cascada: es lo que hace que se note
// que son pasos de una secuencia y no una lista cualquiera.
function entrarPanel(panel) {
  if (quietoParado || !panel) return;

  animate(
    panel,
    { opacity: [0, 1], transform: ["translateY(8px)", "translateY(0px)"] },
    { duration: 0.28, ease: "ease-out" }
  );

  escalonar(
    panel.querySelectorAll(".flujo li"),
    0.055,
    0.1,
    { opacity: [0, 1], transform: ["translateX(-10px)", "translateX(0px)"] },
    { duration: 0.34, ease: "ease-out" }
  );

  escalonar(
    panel.querySelectorAll(".puesto > div"),
    0.05,
    0.22,
    { opacity: [0, 1] },
    { duration: 0.3, ease: "ease-out" }
  );
}

// Al pulsar «Ver los 68 casos». Solo entran con cascada las
// primeras; cincuenta y seis fichas escalonadas serían tres
// segundos de espera y un trabajo que el navegador no tiene por
// qué hacer. El resto ya están puestas cuando se llega a ellas.
var CUANTAS_EN_CASCADA = 14;

function entrarFichas(fichas) {
  if (quietoParado || !fichas || !fichas.length) return;
  escalonar(
    [].slice.call(fichas, 0, CUANTAS_EN_CASCADA),
    0.028,
    0,
    { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] },
    { duration: 0.32, ease: "ease-out" }
  );
}

window.vtAnim = { entrarPanel: entrarPanel, entrarFichas: entrarFichas };
