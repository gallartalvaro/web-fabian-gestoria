/* Página de automatización: cabecera y pestañas de los agentes. */
(function () {
  "use strict";

  /* Red de seguridad de la cabecera.
     Sus elementos empiezan invisibles para poder aparecer. Si el
     navegador no ejecuta la animación —pestaña en segundo plano,
     ahorro de energía, una extensión que las bloquea—, se quedarían
     en blanco y la cabecera saldría vacía. Pasado el tiempo que dura
     la secuencia entera, se fuerza el estado final. Si la animación
     corrió, a estas alturas ya ha terminado y no se nota nada. */
  var cabecera = document.querySelector(".iahero");
  if (cabecera) {
    setTimeout(function () {
      cabecera.classList.add("entrada-hecha");
    }, 6000);
  }

  /* ============================================================
     Los cinco agentes, en pestañas.

     Antes iban los cinco uno detrás de otro: ocho pantallas
     seguidas de desplazamiento para llegar al final de la sección.
     Ahora se ve el que se elige. Los cinco siguen escritos en el
     HTML, así que Google los lee todos y quien llegue sin
     JavaScript los ve todos, uno detrás de otro, como antes: es el
     CSS (la regla .js) el que esconde los que no tocan, y esa regla
     solo se aplica si el guion principal ha podido marcar la
     página.

     El índice de más arriba enlaza a #agente-02 y compañía. Esos
     enlaces siguen funcionando: abren su pestaña y bajan hasta
     ella. Y la dirección se queda escrita, para poder mandar por
     WhatsApp «mira el de agenda» y que abra justo ese.
     ============================================================ */
  var zona = document.querySelector(".agentes");
  var barra = zona && zona.querySelector(".agentes__tabs");
  if (!zona || !barra) return;

  var pestanas = [].slice.call(barra.querySelectorAll(".atab"));
  var paneles = [].slice.call(zona.querySelectorAll(".agente"));
  if (pestanas.length !== paneles.length || !pestanas.length) return;

  function elegir(cual, opciones) {
    var o = opciones || {};
    var pestana = pestanas.filter(function (p) {
      return p.getAttribute("data-agente") === cual;
    })[0];
    if (!pestana) return false;

    pestanas.forEach(function (p) {
      var activa = p === pestana;
      p.classList.toggle("is-active", activa);
      p.setAttribute("aria-selected", String(activa));
      // Una sola parada de tabulador en toda la barra: quien navega
      // con teclado entra en la pestaña marcada y se mueve entre
      // ellas con las flechas, no pulsando el tabulador cinco veces.
      p.tabIndex = activa ? 0 : -1;
    });

    var abierto = null;
    paneles.forEach(function (panel) {
      var activo = panel.getAttribute("data-agente") === cual;
      panel.classList.toggle("is-active", activo);
      if (activo) abierto = panel;
    });

    // Si Motion está cargado, el panel entra con su recorrido en
    // cascada. Si no lo está —o si el visitante ha pedido menos
    // movimiento—, aparece y ya está. Nunca se queda esperando.
    if (abierto && window.vtAnim) window.vtAnim.entrarPanel(abierto);

    if (o.foco) pestana.focus();
    return true;
  }

  pestanas.forEach(function (pestana) {
    pestana.addEventListener("click", function () {
      elegir(pestana.getAttribute("data-agente"));
    });
  });

  barra.addEventListener("keydown", function (e) {
    var actual = pestanas.indexOf(document.activeElement);
    if (actual === -1) return;

    var saltos = {
      ArrowRight: actual + 1,
      ArrowDown: actual + 1,
      ArrowLeft: actual - 1,
      ArrowUp: actual - 1,
      Home: 0,
      End: pestanas.length - 1,
    };
    if (!(e.key in saltos)) return;

    e.preventDefault();
    var siguiente = (saltos[e.key] + pestanas.length) % pestanas.length;
    elegir(pestanas[siguiente].getAttribute("data-agente"), { foco: true });
  });

  /* ---------- Los enlaces del índice y la dirección ---------- */

  function deLaDireccion(desplazar) {
    var hash = window.location.hash || "";
    var m = hash.match(/^#agente-(\d{2})$/);
    if (!m) return false;
    if (!elegir(m[1])) return false;
    if (desplazar) {
      var panel = document.getElementById("agente-" + m[1]);
      if (panel) panel.scrollIntoView({ block: "start" });
    }
    return true;
  }

  // El índice y cualquier otro enlace interno a un agente. Se
  // intercepta para abrir la pestaña antes de saltar: si no, el
  // navegador salta a un panel que está escondido y el visitante
  // acaba mirando el agente equivocado.
  document.addEventListener("click", function (e) {
    var enlace = e.target.closest && e.target.closest('a[href^="#agente-"]');
    if (!enlace) return;
    var cual = (enlace.getAttribute("href") || "").slice(8);
    if (!elegir(cual)) return;
    e.preventDefault();
    var panel = document.getElementById("agente-" + cual);
    if (panel) panel.scrollIntoView({ block: "start", behavior: "smooth" });
    try {
      history.pushState(null, "", "#agente-" + cual);
    } catch (err) {
      /* Historial bloqueado: la pestaña ya está abierta igualmente. */
    }
  });

  window.addEventListener("hashchange", function () {
    deLaDireccion(true);
  });

  deLaDireccion(false);
})();
