// ============================================================
// Valentramites — Catálogo de ayudas y sus cuestionarios
// ------------------------------------------------------------
// Cada ayuda es un objeto con el plazo oficial, las preguntas
// del test y la función que decide el resultado. Para añadir una
// convocatoria nueva basta con añadir otro objeto aquí, una
// tarjeta en subvenciones.html y su página de ficha.
//
// IMPORTANTE: el test es una herramienta de orientación previa.
// No sustituye a las bases oficiales de la convocatoria.
// ============================================================

window.SUBVENCIONES = {
  // ============================================================
  // Ayudas al alquiler de vivienda 2026 — Generalitat Valenciana
  // Bases: Resolución de 25/11/2026 (DOGV 10508, de 04/12/2026).
  // Convocatoria: Resolución de 09/12/2026 (DOGV 10513, de
  // 14/12/2026). Código GVA 113008 · código SIA 3285778.
  // ============================================================
  "gva-alquiler-vivienda-2026": {
    id: "gva-alquiler-vivienda-2026",
    titulo: "Ayudas al alquiler de vivienda del Plan Estatal de Vivienda 2026-2030",
    nombreCorto: "Alquiler de vivienda GVA 2026",
    organismo: "Generalitat Valenciana",
    importeBase: 6000,
    plazo: {
      inicio: "2026-12-15",
      fin: "2026-12-29",
      nota: "Diez días hábiles desde el 15 de diciembre de 2026",
    },

    // La web cierra el test cuando quedan menos de dos días, porque en
    // la mayoría de convocatorias no da tiempo a reunir el expediente.
    // Aquí no aplica: la solicitud es un formulario de la sede con el
    // contrato y los recibos que el solicitante ya tiene en casa, así
    // que se acepta hasta el último día. Decisión del despacho.
    margenMinimo: 0,

    // Esta convocatoria sí admite presentación sin certificado, con
    // la asistencia de personal funcionario habilitado. Decir aquí lo
    // contrario dejaría fuera justo al perfil que más la necesita.
    pasoSiguiente:
      "Según sus respuestas cumple los requisitos que exige la convocatoria. El siguiente paso es " +
      "reunir el contrato, los justificantes bancarios del alquiler desde enero de 2026 y la " +
      "documentación de las circunstancias que puntúan, y presentar antes de que acabe el 29 de diciembre. Se " +
      "puede presentar por sede electrónica con firma digital, con la ayuda de personal funcionario " +
      "habilitado pidiendo cita en el 012, o en el registro del Servicio Territorial de Vivienda.",

    preguntas: [
      {
        id: "contrato",
        tipo: "unica",
        titulo: "¿Qué alquila y dónde?",
        ayuda:
          "La vivienda o la habitación tiene que estar en la Comunitat Valenciana y ser su " +
          "residencia habitual y permanente, con empadronamiento, durante los 24 meses de la " +
          "ayuda. También puede pedirla quien todavía no ha firmado, si está en condiciones de " +
          "hacerlo: se declara el compromiso de firmar en dos meses desde la concesión.",
        opciones: [
          { valor: "vivienda", etiqueta: "Una vivienda completa en la Comunitat Valenciana" },
          { valor: "habitacion", etiqueta: "Una habitación en la Comunitat Valenciana" },
          { valor: "sinFirmar", etiqueta: "Aún no he firmado, pero estoy en condiciones de firmar" },
          { valor: "fuera", etiqueta: "La vivienda está fuera de la Comunitat Valenciana" },
        ],
      },
      {
        id: "renta",
        tipo: "unica",
        titulo: "¿Cuánto paga de alquiler al mes?",
        ayuda:
          "Sin contar garaje, trastero ni otros anejos. Si el contrato solo da un precio total, " +
          "la convocatoria descuenta un porcentaje: la vivienda se considera el 80 % del total " +
          "cuando incluye garaje, el 95 % cuando incluye trastero y el 75 % cuando incluye los " +
          "dos. Si el precio lleva dentro los gastos de comunidad sin desglosar, se estiman en " +
          "un 5 %.",
        opciones: [
          { valor: "hasta600", etiqueta: "Hasta 600 €" },
          { valor: "de600a1000", etiqueta: "Entre 601 y 1.000 €" },
          { valor: "mas1000", etiqueta: "Más de 1.000 €" },
        ],
      },
      {
        id: "edad",
        tipo: "unica",
        titulo: "¿Qué edad tiene?",
        ayuda:
          "Esta línea es la de 36 años en adelante. Por debajo de esa edad solo se admite a " +
          "quien pertenece a un grupo de especial atención; para el resto existe el Bono " +
          "Alquiler Joven, que es otra convocatoria y es incompatible con esta.",
        opciones: [
          { valor: "treintaySeis", etiqueta: "36 años o más" },
          { valor: "joven", etiqueta: "Soy mayor de edad y menor de 36" },
        ],
      },
      {
        id: "grupos",
        tipo: "multiple",
        titulo: "¿Alguna de estas circunstancias?",
        ayuda:
          "Son los grupos de especial atención. Hacen tres cosas a la vez: abren la ayuda a los " +
          "menores de 36 años, suben el límite de ingresos y suman puntos en el reparto. Lo que " +
          "no conste en la solicitud no se puntúa después, así que conviene no dejarse nada.",
        opciones: [
          { valor: "violencia", etiqueta: "Mujer víctima de violencia de género" },
          { valor: "desahucio", etiqueta: "Desahucio, ejecución hipotecaria o dación en pago en los últimos cinco años" },
          { valor: "discapacidad33", etiqueta: "Alguien en casa con discapacidad reconocida del 33 % o más" },
          { valor: "discapacidad65", etiqueta: "Alguien en casa con discapacidad reconocida del 65 % o más" },
          { valor: "terrorismo", etiqueta: "Víctima del terrorismo" },
          { valor: "numerosaGeneral", etiqueta: "Familia numerosa de categoría general" },
          { valor: "numerosaEspecial", etiqueta: "Familia numerosa de categoría especial" },
          { valor: "monoparental", etiqueta: "Familia monoparental" },
          { valor: "erte", etiqueta: "Incluida ahora mismo en un ERTE" },
        ],
      },
      {
        id: "ingresos",
        tipo: "unica",
        titulo: "¿Cuánto sumaron en 2025 los ingresos de todos los que viven en la casa?",
        ayuda:
          "Cuentan todas las personas de la unidad de convivencia, firmen o no el contrato. Se " +
          "mira la suma de la base imponible general y la del ahorro de la renta de 2025, más " +
          "las prestaciones no sujetas a IRPF por su importe íntegro. En el alquiler de " +
          "habitación solo cuentan los ingresos del arrendatario.",
        opciones: [
          { valor: "hasta42", etiqueta: "Menos de 42.000 €" },
          { valor: "de42a46", etiqueta: "Entre 42.000 y 46.200 €" },
          { valor: "de46a50", etiqueta: "Entre 46.200 y 50.400 €" },
          { valor: "mas50", etiqueta: "Más de 50.400 €" },
          { valor: "nose", etiqueta: "No lo sé con exactitud" },
        ],
      },
      {
        id: "situacion",
        tipo: "multiple",
        titulo: "Marque lo que pueda confirmar hoy",
        ayuda:
          "Aquí están las exclusiones que más solicitudes tumban. La del parentesco con el " +
          "casero y la de ser propietario de otra vivienda son las dos que más se pasan por alto.",
        opciones: [
          { valor: "noPropietario", etiqueta: "Nadie de la casa es propietario ni usufructuario de otra vivienda en España" },
          { valor: "noParentesco", etiqueta: "No tengo parentesco de primer ni segundo grado con el casero" },
          { valor: "noSocio", etiqueta: "No soy socio ni partícipe de la entidad arrendadora" },
          { valor: "noPublica", etiqueta: "La vivienda no es del parque público de la Generalitat" },
          { valor: "empadronado", etiqueta: "Estoy empadronado en ella, o lo estaré" },
          { valor: "pagosAlDia", etiqueta: "Tengo pagadas todas las mensualidades y justificantes bancarios desde enero de 2026" },
          { valor: "alCorriente", etiqueta: "Estoy al corriente con Hacienda y con la Seguridad Social" },
          { valor: "sinOtrasAyudas", etiqueta: "No cobro el Bono Alquiler Joven ni otra ayuda al alquiler" },
          { valor: "certificado", etiqueta: "Tengo certificado o firma electrónica" },
        ],
      },
    ],

    etiquetar: function (r) {
      var e = ["Alquiler GVA"];
      if (r.contrato === "habitacion") e.push("Habitación");
      if (r.contrato === "sinFirmar") e.push("Contrato sin firmar");
      if (r.edad === "joven") e.push("Menor de 36");
      var g = r.grupos || [];
      if (g.length) e.push("Grupo de especial atención");
      if (g.indexOf("violencia") !== -1) e.push("Violencia de género");
      if (g.indexOf("desahucio") !== -1) e.push("Desahucio reciente");
      if (g.indexOf("erte") !== -1) e.push("En ERTE");
      if (r.ingresos === "nose") e.push("Ingresos por confirmar");
      if ((r.situacion || []).indexOf("certificado") === -1) e.push("Sin certificado digital");
      return e;
    },

    evaluar: function (r) {
      var bloqueos = [];
      var revisar = [];
      var favorables = [];

      var g = r.grupos || [];
      var s = r.situacion || [];
      var habitacion = r.contrato === "habitacion";
      var tieneGrupo = g.length > 0;

      // --- Territorio y objeto del contrato
      if (r.contrato === "fuera") {
        bloqueos.push(
          "La vivienda tiene que estar en la Comunitat Valenciana y ser su residencia habitual. Esta convocatoria es de la Generalitat Valenciana y no alcanza a otras comunidades."
        );
      }
      if (r.contrato === "sinFirmar") {
        revisar.push(
          "Se puede solicitar sin contrato firmado, pero hay que comprometerse a firmarlo en los dos meses siguientes a la publicación de la concesión en el DOGV y comunicarlo en el mes siguiente a la firma. Si eso no sale, se pierde la ayuda."
        );
      }

      // --- Edad y grupos de especial atención
      if (r.edad === "joven" && !tieneGrupo) {
        bloqueos.push(
          "Por debajo de 36 años esta línea solo admite a quien pertenece a un grupo de especial atención. Para el resto, la vía es el Bono Alquiler Joven, que es otra convocatoria."
        );
      }

      // --- Tope de renta: 1.000 € la vivienda, 600 € la habitación
      if (r.renta === "mas1000") {
        bloqueos.push(
          "El alquiler no puede pasar de 1.000 € al mes. Antes de darlo por perdido merece la pena revisar el contrato: si el precio incluye garaje, trastero o gastos de comunidad, la convocatoria descuenta un porcentaje y el importe que se computa puede quedar por debajo del tope."
        );
      }
      if (habitacion && r.renta === "de600a1000") {
        bloqueos.push(
          "En el alquiler de habitación el tope es de 600 € al mes, no de 1.000 €."
        );
      }

      // --- Límite de ingresos de la unidad de convivencia
      var limite = 42000;
      if (
        g.indexOf("numerosaGeneral") !== -1 ||
        g.indexOf("monoparental") !== -1 ||
        g.indexOf("discapacidad33") !== -1 ||
        g.indexOf("terrorismo") !== -1
      ) {
        limite = 46200;
      }
      if (g.indexOf("numerosaEspecial") !== -1 || g.indexOf("discapacidad65") !== -1) {
        limite = 50400;
      }

      if (r.ingresos === "mas50") {
        bloqueos.push(
          "El tope de ingresos de la unidad de convivencia son 50.400 € al año (6 veces el IPREM), y solo se llega ahí en familias numerosas de categoría especial o con una discapacidad del 65 % o más."
        );
      } else if (r.ingresos === "de46a50" && limite < 50400) {
        bloqueos.push(
          "Con esos ingresos haría falta ser familia numerosa de categoría especial o tener en casa una discapacidad del 65 % o más, que es lo único que sube el límite a 50.400 €. En su caso el tope está en " +
            (limite === 46200 ? "46.200 €" : "42.000 €") +
            "."
        );
      } else if (r.ingresos === "de42a46" && limite < 46200) {
        bloqueos.push(
          "El límite general son 42.000 € al año. Sube a 46.200 € en familias numerosas de categoría general, familias monoparentales, unidades con una discapacidad del 33 % o más y víctimas del terrorismo; a 50.400 € en familias numerosas especiales y discapacidad del 65 % o más."
        );
      } else if (r.ingresos === "nose") {
        revisar.push(
          "Hay que mirar la renta de 2025: la suma de la base imponible general y la del ahorro, más las prestaciones exentas de IRPF por su importe íntegro. Es el dato que decide tanto el derecho a la ayuda como la puntuación, y lo comprobamos nosotros con su declaración."
        );
      }
      if (habitacion) {
        favorables.push(
          "En el alquiler de habitación solo se computan sus ingresos, no los de las demás personas que vivan en la vivienda."
        );
      }

      // --- Exclusiones de la base: se preguntan todas, una a una
      if (s.indexOf("noPropietario") === -1) {
        revisar.push(
          "Ser propietario o usufructuario de otra vivienda en España excluye, salvo que no se pueda disponer de ella por separación o divorcio, o que no sea accesible por la discapacidad de alguien de la casa. Tener solo una parte heredada no cuenta como ser propietario."
        );
      }
      if (s.indexOf("noParentesco") === -1) {
        revisar.push(
          "El parentesco de primer o segundo grado con el arrendador excluye: padres, hijos, hermanos, abuelos, nietos, suegros, yernos, nueras y cuñados. Es la causa de denegación más frecuente en esta ayuda."
        );
      }
      if (s.indexOf("noSocio") === -1) {
        revisar.push(
          "Ser socio o partícipe de la entidad arrendadora excluye, salvo en cooperativas sin ánimo de lucro en régimen de cesión de uso."
        );
      }
      if (s.indexOf("noPublica") === -1) {
        revisar.push("Las viviendas del parque público de la Generalitat, o gestionadas por ella, quedan fuera.");
      }
      if (s.indexOf("empadronado") === -1) {
        revisar.push(
          "La vivienda debe ser la residencia habitual y permanente, con empadronamiento, durante todo el periodo subvencionado."
        );
      }
      if (s.indexOf("pagosAlDia") === -1) {
        revisar.push(
          "Hay que estar al día en el alquiler y acreditarlo con justificantes bancarios desde enero de 2026, o desde el inicio del contrato si es posterior. Los pagos en efectivo sin rastro bancario son un problema."
        );
      }
      if (s.indexOf("alCorriente") === -1) {
        revisar.push("Hay que estar al corriente con Hacienda —estatal y autonómica— y con la Seguridad Social.");
      }
      if (s.indexOf("sinOtrasAyudas") === -1) {
        revisar.push(
          "Es incompatible con el Bono Alquiler Joven y con cualquier otra ayuda pública al alquiler. Sí es compatible con el Ingreso Mínimo Vital y con las prestaciones no contributivas."
        );
      }
      if (s.indexOf("certificado") === -1) {
        revisar.push(
          "Sin certificado digital se puede presentar con la ayuda de personal funcionario habilitado, pidiendo cita en el 012, o en el registro del Servicio Territorial de Vivienda. Con el plazo acabando el 29 de diciembre y las oficinas cerradas el día 24, queda muy poco margen: lo rápido es que presentemos nosotros."
        );
      }

      // --- Lo que juega a favor
      if (tieneGrupo) {
        favorables.push(
          "Pertenecer a un grupo de especial atención suma puntos en el reparto y, según cuál sea, sube el límite de ingresos hasta 46.200 € o 50.400 €."
        );
      }
      if (r.ingresos === "hasta42") {
        favorables.push(
          "Cuanto más bajos son los ingresos de la unidad de convivencia, más puntos se obtienen, y la puntuación es lo que decide el importe mensual y el orden en la lista."
        );
      }
      favorables.push(
        "La dotación es de 67.000.000 €, con diferencia la más alta de las convocatorias que seguimos."
      );
      favorables.push(
        "Son 24 meses de ayuda, contados desde enero de 2026 o desde la primera mensualidad completa del contrato si es posterior."
      );

      var estado = "apto";
      if (bloqueos.length) estado = "no-apto";
      else if (revisar.length) estado = "revisar";

      return {
        estado: estado,
        importe: habitacion ? 3600 : 6000,
        importeTexto: habitacion
          ? "De 50 a 150 € al mes durante 24 meses"
          : "De 100 a 250 € al mes durante 24 meses",
        importeDetalle: habitacion
          ? "En el alquiler de habitación la ayuda es de 150 € al mes con 10 a 12 puntos, 100 € con 7 a 9 y 50 € con 4 a 6. Se concede durante 24 meses, así que el total va de 1.200 a 3.600 €."
          : "En el alquiler de vivienda la ayuda es de 250 € al mes con 10 a 12 puntos, 200 € con 7 a 9 y 100 € con 4 a 6. Se concede durante 24 meses, así que el total va de 2.400 a 6.000 €.",
        bloqueos: bloqueos,
        revisar: revisar,
        favorables: favorables,
      };
    },
  },

  // ============================================================
  // Programa Auto+ — Línea 2 (Ministerio de Industria y Turismo)
  // Ayudas a la compra de vehículo eléctrico para empresas y
  // autónomos. Orden de 22/09/2026; bases en el RD 609/2026.
  // BDNS 931088.
  //
  // Ojo: la BDNS da las fechas de esta convocatoria como nulas.
  // Las de aquí salen del artículo 8 de la Orden, que las fija
  // expresamente: del 1 de octubre al 31 de diciembre de 2026.
  // ============================================================
  "auto-mas-vehiculo-electrico-2026": {
    id: "auto-mas-vehiculo-electrico-2026",
    titulo: "Programa Auto+: ayudas a la compra de vehículo eléctrico (Línea 2)",
    nombreCorto: "Auto+ vehículo eléctrico 2026",
    organismo: "Ministerio de Industria y Turismo",
    importeBase: 0,
    plazo: { inicio: "2026-10-01", fin: "2026-12-31" },

    preguntas: [
      {
        id: "perfil",
        tipo: "unica",
        titulo: "¿A nombre de quién se compraría el vehículo?",
        ayuda:
          "La Línea 2 es la de empresas y autónomos. El tamaño decide el importe: los " +
          "autónomos y las microempresas cobran más que el resto de empresas.",
        opciones: [
          { valor: "autonomo", etiqueta: "Una persona física dada de alta como autónoma" },
          { valor: "micro", etiqueta: "Una microempresa (menos de 10 personas)" },
          { valor: "empresa", etiqueta: "Una empresa de 10 personas o más" },
          { valor: "particular", etiqueta: "Un particular, sin actividad económica" },
          {
            valor: "concesionario",
            etiqueta: "Un concesionario o punto de venta de vehículos (IAE 615.1 o 654.1)",
          },
        ],
      },
      {
        id: "vehiculo",
        tipo: "unica",
        titulo: "¿Qué tipo de vehículo?",
        ayuda: "Son las categorías del permiso de circulación. La furgoneta cobra más que el turismo.",
        opciones: [
          { valor: "M1", etiqueta: "Turismo (M1), hasta nueve plazas" },
          { valor: "N1", etiqueta: "Furgoneta o camión ligero (N1)" },
          { valor: "L3e", etiqueta: "Motocicleta o triciclo (L3e, L4e, L5e)" },
          { valor: "L6e", etiqueta: "Cuadriciclo ligero o pesado (L6e, L7e)" },
          { valor: "otro", etiqueta: "Otro tipo de vehículo" },
        ],
      },
      {
        id: "motor",
        tipo: "unica",
        titulo: "¿Qué tipo de motor tiene?",
        ayuda:
          "El programa exige etiqueta CERO de la DGT. El eléctrico puro cobra el doble que " +
          "el híbrido enchufable.",
        opciones: [
          { valor: "puro", etiqueta: "Eléctrico puro" },
          { valor: "extendido", etiqueta: "Híbrido enchufable o eléctrico de autonomía extendida" },
          { valor: "otro", etiqueta: "Otro: híbrido no enchufable, gasolina, diésel o gas" },
        ],
      },
      {
        id: "precio",
        tipo: "unica",
        titulo: "¿Cuánto cuesta el vehículo?",
        ayuda:
          "Precio de factura con todos los extras y servicios, sin impuestos y ya descontados " +
          "los descuentos comerciales. Marca el porcentaje de ayuda y, en los turismos, hay tope.",
        opciones: [
          { valor: "hasta35", etiqueta: "Hasta 35.000 €" },
          { valor: "de35a45", etiqueta: "Entre 35.000 y 45.000 €" },
          { valor: "mas45", etiqueta: "Más de 45.000 €" },
          { valor: "nose", etiqueta: "Todavía no lo sé" },
        ],
      },
      {
        id: "matricula",
        tipo: "unica",
        titulo: "¿Está ya matriculado, y desde cuándo?",
        ayuda:
          "La matriculación debe haberse hecho en España. El programa admite vehículos nuevos " +
          "y también algunos de pocos meses comprados en concesionario.",
        opciones: [
          { valor: "nuevo", etiqueta: "Será nuevo, o se matriculó por primera vez desde el 1 de enero de 2026" },
          {
            valor: "km0",
            etiqueta:
              "Se matriculó por primera vez desde el 1 de enero de 2025 y no han pasado 12 meses hasta la factura",
          },
          { valor: "viejo", etiqueta: "Se matriculó antes del 1 de enero de 2025" },
          { valor: "fuera", etiqueta: "Se matriculó fuera de España" },
        ],
      },
      {
        id: "forma",
        tipo: "unica",
        titulo: "¿Cómo se va a adquirir?",
        ayuda:
          "El renting y el leasing financiero valen, pero el contrato debe ser de tres años " +
          "como mínimo.",
        opciones: [
          { valor: "compra", etiqueta: "Compra directa" },
          { valor: "renting3", etiqueta: "Renting o leasing, con contrato de tres años o más" },
          { valor: "rentingCorto", etiqueta: "Renting o leasing, con contrato de menos de tres años" },
        ],
      },
      {
        id: "situacion",
        tipo: "multiple",
        titulo: "De lo siguiente, ¿qué tiene ya resuelto?",
        ayuda:
          "Marque únicamente lo que ya cumple. Lo que quede sin marcar no le excluye: " +
          "es lo que hay que resolver antes de presentar.",
        opciones: [
          { valor: "corriente", etiqueta: "Al corriente con Hacienda y con la Seguridad Social" },
          {
            valor: "descuento",
            etiqueta: "El concesionario aplicará en factura el descuento de 1.000 € del Programa Auto+",
          },
          { valor: "sinEncargar", etiqueta: "Todavía no he firmado el pedido ni pagado nada" },
          { valor: "certificado", etiqueta: "Certificado digital para firmar la solicitud" },
        ],
      },
    ],

    etiquetar: function (r) {
      var e = ["Vehículo eléctrico"];
      if (r.perfil === "autonomo") e.push("Autónomo");
      if (r.perfil === "micro") e.push("Microempresa");
      if (r.perfil === "empresa") e.push("Empresa");
      if (r.vehiculo === "N1") e.push("Furgoneta");
      if (r.vehiculo === "M1") e.push("Turismo");
      if (r.forma === "renting3") e.push("Renting o leasing");
      if ((r.situacion || []).indexOf("certificado") === -1) e.push("Sin certificado digital");
      return e;
    },

    evaluar: function (r) {
      var bloqueos = [];
      var revisar = [];
      var favorables = [];

      // --- Motivos de exclusión claros ---
      if (r.perfil === "particular") {
        bloqueos.push(
          "La Línea 2 es la de empresas y autónomos. Un particular sin actividad económica tiene su propia línea en el mismo programa, con otros importes y otro trámite."
        );
      }
      if (r.perfil === "concesionario") {
        bloqueos.push(
          "Los concesionarios y puntos de venta cuyo epígrafe del IAE sea el 615.1 o el 654.1 quedan excluidos expresamente."
        );
      }
      if (r.motor === "otro") {
        bloqueos.push(
          "El programa se restringe a vehículos con etiqueta CERO de la DGT: eléctricos puros, de autonomía extendida e híbridos enchufables."
        );
      }
      if (r.vehiculo === "otro") {
        bloqueos.push(
          "Solo se subvencionan las categorías M1, N1, L3e, L4e, L5e, L6e y L7e. Camiones, autobuses y maquinaria quedan fuera."
        );
      }
      if (r.matricula === "viejo") {
        bloqueos.push(
          "La primera matriculación debe ser posterior al 1 de enero de 2026 si el vehículo es nuevo, o posterior al 1 de enero de 2025 si se compra en concesionario con menos de doce meses."
        );
      }
      if (r.matricula === "fuera") {
        bloqueos.push("La matriculación debe haberse efectuado en España.");
      }
      if (r.forma === "rentingCorto") {
        bloqueos.push(
          "En renting o leasing financiero, el contrato debe tener una duración de tres años como mínimo."
        );
      }
      if (r.vehiculo === "M1" && r.precio === "mas45") {
        bloqueos.push(
          "En los turismos de hasta siete plazas el precio máximo del vehículo es de 45.000 €. Solo se salvan los M1 de ocho y nueve plazas, a los que no se aplica ese tope: si es su caso, dígamelo y lo revisamos."
        );
      }
      if (r.vehiculo === "L3e" && r.precio !== "nose" && r.precio !== "hasta35") {
        bloqueos.push(
          "En motocicletas y triciclos (L3e, L4e, L5e) el precio máximo del vehículo es de 10.000 €."
        );
      }

      // --- Puntos que conviene comprobar, pero que no excluyen ---
      if (r.precio === "nose") {
        revisar.push(
          "Sin el precio no se puede cerrar el importe: decide el porcentaje de ayuda y, en los turismos, si se supera el tope de 45.000 €."
        );
      }
      if (r.matricula === "km0") {
        revisar.push(
          "Al no ser un vehículo nuevo hay que acreditar que se compra en un concesionario o punto de venta del grupo fabricante o importador, y que no han pasado doce meses entre la primera matriculación y la factura."
        );
      }

      var s = r.situacion || [];
      if (s.indexOf("sinEncargar") === -1) {
        revisar.push(
          "Conviene confirmar la fecha de la factura: debe ser igual o posterior a la que fija la convocatoria, así que un pedido antiguo puede quedar fuera."
        );
      }
      if (s.indexOf("descuento") === -1 && (r.vehiculo === "M1" || r.vehiculo === "N1") && r.matricula === "nuevo") {
        revisar.push(
          "En turismos y furgonetas nuevos, la factura debe acreditar un descuento de al menos 1.000 € identificado como del Programa Auto+. Sin ese descuento la ayuda se cae, y es el concesionario quien lo aplica: hay que pactarlo antes de firmar."
        );
      }
      if (s.indexOf("corriente") === -1) {
        revisar.push(
          "Hay que estar al corriente con Hacienda y con la Seguridad Social en el momento de la concesión."
        );
      }
      if (s.indexOf("certificado") === -1) {
        revisar.push(
          "La solicitud se presenta en el sistema telemático del Ministerio con firma electrónica avanzada. Podemos presentarla como representantes."
        );
      }

      // --- Importe estimado -----------------------------------
      // Importe máximo por vehículo (anexo II de la Orden), según
      // tamaño del solicitante y categoría del vehículo.
      var TOPES = {
        pequeno: { M1: 6000, N1: 7500, L3e: 1100, L6e: 1500 },
        grande: { M1: 4500, N1: 5000, L3e: 1100, L6e: 1500 },
      };
      var tabla = r.perfil === "empresa" ? TOPES.grande : TOPES.pequeno;
      var tope = tabla[r.vehiculo] || 0;

      // La ayuda se calcula sumando porcentajes de ese tope.
      var pct = 0;
      if (r.motor === "puro") pct += 50;
      else if (r.motor === "extendido") pct += 25;
      if (r.vehiculo === "M1") pct += r.precio === "hasta35" ? 25 : r.precio === "nose" ? 0 : 15;
      else pct += 25;

      if (r.motor === "puro") {
        favorables.push("El eléctrico puro suma 50 puntos de los 100 posibles; el híbrido enchufable, 25.");
      }
      if (r.vehiculo === "N1") {
        favorables.push("La furgoneta tiene el tope más alto del programa.");
      }
      if (r.perfil === "autonomo" || r.perfil === "micro") {
        favorables.push("Autónomos y microempresas cobran los importes máximos más altos.");
      }

      var euro = function (n) {
        return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      };
      var suelo = Math.round((tope * pct) / 100);
      var techo = Math.round((tope * Math.min(100, pct + 25)) / 100);
      var texto = tope
        ? pct
          ? "Entre " + euro(suelo) + " y " + euro(techo) + " €"
          : "Hasta " + euro(tope) + " €"
        : "Por determinar";

      var estado = "apto";
      if (bloqueos.length) estado = "no-apto";
      else if (revisar.length) estado = "revisar";

      return {
        estado: estado,
        importe: suelo,
        importeTexto: texto,
        importeDetalle:
          "Tope de " + euro(tope) + " € por vehículo; los 25 puntos de diferencia dependen de que el montaje final y la batería sean europeos",
        bloqueos: bloqueos,
        revisar: revisar,
        favorables: favorables,
      };
    },
  },

  // ============================================================
  // Cheque Innovación 2026 — Comunidad de Madrid
  // Normas reguladoras: Acuerdo de 9 de octubre de 2018 del Consejo
  // de Gobierno (BOCM de 17/10/2018). Crédito de 2026 declarado por
  // la Orden 2604/2026. BDNS 929317.
  //
  // Es concesión directa, no una convocatoria con ventana: se puede
  // pedir mientras quede crédito del ejercicio. De ahí que el cierre
  // sea el fin del año presupuestario, y que la ficha insista en que
  // el dinero puede acabarse antes.
  // ============================================================
  "madrid-cheque-innovacion-2026": {
    id: "madrid-cheque-innovacion-2026",
    titulo: "Cheque Innovación 2026 de la Comunidad de Madrid",
    nombreCorto: "Cheque Innovación Madrid 2026",
    organismo: "Comunidad de Madrid",
    importeBase: 0,
    plazo: { inicio: "2026-07-04", fin: "2026-12-31" },

    preguntas: [
      {
        id: "perfil",
        tipo: "unica",
        titulo: "¿Qué tamaño tiene la empresa?",
        ayuda:
          "El programa es para pymes: pequeña, menos de 50 personas y menos de 10 millones; " +
          "mediana, menos de 250 personas y hasta 50 millones de volumen de negocio.",
        opciones: [
          { valor: "pequena", etiqueta: "Pequeña empresa (menos de 50 personas)" },
          { valor: "mediana", etiqueta: "Mediana empresa (menos de 250 personas)" },
          { valor: "grande", etiqueta: "Empresa de 250 personas o más" },
          { valor: "autonomo", etiqueta: "Soy autónomo, persona física, sin sociedad" },
        ],
      },
      {
        id: "centro",
        tipo: "unica",
        titulo: "¿Tiene centro de trabajo en la Comunidad de Madrid?",
        ayuda:
          "Hace falta al menos un centro de trabajo en Madrid desde el que se vayan a desarrollar " +
          "las actividades subvencionadas, y ejercer allí actividad económica de forma habitual.",
        opciones: [
          { valor: "si", etiqueta: "Sí, al menos uno" },
          { valor: "abriendo", etiqueta: "Todavía no, pero vamos a abrirlo" },
          { valor: "no", etiqueta: "No, y no está previsto" },
        ],
      },
      {
        id: "sector",
        tipo: "unica",
        titulo: "¿Diría que su empresa es tecnológica?",
        ayuda:
          "El programa está pensado para pymes de sectores tradicionales que quieren incorporar " +
          "innovación, no para empresas que ya viven de la tecnología.",
        opciones: [
          { valor: "tradicional", etiqueta: "No: somos de un sector tradicional" },
          { valor: "tecnologica", etiqueta: "Sí: nuestro negocio se basa en la tecnología" },
          { valor: "nose", etiqueta: "No sabría decirlo" },
        ],
      },
      {
        id: "actuacion",
        tipo: "unica",
        titulo: "¿Qué tipo de proyecto quiere hacer?",
        ayuda:
          "El tope de la ayuda depende de esto. Si el proyecto incluye varias actuaciones, se " +
          "puede pedir todo junto siempre que formen un mismo proyecto.",
        opciones: [
          {
            valor: "desarrollo",
            etiqueta:
              "Diseño industrial o ingeniería de nuevos productos, o pruebas de concepto y prototipos",
          },
          {
            valor: "producto",
            etiqueta:
              "Estudios de viabilidad, nuevos productos y servicios, transformar procesos de fabricación o software a medida",
          },
          {
            valor: "diagnostico",
            etiqueta:
              "Diagnóstico o plan de innovación, vigilancia tecnológica, o protección de patentes y modelos de utilidad",
          },
          { valor: "nose", etiqueta: "Todavía no lo tengo definido" },
        ],
      },
      {
        id: "gasto",
        tipo: "unica",
        titulo: "¿Cuánto calcula que costará el proyecto?",
        ayuda: "Sin IVA: el impuesto no es gasto subvencionable.",
        opciones: [
          { valor: "hasta15", etiqueta: "Hasta 15.000 €" },
          { valor: "de15a40", etiqueta: "Entre 15.000 y 40.000 €" },
          { valor: "mas40", etiqueta: "Más de 40.000 €" },
          { valor: "nose", etiqueta: "Todavía no lo sé" },
        ],
      },
      {
        id: "situacion",
        tipo: "multiple",
        titulo: "De lo siguiente, ¿qué tiene ya resuelto?",
        ayuda:
          "Marque únicamente lo que ya cumple. Lo que quede sin marcar no le excluye: " +
          "es lo que hay que resolver antes de presentar.",
        opciones: [
          { valor: "corriente", etiqueta: "Al corriente con Hacienda y con la Seguridad Social" },
          { valor: "minimis", etiqueta: "No hemos recibido 200.000 € de minimis en tres ejercicios" },
          { valor: "sinPedir", etiqueta: "No hemos pedido ya el Cheque Innovación este año" },
          { valor: "proveedor", etiqueta: "Sabemos quién nos prestaría el servicio de innovación" },
          { valor: "certificado", etiqueta: "Certificado digital del representante legal" },
        ],
      },
    ],

    etiquetar: function (r) {
      var e = ["Innovación", "Madrid"];
      if (r.perfil === "pequena") e.push("Pequeña empresa");
      if (r.perfil === "mediana") e.push("Mediana empresa");
      if (r.perfil === "autonomo") e.push("Autónomo");
      if (r.sector === "tradicional") e.push("Sector tradicional");
      if (r.centro === "abriendo") e.push("Abriendo centro en Madrid");
      if ((r.situacion || []).indexOf("certificado") === -1) e.push("Sin certificado digital");
      return e;
    },

    evaluar: function (r) {
      var bloqueos = [];
      var revisar = [];
      var favorables = [];

      // --- Motivos de exclusión claros ---
      if (r.perfil === "grande") {
        bloqueos.push(
          "El programa es solo para pymes según el anexo I del Reglamento (UE) 651/2014: menos de 250 personas."
        );
      }
      if (r.centro === "no") {
        bloqueos.push(
          "Hace falta al menos un centro de trabajo en la Comunidad de Madrid desde el que desarrollar las actividades subvencionadas."
        );
      }

      // --- Puntos que conviene comprobar, pero que no excluyen ---
      if (r.perfil === "autonomo") {
        revisar.push(
          "Las normas hablan de «pequeñas y medianas empresas válidamente constituidas». Hay que confirmar con la Comunidad de Madrid si admiten a la persona física sin sociedad: la ficha de la BDNS sí incluye a las personas físicas con actividad económica."
        );
      }
      if (r.centro === "abriendo") {
        revisar.push(
          "El centro de trabajo en Madrid debe existir al presentar la solicitud, no solo estar previsto. Si el plan es abrirlo, conviene ordenar primero esa apertura."
        );
      }
      if (r.sector === "tecnologica") {
        revisar.push(
          "El programa se dirige expresamente a pymes no tecnológicas de sectores tradicionales, y ese extremo hay que acreditarlo. Siendo una empresa tecnológica, conviene consultarlo antes de preparar nada."
        );
      }
      if (r.sector === "nose") {
        revisar.push(
          "Hay que determinar si la empresa se considera no tecnológica y de sector tradicional, porque es un requisito que se acredita con la solicitud."
        );
      }
      if (r.actuacion === "nose") {
        revisar.push(
          "Sin saber qué actuación se pide no se puede fijar el tope: va de 12.000 a 60.000 € según el tipo de proyecto."
        );
      }

      var s = r.situacion || [];
      if (s.indexOf("corriente") === -1) {
        revisar.push("Hay que estar al corriente con Hacienda y con la Seguridad Social.");
      }
      if (s.indexOf("minimis") === -1) {
        revisar.push(
          "La ayuda va por el régimen de minimis: el total recibido por la empresa no puede pasar de 200.000 € en tres ejercicios."
        );
      }
      if (s.indexOf("sinPedir") === -1) {
        revisar.push(
          "Solo se admite una solicitud por empresa y ejercicio, aunque puede abarcar varias actuaciones si forman un mismo proyecto."
        );
      }
      if (s.indexOf("proveedor") === -1) {
        revisar.push(
          "La ayuda financia servicios de innovación prestados por terceros, así que hay que tener identificado al proveedor y su presupuesto."
        );
      }
      if (s.indexOf("certificado") === -1) {
        revisar.push(
          "La solicitud la presenta el representante legal por medios electrónicos. Podemos presentarla en su nombre."
        );
      }

      // --- Importe estimado -----------------------------------
      // Tope por actuación (artículo 12 de las normas reguladoras);
      // sobre el gasto se paga el 80 %, IVA excluido.
      var TOPES = { desarrollo: 60000, producto: 30000, diagnostico: 12000 };
      var tope = TOPES[r.actuacion] || 60000;
      var GASTOS = { hasta15: 15000, de15a40: 40000, mas40: null };
      var gasto = GASTOS[r.gasto];

      var euro = function (n) {
        return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      };

      var importe, texto;
      if (gasto === null) {
        importe = tope;
        texto = "Hasta " + euro(tope) + " €";
        favorables.push("Con ese presupuesto se llega al tope de la actuación.");
      } else if (gasto === undefined) {
        importe = tope;
        texto = "Hasta " + euro(tope) + " €";
      } else {
        importe = Math.min(Math.round(gasto * 0.8), tope);
        texto = "Hasta " + euro(importe) + " €";
      }

      if (r.actuacion === "desarrollo") {
        favorables.push("El diseño industrial y las pruebas de concepto tienen el tope más alto: 60.000 €.");
      }
      if (r.sector === "tradicional") {
        favorables.push("El programa prioriza justamente a las pymes de sectores tradicionales.");
      }

      var estado = "apto";
      if (bloqueos.length) estado = "no-apto";
      else if (revisar.length) estado = "revisar";

      return {
        estado: estado,
        importe: importe,
        importeTexto: texto,
        importeDetalle:
          "El 80 % del gasto, IVA excluido, con un tope de " + euro(tope) + " € para esta actuación",
        bloqueos: bloqueos,
        revisar: revisar,
        favorables: favorables,
      };
    },
  },
};
