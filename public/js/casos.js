/* ============================================================
   Catálogo de casos de la página de automatización.

   Los casos están escritos en el HTML, no se pintan desde aquí.
   Es deliberado: así los lee Google, los lee quien llega con el
   JavaScript bloqueado y los lee el que imprime la página. Este
   guion solo esconde los que no encajan con el filtro elegido.
   Si no se ejecuta, se ven los 68.

   El filtro elegido se escribe en la dirección (?area=…&sector=…).
   Así un enlace puede llevar directamente a «lo que hacemos para
   clínicas», que es media conversación ganada cuando se manda por
   WhatsApp, y el botón de atrás del navegador deshace el filtro en
   vez de sacar al visitante de la página.
   ============================================================ */
(function () {
  "use strict";

  var seccion = document.getElementById("casos");
  if (!seccion) return;

  var chips = [].slice.call(seccion.querySelectorAll(".casos__chip"));
  var sector = seccion.querySelector("#casos-sector");
  var cuenta = seccion.querySelector(".casos__cuenta");
  var vacio = seccion.querySelector(".casos__vacio");
  var casos = [].slice.call(seccion.querySelectorAll(".caso"));
  if (!chips.length || !casos.length) return;

  var areaActiva = "todas";

  /* El recuento de cada pastilla se calcula aquí, no se escribe a
     mano en el HTML: así no se queda desfasado cuando se añada o
     se quite un caso.

     Y se recalcula con el sector elegido, porque 13 de las 72
     combinaciones no tienen ningún caso: un taller que pulsa
     «cobros» se daba contra una lista vacía. Ahora la pastilla que
     no tiene nada que ofrecer aparece apagada y no se puede
     pulsar, que es la forma honrada de decirlo. */
  function cuantos(area, sec) {
    return casos.filter(function (c) {
      if (area !== "todas" && c.getAttribute("data-area") !== area) return false;
      if (sec === "todos") return true;
      return (c.getAttribute("data-sector") || "").split(" ").indexOf(sec) !== -1;
    }).length;
  }

  function repasarChips() {
    var sec = sector ? sector.value : "todos";
    chips.forEach(function (chip) {
      var area = chip.getAttribute("data-area");
      var n = cuantos(area, sec);
      var hueco = chip.querySelector("span");
      if (hueco) hueco.textContent = n;
      chip.disabled = n === 0;
      chip.title = n === 0 ? "Sin casos para el sector elegido" : "";
    });
  }

  function encaja(caso) {
    if (areaActiva !== "todas" && caso.getAttribute("data-area") !== areaActiva) {
      return false;
    }
    var elegido = sector ? sector.value : "todos";
    if (elegido === "todos") return true;
    var suyos = (caso.getAttribute("data-sector") || "").split(" ");
    return suyos.indexOf(elegido) !== -1;
  }

  function filtrar() {
    // Si el sector elegido deja sin casos el área marcada, se
    // vuelve a «todas» en vez de dejar la lista en blanco.
    if (areaActiva !== "todas" && cuantos(areaActiva, sector ? sector.value : "todos") === 0) {
      areaActiva = "todas";
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", String(c.getAttribute("data-area") === "todas"));
      });
    }
    repasarChips();

    var visibles = 0;
    casos.forEach(function (caso) {
      var ok = encaja(caso);
      caso.hidden = !ok;
      if (ok) visibles++;
    });

    if (cuenta) {
      cuenta.textContent = visibles === 1 ? "1 caso" : visibles + " casos";
    }
    if (vacio) vacio.hidden = visibles > 0;
  }

  /* ---------- La dirección ---------- */

  function aLaDireccion() {
    try {
      var p = new URLSearchParams(window.location.search);
      if (areaActiva === "todas") p.delete("area");
      else p.set("area", areaActiva);

      var s = sector ? sector.value : "todos";
      if (s === "todos") p.delete("sector");
      else p.set("sector", s);

      var cola = p.toString();
      // replaceState y no pushState en el cambio corriente: cada
      // pastilla pulsada no merece una entrada en el historial.
      // La entrada se crea una sola vez, abajo, al primer filtro.
      history.replaceState(
        { area: areaActiva, sector: s },
        "",
        window.location.pathname + (cola ? "?" + cola : "") + "#casos"
      );
    } catch (e) {
      /* Historial bloqueado: el filtro sigue funcionando. */
    }
  }

  function deLaDireccion() {
    var area = "todas";
    var s = "todos";
    try {
      var p = new URLSearchParams(window.location.search);
      area = p.get("area") || "todas";
      s = p.get("sector") || "todos";
    } catch (e) {
      /* Nada que leer. */
    }

    // Solo se acepta lo que existe: una dirección manipulada no
    // puede dejar el catálogo vacío ni la pastilla sin marcar.
    var valida = chips.some(function (c) {
      return c.getAttribute("data-area") === area;
    });
    areaActiva = valida ? area : "todas";

    if (sector) {
      var existe = [].slice.call(sector.options).some(function (o) {
        return o.value === s;
      });
      sector.value = existe ? s : "todos";
    }

    chips.forEach(function (c) {
      c.setAttribute(
        "aria-pressed",
        String(c.getAttribute("data-area") === areaActiva)
      );
    });
    var pedida = areaActiva;
    filtrar();
    // Si filtrar() ha tenido que corregir el área pedida porque no
    // tenía casos, la dirección se corrige también: lo que dice la
    // barra y lo que se ve en la página son lo mismo.
    if (areaActiva !== pedida) aLaDireccion();
  }

  /* ---------- Lo que se pulsa ---------- */

  var primero = true;
  function cambiado() {
    if (primero) {
      // Una sola entrada nueva: así el botón de atrás devuelve el
      // catálogo entero y no obliga a pulsarlo nueve veces.
      try {
        history.pushState({ area: areaActiva }, "", window.location.href);
      } catch (e) {
        /* da igual */
      }
      primero = false;
    }
    filtrar();
    aLaDireccion();
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      areaActiva = chip.getAttribute("data-area") || "todas";
      chips.forEach(function (otro) {
        otro.setAttribute("aria-pressed", String(otro === chip));
      });
      cambiado();
    });
  });

  if (sector) sector.addEventListener("change", cambiado);

  window.addEventListener("popstate", deLaDireccion);

  deLaDireccion();
})();
