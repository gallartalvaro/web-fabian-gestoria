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

   Y de entrada solo se muestran los doce primeros. Sesenta y ocho
   fichas seguidas son casi seis pantallas de nada que leer: quien
   llega no las lee, las sobrevuela, y de paso entierra lo que
   viene después. Doce bastan para que se entienda de qué va el
   catálogo; el que quiera verlos todos tiene el botón, y el que
   filtre por lo suyo verá su lista entera si cabe.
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
  var lista = seccion.querySelector(".casos__lista");
  var ampliar = seccion.querySelector(".casos__ampliar");
  if (!chips.length || !casos.length) return;

  // Cuatro filas de tres en pantalla ancha. En móvil la rejilla es
  // de una sola columna, así que doce fichas son doce filas y casi
  // cuatro pantallas: allí se enseñan seis.
  var TANDA = 12;
  try {
    if (window.matchMedia("(max-width: 640px)").matches) TANDA = 6;
  } catch (e) {
    /* Navegador sin matchMedia: se queda en doce. */
  }

  var areaActiva = "todas";
  var ampliado = false;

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
      if (!ok) {
        caso.hidden = true;
        return;
      }
      visibles++;
      if (ampliado || visibles <= TANDA) {
        caso.hidden = false;
      } else {
        // "until-found" en vez de ocultarlo del todo: Ctrl+F lo
        // sigue encontrando y el navegador lo despliega solo. Donde
        // no esté soportado se comporta como un hidden normal, y
        // para eso está el aviso de abajo en beforematch.
        caso.hidden = "until-found";
      }
    });

    var mostrados = ampliado ? visibles : Math.min(visibles, TANDA);

    if (cuenta) {
      if (visibles === 1) cuenta.textContent = "1 caso";
      else if (mostrados < visibles) {
        cuenta.textContent = mostrados + " de " + visibles + " casos";
      } else cuenta.textContent = visibles + " casos";
    }

    if (ampliar) {
      // El botón solo aparece si hay algo que ampliar. Un filtro que
      // deja catorce casos no necesita botón para cuatro de ellos...
      // pero uno que deja cuarenta, sí.
      ampliar.hidden = visibles <= TANDA;
      ampliar.setAttribute("aria-expanded", String(ampliado));
      ampliar.textContent = ampliado
        ? "Ver menos casos"
        : "Ver los " + visibles + " casos";
    }

    if (vacio) vacio.hidden = visibles > 0;
  }

  /* ---------- Ver todos, y volver a plegarlos ---------- */

  if (ampliar) {
    ampliar.hidden = false;
    ampliar.addEventListener("click", function () {
      var antes = casos.filter(function (c) {
        return c.hidden === false;
      });
      ampliado = !ampliado;
      filtrar();

      // Las que acaban de aparecer entran en cascada, si Motion está
      // cargado. Si no, aparecen de golpe y no pasa nada.
      if (ampliado && window.vtAnim) {
        window.vtAnim.entrarFichas(
          casos.filter(function (c) {
            return c.hidden === false && antes.indexOf(c) === -1;
          })
        );
      }

      if (!ampliado) {
        // Al plegar, el visitante se quedaría a mitad de la página
        // mirando una sección que ya no está: se le devuelve al
        // principio del catálogo.
        seccion.scrollIntoView({ block: "start", behavior: "smooth" });
      }
      ampliar.focus();
    });
  }

  // Si alguien busca con Ctrl+F una ficha de las plegadas, el
  // navegador avisa antes de enseñarla. Se aprovecha para abrir el
  // catálogo entero: así el contador y el botón dicen la verdad en
  // vez de quedarse diciendo "12 de 68" con trece a la vista.
  if (lista) {
    lista.addEventListener("beforematch", function () {
      if (ampliado) return;
      ampliado = true;
      filtrar();
    });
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
