// ============================================================
// Valentramites — Consentimiento y privacidad
// ------------------------------------------------------------
// Este guion decide si la web mide o no mide, y es el único que
// puede decidirlo. Tiene que cargarse ANTES que visitas.js.
//
// Regla de la casa, que es también el artículo 22.2 de la LSSI:
// hasta que el visitante elige, no se guarda nada en su navegador
// ni se envía nada a ningún servidor. Ni la página vista. El panel
// no tapa la web —se puede leer entera sin tocarlo— pero mientras
// no haya respuesta, la visita no existe para nosotros.
//
// Dos botones y del mismo tamaño: «Aceptar todas» y «Solo las
// necesarias». No es un detalle de diseño; la AEPD exige que
// rechazar cueste exactamente lo mismo que aceptar, y un botón
// gris y pequeño al lado de uno grande y azul ya ha costado
// multas. Si alguien cambia estos estilos, que lo tenga presente.
// ============================================================
(function () {
  "use strict";

  var CLAVE = "vt-privacidad";
  var ID = "vt-id";
  var PERFIL = "vt-perfil";
  var MESES = 12;

  /* ---------- Lo que se guarda ---------- */

  function guardado(clave) {
    try {
      var crudo = localStorage.getItem(clave);
      return crudo ? JSON.parse(crudo) : null;
    } catch (e) {
      return null;
    }
  }

  function escribir(clave, valor) {
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
    } catch (e) {
      /* Navegación privada o almacenamiento lleno: la elección
         vale para esta visita y se volverá a preguntar. */
    }
  }

  function borrar(clave) {
    try {
      localStorage.removeItem(clave);
    } catch (e) {
      /* nada que borrar */
    }
  }

  function leer() {
    var dato = guardado(CLAVE);
    if (!dato || typeof dato.medir !== "boolean") return null;
    // Caduca al año: pasado ese tiempo se vuelve a preguntar, que
    // es lo que exige un consentimiento que siga siendo válido.
    var limite = new Date(dato.fecha);
    limite.setMonth(limite.getMonth() + MESES);
    if (isNaN(limite.getTime()) || Date.now() > limite.getTime()) {
      olvidar();
      return null;
    }
    return dato;
  }

  function olvidar() {
    borrar(CLAVE);
    borrar(ID);
    borrar(PERFIL);
  }

  function noRastrear() {
    var nav = window.navigator || {};
    return nav.doNotTrack === "1" || window.doNotTrack === "1" || nav.msDoNotTrack === "1";
  }

  /* ---------- El identificador y el perfil ---------- */
  // Un número aleatorio, no derivado de nada suyo: no sale de su
  // IP, ni de su navegador, ni de ninguna huella. Es una etiqueta
  // de guardarropa. Solo existe si ha dicho que sí, y se borra
  // entera en cuanto dice que no.

  function sorteado() {
    try {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
      if (window.crypto && crypto.getRandomValues) {
        var a = new Uint8Array(16);
        crypto.getRandomValues(a);
        return [].map.call(a, function (b) {
          return ("0" + b.toString(16)).slice(-2);
        }).join("");
      }
    } catch (e) {
      /* abajo hay una salida */
    }
    return String(Date.now()) + Math.random().toString(16).slice(2);
  }

  function identidad() {
    var dato = leer();
    if (!dato || !dato.medir) return null;

    var id = guardado(ID);
    if (!id || typeof id.v !== "string") {
      id = { v: sorteado() };
      escribir(ID, id);
    }

    var hoy = new Date().toISOString().slice(0, 10);
    var p = guardado(PERFIL);
    if (!p || typeof p.visitas !== "number") {
      p = { primera: hoy, ultima: hoy, visitas: 0 };
    }
    return { id: id.v, perfil: p };
  }

  // visitas.js llama a esto una vez por visita, no por página.
  function apuntarVisita() {
    var yo = identidad();
    if (!yo) return null;
    var hoy = new Date().toISOString().slice(0, 10);
    yo.perfil.visitas += 1;
    yo.perfil.ultima = hoy;
    escribir(PERFIL, yo.perfil);

    var dias = Math.round(
      (Date.parse(hoy) - Date.parse(yo.perfil.primera)) / 86400000
    );
    // Se devuelve el tramo, nunca el identificador. Que no salga
    // de esta funcion es la garantia de que no puede acabar en un
    // envio por descuido de nadie: el que no esta no se filtra.
    return {
      visita: yo.perfil.visitas,
      dias: isNaN(dias) || dias < 0 ? 0 : dias,
    };
  }

  /* ---------- El panel ---------- */

  var panel = null;
  var abridor = null;

  function crear() {
    if (panel) return panel;

    panel = document.createElement("section");
    panel.className = "privacidad";
    panel.id = "panel-privacidad";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-labelledby", "privacidad-titulo");
    panel.setAttribute("aria-describedby", "privacidad-texto");
    panel.hidden = true;

    panel.innerHTML =
      '<h2 class="privacidad__titulo" id="privacidad-titulo">Antes de seguir</h2>' +
      '<p class="privacidad__texto" id="privacidad-texto">' +
      "Nos gustaría saber qué páginas se leen y qué servicios interesan, para " +
      "escribir mejor las que no se entienden. Para eso guardamos en su navegador " +
      "un número al azar que nos dice que es la misma persona la que vuelve, " +
      "<strong>sin saber quién es usted</strong>. No hay publicidad, ni redes " +
      "sociales, ni se cede nada a nadie." +
      "</p>" +
      '<p class="privacidad__estado" hidden></p>' +
      '<div class="privacidad__botones">' +
      '<button class="btn btn--primary" type="button" data-pr="si">Aceptar todas</button>' +
      '<button class="btn btn--ghost" type="button" data-pr="no">Solo las necesarias</button>' +
      "</div>" +
      '<p class="privacidad__pie">' +
      '<a href="privacidad.html#cookies">Qué se guarda exactamente</a> · ' +
      '<a href="privacidad.html">Política de privacidad</a>' +
      "</p>";

    document.body.appendChild(panel);

    panel.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-pr]") : null;
      if (!b) return;
      decidir(b.getAttribute("data-pr") === "si");
    });

    document.addEventListener("keydown", function (e) {
      // Escape cierra el panel, pero NO cuenta como aceptar: la
      // medición sigue parada hasta que haya una respuesta.
      if (e.key === "Escape" && !panel.hidden) cerrar();
    });

    return panel;
  }

  function decidir(medir) {
    escribir(CLAVE, { medir: !!medir, fecha: new Date().toISOString() });
    if (!medir) {
      borrar(ID);
      borrar(PERFIL);
    }
    cerrar();
    pintarEnlace();
    // visitas.js está esperando esto para arrancar (o para no
    // arrancar nunca, si la respuesta ha sido que no).
    try {
      document.dispatchEvent(
        new CustomEvent("vt-consentimiento", { detail: { medir: !!medir } })
      );
    } catch (e) {
      /* Navegador antiguo: se medirá a partir de la página
         siguiente, cuando la elección ya esté guardada. */
    }
  }

  function abrir(conEstado) {
    crear();
    var estado = panel.querySelector(".privacidad__estado");
    var elegido = leer();

    if (conEstado) {
      var texto;
      if (noRastrear()) {
        texto =
          "Su navegador envía la señal «no rastrear» y se respeta: " +
          "ahora mismo no se está midiendo nada, haya elegido lo que haya elegido.";
      } else if (!elegido) {
        texto = "Todavía no ha elegido, así que de momento no se mide nada.";
      } else if (elegido.medir) {
        texto = "Ahora mismo se está midiendo su visita. Puede cambiarlo aquí.";
      } else {
        texto = "Ahora mismo no se mide nada de su visita. Puede cambiarlo aquí.";
      }
      estado.textContent = texto;
      estado.hidden = false;
    } else {
      estado.hidden = true;
    }

    panel.hidden = false;
    // Dos cuadros para que la transición de entrada tenga de dónde salir.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        panel.classList.add("is-visible");
      });
    });
    var primero = panel.querySelector("[data-pr]");
    if (conEstado && primero) primero.focus();
  }

  function cerrar() {
    if (!panel) return;
    panel.classList.remove("is-visible");
    panel.hidden = true;
    if (abridor) abridor.focus();
  }

  /* ---------- El enlace del pie, que permite cambiar de idea ---------- */

  function pintarEnlace() {
    var nav = document.querySelector(".footer__nav");
    if (!nav) return;
    if (!abridor) {
      abridor = document.createElement("button");
      abridor.type = "button";
      abridor.className = "footer__privacidad";
      nav.appendChild(abridor);
      abridor.addEventListener("click", function () {
        abrir(true);
      });
    }
    var elegido = leer();
    abridor.textContent =
      elegido && !elegido.medir ? "Medición: desactivada" : "Privacidad y cookies";
  }

  /* ---------- Arranque ---------- */

  function arrancar() {
    pintarEnlace();
    // A quien ya ha elegido no se le vuelve a preguntar. A quien
    // pide no ser rastreado, tampoco: ya se le está haciendo caso
    // y preguntarle sería hacerle perder el tiempo.
    if (leer() || noRastrear()) return;
    setTimeout(function () {
      abrir(false);
    }, 800);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arrancar);
  } else {
    arrancar();
  }

  window.vtPrivacidad = {
    abrir: function () {
      abrir(true);
    },
    // Lo que visitas.js necesita saber, y nada más.
    permitido: function () {
      var e = leer();
      return !!(e && e.medir) && !noRastrear();
    },
    apuntarVisita: apuntarVisita,
    olvidar: olvidar,
  };
})();
