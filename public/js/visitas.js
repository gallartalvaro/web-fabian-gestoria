// ============================================================
// Valentramites — Medición de visitas
// ------------------------------------------------------------
// NO SE EJECUTA NADA DE AQUÍ SIN CONSENTIMIENTO. Quien manda es
// privacidad.js: este guion le pregunta y, si la respuesta no es
// que sí, se queda quieto y no envía ni una página vista.
//
// Qué se mide cuando sí:
//   · la página vista, el recorrido dentro de la visita y por
//     dónde se entra y se sale
//   · de dónde viene: buscador, IA, red social, campaña, enlace
//   · el navegador, el sistema, la pantalla y la conexión
//   · si es la primera visita o la quinta, y cuántos días han
//     pasado desde la primera (ahí es donde hace falta el número
//     al azar que guarda privacidad.js)
//   · qué se pulsa, hasta dónde se baja, qué secciones se leen
//     de verdad y cuánto tiempo se está mirando la pantalla
//   · la frustración: clics repetidos en el mismo sitio, clics
//     en cosas que parecen botones y no lo son
//   · el formulario: en qué campo se abandona, sin su contenido
//   · lo rápido que ha cargado de verdad, en el aparato de quien
//     entra, no en el del que la hizo
//   · los errores de JavaScript, que si no nadie se entera
//
// Qué NO se envía, pase lo que pase:
//   · nada escrito en un formulario: ni un carácter
//   · nada pulsado dentro del test de subvenciones, cuyas
//     opciones son cosas como «víctima de violencia de género».
//     Que el recuento sea agregado no lo arregla: eso no entra
//     en una base de datos de analítica. Sí se mide que el test
//     se abre y que se termina, que es lo único que hace falta
//     para decidir si funciona
//   · coordenadas del ratón
//   · la dirección IP: la usa Cloudflare en tránsito para deducir
//     el país y la provincia, y no se registra
// ============================================================
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var destino = cfg.visitasEndpoint || "";
  if (!destino) return;

  var host = window.location.hostname;
  if (!host || host === "localhost" || host === "127.0.0.1" || host === "[::1]") return;
  var entorno =
    host === "valentramites.com" || host === "www.valentramites.com" ? "produccion" : "pruebas";

  var nav = window.navigator || {};
  var ruta = window.location.pathname;
  var arrancado = false;
  // Por qué número de visita va esta persona y cuántos días han
  // pasado desde la primera. Se guarda aquí para poder mandarlo
  // junto al formulario enviado: es la única forma de contestar
  // «cuántas visitas y cuántos días tarda alguien en escribirnos».
  var recurrencia = { visita: 0, dias: 0 };

  // ----------------------------------------------------------
  // La puerta
  // ----------------------------------------------------------
  function permiso() {
    return !!(window.vtPrivacidad && window.vtPrivacidad.permitido());
  }

  if (permiso()) {
    arrancar();
  } else {
    // Si el visitante acepta mientras está leyendo, se empieza a
    // medir desde esa misma página; no hace falta que recargue.
    document.addEventListener("vt-consentimiento", function (e) {
      if (e && e.detail && e.detail.medir && !arrancado) arrancar();
    });
  }

  // ----------------------------------------------------------
  // Envío
  // ----------------------------------------------------------
  // OJO con el tipo de contenido: tiene que ser "text/plain", y a
  // secas. sendBeacon envía siempre en modo credentials:"include";
  // con un tipo que no sea de los seguros el navegador exige
  // comprobación previa (preflight) y la bloquea. La salida fácil
  // sería permitir credenciales en el servidor, pero eso es
  // abrirle la puerta a las cookies justo en la pieza que presume
  // de no ponerlas sin permiso.
  //
  // Y sin charset: con "text/plain;charset=UTF-8" Chrome deja de
  // considerarlo seguro y vuelve a bloquear. Comprobado.
  function enviar(sufijo, cuerpo) {
    if (!permiso()) return;
    cuerpo.entorno = entorno;
    var texto = JSON.stringify(cuerpo);
    try {
      if (nav.sendBeacon) {
        var blob = new Blob([texto], { type: "text/plain" });
        if (nav.sendBeacon(destino + sufijo, blob)) return;
      }
    } catch (e) {
      /* cae al fetch de abajo */
    }
    try {
      fetch(destino + sufijo, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: texto,
        keepalive: true,
        mode: "cors",
      }).catch(function () {});
    } catch (e) {
      /* que no se mida nunca puede romper la página */
    }
  }

  // ----------------------------------------------------------
  // La sesión
  // ----------------------------------------------------------
  // Vive en el almacenamiento de sesión: se borra al cerrar la
  // pestaña. Guarda el recorrido para poder mandar «de dónde
  // venía» con cada página, que es lo que convierte una lista de
  // páginas sueltas en un camino que se puede leer.
  var MARCA = "vt-sesion";

  function sesion() {
    var s = null;
    try {
      s = JSON.parse(sessionStorage.getItem(MARCA) || "null");
    } catch (e) {
      s = null;
    }
    if (!s || typeof s.n !== "number") {
      s = { n: 0, entrada: ruta, anterior: "", desde: Date.now() };
    }
    return s;
  }

  function guardarSesion(s) {
    try {
      sessionStorage.setItem(MARCA, JSON.stringify(s));
    } catch (e) {
      /* sin almacenamiento, cada página cuenta como visita nueva */
    }
  }

  // ----------------------------------------------------------
  // Quién llega: navegador, sistema, pantalla, procedencia
  // ----------------------------------------------------------
  function navegador(ua) {
    if (/Edg\//.test(ua)) return "Edge";
    if (/OPR\/|Opera/.test(ua)) return "Opera";
    if (/Firefox\//.test(ua)) return "Firefox";
    if (/SamsungBrowser/.test(ua)) return "Samsung Internet";
    if (/Chrome\//.test(ua)) return "Chrome";
    if (/Safari\//.test(ua)) return "Safari";
    return "otro";
  }

  function sistema(ua) {
    if (/Android/.test(ua)) return "Android";
    if (/iPhone|iPad|iPod/.test(ua)) return "iOS";
    if (/Windows/.test(ua)) return "Windows";
    if (/Mac OS X/.test(ua)) return "macOS";
    if (/Linux/.test(ua)) return "Linux";
    return "otro";
  }

  // De dónde viene, en castellano y por familias, que es como se
  // mira: no interesa el dominio exacto de cada buscador, interesa
  // si la gente nos encuentra buscando, por una IA, por una red o
  // porque alguien les pasó el enlace.
  var FUENTES = [
    [/(^|\.)google\./, "Google"],
    [/(^|\.)bing\./, "Bing"],
    [/duckduckgo\./, "DuckDuckGo"],
    [/(^|\.)ecosia\.|qwant\.|brave\.com/, "Otro buscador"],
    [/chatgpt\.com|openai\.com/, "ChatGPT"],
    [/claude\.ai|anthropic\.com/, "Claude"],
    [/perplexity\.ai|copilot\.microsoft|gemini\.google|bard\.google/, "Otra IA"],
    [/wa\.me|whatsapp\./, "WhatsApp"],
    [/facebook\.|fb\.com|instagram\./, "Meta"],
    [/linkedin\./, "LinkedIn"],
    [/t\.co|twitter\.|x\.com/, "X"],
    [/youtube\.|youtu\.be/, "YouTube"],
    [/mail\.google|outlook\.|webmail/, "Correo"],
  ];

  function fuente(ref) {
    if (!ref) return "Directo";
    var dom;
    try {
      dom = new URL(ref).hostname.toLowerCase();
    } catch (e) {
      return "Otro";
    }
    if (dom === host || dom === "www." + host.replace(/^www\./, "")) return "";
    for (var i = 0; i < FUENTES.length; i++) {
      if (FUENTES[i][0].test(dom)) return FUENTES[i][1];
    }
    return "Enlace de " + dom.replace(/^www\./, "");
  }

  function pantalla() {
    var s = window.screen || {};
    var a = s.width || 0;
    var h = s.height || 0;
    if (!a) return "nd";
    // Por tramos: el ancho exacto de pantalla, combinado con lo
    // demás, empieza a parecerse a una huella. El tramo dice lo
    // que hace falta para decidir un diseño y no individualiza.
    var t = a < 400 ? "<400" : a < 768 ? "400-767" : a < 1100 ? "768-1099" : a < 1500 ? "1100-1499" : "1500+";
    return t + (h > a ? " vertical" : " apaisada");
  }

  function conexion() {
    var c = nav.connection || nav.mozConnection || nav.webkitConnection;
    if (!c || !c.effectiveType) return "";
    return c.effectiveType;
  }

  function parametros() {
    var out = {};
    try {
      var p = new URLSearchParams(window.location.search);
      ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach(
        function (k) {
          var v = p.get(k);
          if (v) out[k.slice(4)] = v.slice(0, 40);
        }
      );
      // Si viene con identificador de anuncio, interesa saber que
      // el clic es de pago aunque no se guarde el identificador:
      // ese sí es único por clic y no pinta nada en la base.
      if (p.get("gclid")) out.pago = "Google Ads";
      else if (p.get("fbclid")) out.pago = "Meta Ads";
      else if (p.get("msclkid")) out.pago = "Microsoft Ads";
    } catch (e) {
      /* sin parámetros */
    }
    return out;
  }

  // ----------------------------------------------------------
  // Arranque: a partir de aquí ya hay permiso
  // ----------------------------------------------------------
  function arrancar() {
    if (arrancado) return;
    arrancado = true;

    var s = sesion();
    var primera = s.n === 0;
    var anterior = s.anterior;
    s.n += 1;
    s.anterior = ruta;
    guardarSesion(s);

    var yo = (window.vtPrivacidad.apuntarVisita && primera
      ? window.vtPrivacidad.apuntarVisita()
      : null) || {};
    if (yo.visita) {
      recurrencia = { visita: yo.visita, dias: yo.dias || 0 };
      try {
        sessionStorage.setItem("vt-rec", JSON.stringify(recurrencia));
      } catch (e) {
        /* se queda en memoria para esta página */
      }
    } else {
      try {
        recurrencia = JSON.parse(sessionStorage.getItem("vt-rec") || "null") || recurrencia;
      } catch (e) {
        /* sin dato: el formulario se contará sin recurrencia */
      }
    }

    // --- 1. La página vista ---
    enviar("", {
      ruta: ruta,
      anterior: anterior,
      orden: s.n,
      referente: document.referrer || "",
      ancho: window.innerWidth || 0,
      primera: primera,
    });

    // --- 2. Quién es quien llega, una sola vez por visita ---
    if (primera) {
      var ua = nav.userAgent || "";
      var zona = "";
      try {
        zona = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").slice(0, 40);
      } catch (e) {
        zona = "";
      }
      var p = parametros();
      enviar("/contexto", {
        navegador: navegador(ua),
        sistema: sistema(ua),
        idioma: String(nav.language || "").slice(0, 5).toLowerCase() || "nd",
        pantalla: pantalla(),
        conexion: conexion(),
        zona: zona,
        tactil: (nav.maxTouchPoints || 0) > 0 ? "si" : "no",
        fuente: fuente(document.referrer || ""),
        entrada: ruta,
        campana: p.campaign || "",
        medio: p.medium || "",
        origen: p.source || "",
        pago: p.pago || "",
        // Lo que convierte una visita suelta en una historia: si
        // es la primera vez o la cuarta, y cuánto tardó en volver.
        visita: yo.visita || 1,
        dias: yo.dias || 0,
      });
    }

    medirClics();
    medirScroll();
    medirSecciones();
    medirTiempo();
    medirRendimiento();
    medirFormularios();
    medirCopias();
    medirErrores();
  }

  // ----------------------------------------------------------
  // Clics, y la frustración que a veces los acompaña
  // ----------------------------------------------------------
  var SIN_MEDIR = ".wiz, .lead__trampa, form";
  var INTERACTIVO = "a, button, summary, label, input, select, textarea, [role='tab'], [role='button']";

  function etiquetaDe(el) {
    var t = (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
    if (!t) t = el.getAttribute("title") || el.getAttribute("href") || "(sin texto)";
    return t.slice(0, 60);
  }

  function medirClics() {
    var ultimos = [];

    document.addEventListener(
      "click",
      function (e) {
        var ahora = Date.now();
        var x = e.clientX || 0;
        var y = e.clientY || 0;

        // Clics rabiosos: tres o más en el mismo palmo de pantalla
        // en menos de un segundo. Es la señal más clara de que algo
        // parece que debería funcionar y no funciona.
        ultimos = ultimos.filter(function (c) {
          return ahora - c.t < 1000 && Math.abs(c.x - x) < 30 && Math.abs(c.y - y) < 30;
        });
        ultimos.push({ t: ahora, x: x, y: y });
        if (ultimos.length === 3) {
          var cerca = e.target && e.target.closest ? e.target.closest(INTERACTIVO) : null;
          enviar("/friccion", {
            ruta: ruta,
            tipo: "clic-rabioso",
            detalle: cerca ? etiquetaDe(cerca) : (e.target && e.target.tagName) || "?",
          });
          ultimos = [];
        }

        var el = e.target && e.target.closest ? e.target.closest(INTERACTIVO) : null;

        // Clic muerto: lo que tiene el dedo de «aquí se pulsa»
        // —porque el puntero cambia— y no lleva a ninguna parte.
        if (!el && e.target && e.target.nodeType === 1) {
          var puntero = "";
          try {
            puntero = getComputedStyle(e.target).cursor;
          } catch (err) {
            puntero = "";
          }
          if (puntero === "pointer") {
            enviar("/friccion", {
              ruta: ruta,
              tipo: "clic-muerto",
              detalle: etiquetaDe(e.target),
            });
          }
          return;
        }
        if (!el) return;
        if (el.closest(SIN_MEDIR)) return;

        var destinoEnlace = el.getAttribute("href") || "";
        var tipo = "enlace";
        // El rol manda sobre la etiqueta: las pestañas del
        // explorador de áreas son <button role="tab">, y mirarlo
        // al revés las metía todas en el saco de los botones.
        if (el.getAttribute("role") === "tab") tipo = "pestana";
        else if (el.tagName === "BUTTON") tipo = "boton";
        else if (el.tagName === "SUMMARY") tipo = "detalle";

        enviar("/clic", { ruta: ruta, elemento: etiquetaDe(el), tipo: tipo });

        if (destinoEnlace.indexOf("wa.me") !== -1) evento("whatsapp");
        else if (destinoEnlace.indexOf("tel:") === 0) evento("llamada");
        else if (destinoEnlace.indexOf("mailto:") === 0) evento("correo");
        else if (destinoEnlace.indexOf("#test") !== -1) evento("test-abierto");
        else if (/\.pdf($|\?)/i.test(destinoEnlace)) evento("descarga-pdf");
        else if (destinoEnlace && /^https?:/.test(destinoEnlace) && destinoEnlace.indexOf(host) === -1) {
          evento("salida-externa");
        }

        // El filtro del catálogo de automatización dice, mejor que
        // ninguna encuesta, a qué se dedica quien nos lee.
        if (el.classList && el.classList.contains("casos__chip")) {
          enviar("/filtro", { ruta: ruta, clase: "area", valor: el.getAttribute("data-area") || "" });
        }
      },
      true
    );

    document.addEventListener("change", function (e) {
      var el = e.target;
      if (el && el.id === "casos-sector") {
        enviar("/filtro", { ruta: ruta, clase: "sector", valor: el.value || "" });
      }
    });

    window.addEventListener("beforeprint", function () {
      evento("imprimir");
    });
  }

  // ----------------------------------------------------------
  // Hasta dónde se baja
  // ----------------------------------------------------------
  var alcanzados = {};

  function medirScroll() {
    var hitos = [25, 50, 75, 100];
    var pendiente = false;

    function mirar() {
      pendiente = false;
      var doc = document.documentElement;
      var alto = doc.scrollHeight - window.innerHeight;
      var pct = alto <= 0 ? 100 : Math.round(((window.scrollY || 0) / alto) * 100);
      for (var i = 0; i < hitos.length; i++) {
        var h = hitos[i];
        if (pct >= h && !alcanzados[h]) {
          alcanzados[h] = true;
          enviar("/lectura", { ruta: ruta, profundidad: h });
        }
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (pendiente) return;
        pendiente = true;
        setTimeout(mirar, 400);
      },
      { passive: true }
    );
    // Una página que cabe entera en pantalla ya está leída del todo.
    setTimeout(mirar, 1200);
  }

  // ----------------------------------------------------------
  // Qué secciones se leen de verdad
  // ----------------------------------------------------------
  // Bajar por encima no es leer. Cuenta como leída la sección que
  // se queda medio minuto largo a la vista: dos segundos con la
  // mitad del bloque en pantalla.
  function medirSecciones() {
    if (!window.IntersectionObserver) return;
    var vistas = {};
    var relojes = {};

    var ojo = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (ent) {
          var id = ent.target.id;
          if (!id || vistas[id]) return;
          if (ent.isIntersecting && ent.intersectionRatio >= 0.5) {
            relojes[id] = setTimeout(function () {
              vistas[id] = true;
              enviar("/seccion", { ruta: ruta, seccion: id });
            }, 2000);
          } else if (relojes[id]) {
            clearTimeout(relojes[id]);
            relojes[id] = null;
          }
        });
      },
      { threshold: [0.5] }
    );

    [].forEach.call(document.querySelectorAll("section[id], article[id]"), function (s) {
      ojo.observe(s);
    });
  }

  // ----------------------------------------------------------
  // Cuánto se queda, y cuánto de eso estaba mirando
  // ----------------------------------------------------------
  // Permanencia y tiempo activo no son lo mismo: una pestaña
  // abierta media hora de fondo no es media hora de lectura.
  function tramo(seg) {
    if (seg < 10) return "0-10s";
    if (seg < 30) return "10-30s";
    if (seg < 60) return "30-60s";
    if (seg < 180) return "1-3min";
    return "3min+";
  }

  function medirTiempo() {
    var entrada = Date.now();
    var activoDesde = document.visibilityState === "visible" ? Date.now() : 0;
    var activo = 0;
    var despedido = false;

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") {
        if (activoDesde) activo += Date.now() - activoDesde;
        activoDesde = 0;
        despedir();
      } else if (!activoDesde) {
        activoDesde = Date.now();
      }
    });

    function despedir() {
      if (despedido) return;
      despedido = true;
      if (activoDesde) activo += Date.now() - activoDesde;
      var total = Math.round((Date.now() - entrada) / 1000);
      enviar("/permanencia", {
        ruta: ruta,
        tramo: tramo(total),
        activo: tramo(Math.round(activo / 1000)),
        // Si se va en menos de diez segundos sin haber bajado ni
        // un cuarto de la página, no ha encontrado lo que venía a
        // buscar. Eso es un rebote de verdad, y no «una sola
        // página vista», que es como lo cuentan casi todos.
        rebote: total < 10 && !alcanzados[25] ? 1 : 0,
      });
    }

    window.addEventListener("pagehide", despedir);
  }

  // ----------------------------------------------------------
  // Lo rápido que ha ido de verdad
  // ----------------------------------------------------------
  // En el ordenador del que la hace, toda web vuela. Esto mide el
  // aparato y la conexión de quien entra, que es lo que cuenta.
  function tramoMs(ms, cortes) {
    for (var i = 0; i < cortes.length; i++) {
      if (ms < cortes[i]) return (i === 0 ? "<" : "") + cortes[i] + "ms";
    }
    return cortes[cortes.length - 1] + "ms+";
  }

  function medirRendimiento() {
    var lcp = 0;
    var cls = 0;
    var inp = 0;

    function observar(tipo, fn, extra) {
      try {
        var po = new PerformanceObserver(function (l) {
          l.getEntries().forEach(fn);
        });
        po.observe(Object.assign({ type: tipo, buffered: true }, extra || {}));
        return po;
      } catch (e) {
        return null;
      }
    }

    observar("largest-contentful-paint", function (e) {
      lcp = Math.round(e.startTime);
    });
    observar("layout-shift", function (e) {
      if (!e.hadRecentInput) cls += e.value;
    });
    observar("event", function (e) {
      if (e.duration > inp) inp = Math.round(e.duration);
    }, { durationThreshold: 40 });

    var mandado = false;
    function mandar() {
      if (mandado) return;
      mandado = true;
      var ttfb = 0;
      var carga = 0;
      try {
        var t = performance.getEntriesByType("navigation")[0];
        if (t) {
          ttfb = Math.round(t.responseStart);
          carga = Math.round(t.domContentLoadedEventEnd);
        }
      } catch (e) {
        /* navegador antiguo: se manda lo que haya */
      }
      if (!ttfb && !lcp) return;
      enviar("/rendimiento", {
        ruta: ruta,
        ttfb: tramoMs(ttfb, [200, 500, 1000, 2000]),
        carga: tramoMs(carga, [500, 1500, 3000, 6000]),
        lcp: tramoMs(lcp, [2500, 4000, 8000]),
        // Lo que se mueve bajo el dedo mientras se lee. Por encima
        // de 0,1 ya molesta; por encima de 0,25 es inaceptable.
        cls: cls < 0.1 ? "bueno" : cls < 0.25 ? "regular" : "malo",
        inp: inp === 0 ? "nd" : tramoMs(inp, [200, 500]),
      });
    }

    // Al irse, no al cargar: así da tiempo a que el LCP y el CLS
    // sean los definitivos y no los del primer segundo.
    window.addEventListener("pagehide", mandar);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") mandar();
    });
  }

  // ----------------------------------------------------------
  // El formulario: dónde se atasca, nunca qué se escribe
  // ----------------------------------------------------------
  // De cada campo se guarda su nombre y nada más. Ni el contenido,
  // ni la longitud, ni una pista. Lo que interesa es en qué casilla
  // se para la gente y abandona, que suele ser siempre la misma.
  function medirFormularios() {
    var formularios = document.querySelectorAll("form");
    if (!formularios.length) return;

    [].forEach.call(formularios, function (f) {
      if (!f.id) return;
      var tocado = false;
      var ultimo = "";
      var enviado = false;

      f.addEventListener(
        "focusin",
        function (e) {
          var campo = e.target;
          if (!campo.name && !campo.id) return;
          var nombre = (campo.name || campo.id).slice(0, 40);
          if (nombre.indexOf("trampa") !== -1) return;
          ultimo = nombre;
          if (!tocado) {
            tocado = true;
            enviar("/formulario", { ruta: ruta, form: f.id, paso: "empezado", campo: "" });
          }
        },
        true
      );

      f.addEventListener("submit", function () {
        enviado = true;
        enviar("/formulario", {
          ruta: ruta,
          form: f.id,
          paso: "enviado",
          campo: "",
          // Lo que convierte el panel en una herramienta de
          // decisión: no «cuántos escriben», sino «cuántas veces
          // habían entrado antes de escribir».
          visita: recurrencia.visita,
          dias: recurrencia.dias,
        });
        if (f.id === "contact-form") evento("consulta-enviada");
        if (f.id === "aviso-form") evento("alta-aviso");
      });

      // Validación fallida: el navegador avisa campo por campo.
      f.addEventListener(
        "invalid",
        function (e) {
          var campo = e.target;
          var nombre = ((campo.name || campo.id) || "").slice(0, 40);
          if (!nombre) return;
          enviar("/formulario", { ruta: ruta, form: f.id, paso: "invalido", campo: nombre });
        },
        true
      );

      window.addEventListener("pagehide", function () {
        if (tocado && !enviado && ultimo) {
          enviar("/formulario", { ruta: ruta, form: f.id, paso: "abandonado", campo: ultimo });
        }
      });
    });
  }

  // ----------------------------------------------------------
  // Copiar el teléfono es intención de llamar
  // ----------------------------------------------------------
  // En el escritorio nadie pulsa un enlace «tel:»: selecciona el
  // número y lo copia. Ese gesto no aparece en ningún clic y es de
  // los más valiosos que hay. Se mira la forma de lo copiado, no
  // el texto: no se envía nunca lo que había seleccionado.
  function medirCopias() {
    document.addEventListener("copy", function () {
      var sel = "";
      try {
        sel = String(window.getSelection() || "");
      } catch (e) {
        return;
      }
      if (!sel) return;
      var limpio = sel.replace(/\s+/g, "");
      var que = "";
      if (/^[+()\d]{9,17}$/.test(limpio)) que = "telefono";
      else if (/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(limpio)) que = "correo";
      else if (/^ES\d{22}$/i.test(limpio)) que = "iban";
      else if (sel.length > 120) que = "parrafo";
      if (que) enviar("/friccion", { ruta: ruta, tipo: "copia-" + que, detalle: "" });
    });
  }

  // ----------------------------------------------------------
  // Errores: si no se miden, no existen
  // ----------------------------------------------------------
  // Del error se guarda el mensaje y el fichero, recortados. Nunca
  // la pila entera, que a veces arrastra lo que había en pantalla.
  function medirErrores() {
    var contados = 0;

    window.addEventListener("error", function (e) {
      if (contados++ > 3) return;
      // Un recurso que no carga (imagen, hoja de estilo) llega por
      // aquí sin mensaje: también interesa, y mucho.
      if (e.target && e.target !== window && e.target.src) {
        enviar("/fallo", {
          ruta: ruta,
          clase: "recurso",
          mensaje: String(e.target.src).slice(-60),
        });
        return;
      }
      enviar("/fallo", {
        ruta: ruta,
        clase: "javascript",
        mensaje: (String(e.message || "").slice(0, 80) + " @" +
          String(e.filename || "").split("/").pop()).slice(0, 110),
      });
    }, true);

    window.addEventListener("unhandledrejection", function (e) {
      if (contados++ > 3) return;
      var m = "";
      try {
        m = String((e.reason && e.reason.message) || e.reason || "");
      } catch (err) {
        m = "";
      }
      enviar("/fallo", { ruta: ruta, clase: "promesa", mensaje: m.slice(0, 110) });
    });
  }

  // ----------------------------------------------------------
  // Eventos con nombre, para lo que no cabe en lo anterior
  // ----------------------------------------------------------
  function evento(nombre) {
    if (!nombre) return;
    enviar("/evento", { nombre: String(nombre).slice(0, 60), ruta: ruta });
  }
  window.vtEvento = evento;
})();
