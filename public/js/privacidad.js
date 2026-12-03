// ============================================================
// Valentramites — Panel de privacidad
// ------------------------------------------------------------
// No es un aviso de cookies, porque esta web no pone cookies.
// Es lo contrario: un sitio donde se dice en dos líneas qué se
// mide y se ofrece un interruptor para quedarse fuera.
//
// Dónde se guarda la elección: en localStorage, no en una
// cookie. Es almacenamiento necesario para recordar la propia
// decisión del visitante —exento del artículo 22.2 de la LSSI,
// igual que lo sería la cookie de consentimiento—, no viaja a
// ningún servidor y se puede borrar desde el mismo panel.
//
// Si el visitante dice que no, visitas.js no envía nada: ni la
// página vista. Por eso este guion tiene que cargarse ANTES.
// ============================================================
(function () {
  "use strict";

  var CLAVE = "vt-privacidad";
  var MESES = 12;

  /* ---------- La elección guardada ---------- */

  function leer() {
    try {
      var crudo = localStorage.getItem(CLAVE);
      if (!crudo) return null;
      var dato = JSON.parse(crudo);
      if (!dato || typeof dato.medir !== "boolean") return null;
      // Caducada al año: se vuelve a preguntar, como haría
      // cualquier aviso de cookies serio.
      var limite = new Date(dato.fecha);
      limite.setMonth(limite.getMonth() + MESES);
      if (isNaN(limite.getTime()) || Date.now() > limite.getTime()) return null;
      return dato;
    } catch (e) {
      // Navegación privada, almacenamiento bloqueado o JSON roto.
      return null;
    }
  }

  function guardar(medir) {
    try {
      localStorage.setItem(
        CLAVE,
        JSON.stringify({ medir: !!medir, fecha: new Date().toISOString() })
      );
    } catch (e) {
      /* Si no se puede guardar, la elección vale para esta visita
         y se volverá a preguntar. Nunca es motivo de error. */
    }
  }

  function noRastrear() {
    var nav = window.navigator || {};
    return nav.doNotTrack === "1" || window.doNotTrack === "1" || nav.msDoNotTrack === "1";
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
      '<h2 class="privacidad__titulo" id="privacidad-titulo">Esta web no usa cookies</h2>' +
      '<p class="privacidad__texto" id="privacidad-texto">' +
      "Ni cookies, ni publicidad, ni Google Analytics, ni botones de redes sociales. " +
      "Para saber qué páginas se leen contamos la visita <strong>sin guardar ningún " +
      "identificador</strong>: no sabemos quién es usted ni si vuelve mañana. " +
      "Si prefiere que ni eso, se queda fuera." +
      "</p>" +
      '<p class="privacidad__estado" hidden></p>' +
      '<div class="privacidad__botones">' +
      '<button class="btn btn--primary" type="button" data-pr="si">De acuerdo</button>' +
      '<button class="btn btn--ghost" type="button" data-pr="no">No contar mi visita</button>' +
      "</div>" +
      '<p class="privacidad__pie">' +
      '<a href="privacidad.html#cookies">Qué se guarda exactamente</a> · ' +
      '<a href="privacidad.html">Política de privacidad</a>' +
      "</p>" +
      '<button class="privacidad__cerrar" type="button" aria-label="Cerrar">&times;</button>';

    document.body.appendChild(panel);

    panel.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-pr]") : null;
      if (b) {
        guardar(b.getAttribute("data-pr") === "si");
        cerrar();
        pintarEnlace();
        return;
      }
      if (e.target.closest(".privacidad__cerrar")) cerrar();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) cerrar();
    });

    return panel;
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
          "ahora mismo no se está midiendo nada.";
      } else if (!elegido) {
        texto = "Todavía no ha elegido nada.";
      } else if (elegido.medir) {
        texto = "Ahora mismo su visita se cuenta de forma anónima. Puede cambiarlo aquí.";
      } else {
        texto = "Ahora mismo su visita no se cuenta. Puede cambiarlo aquí.";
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

  /* ---------- El enlace del pie, que permite revocar ---------- */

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
      elegido && !elegido.medir ? "Medición: desactivada" : "Privacidad y medición";
  }

  /* ---------- Arranque ---------- */

  function arrancar() {
    pintarEnlace();
    // Al que ya ha elegido no se le vuelve a preguntar, y al que
    // pide no ser rastreado tampoco: ya se le está haciendo caso.
    if (leer() || noRastrear()) return;
    setTimeout(function () {
      abrir(false);
    }, 900);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arrancar);
  } else {
    arrancar();
  }

  window.vtPrivacidad = { abrir: function () { abrir(true); } };
})();
