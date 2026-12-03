-- ============================================================
-- Valentramites — Medición de visitas
-- ------------------------------------------------------------
-- Tablas de contadores. Ni una columna con un identificador: no
-- hay IP, ni cookie, ni huella, ni identificador de sesión. Cada
-- fila es una combinación de características y un número.
--
--   wrangler d1 execute valentramites-visitas --remote --file=schema.sql
--
-- El fichero es idempotente: se puede volver a ejecutar sobre una
-- base que ya tiene datos sin perder nada.
-- ============================================================

-- Páginas vistas y visitas.
CREATE TABLE IF NOT EXISTS visitas (
  dia         TEXT    NOT NULL,   -- 2026-11-16 (UTC)
  hora        INTEGER NOT NULL,   -- 0..23 (UTC)
  ruta        TEXT    NOT NULL,   -- /subvenciones.html, sin parámetros ni ancla
  referente   TEXT    NOT NULL,   -- solo el dominio, o 'directo'
  pais        TEXT    NOT NULL,   -- código de dos letras que deduce Cloudflare
  dispositivo TEXT    NOT NULL,   -- movil | tableta | escritorio | nd
  entorno     TEXT    NOT NULL,   -- produccion | pruebas
  paginas     INTEGER NOT NULL DEFAULT 0,
  visitas     INTEGER NOT NULL DEFAULT 0,  -- sesiones que empezaron aquí
  PRIMARY KEY (dia, hora, ruta, referente, pais, dispositivo, entorno)
);
CREATE INDEX IF NOT EXISTS visitas_dia ON visitas (entorno, dia);

-- Acciones con nombre: enviar el formulario, pulsar WhatsApp…
CREATE TABLE IF NOT EXISTS eventos (
  dia     TEXT    NOT NULL,
  ruta    TEXT    NOT NULL,
  nombre  TEXT    NOT NULL,
  entorno TEXT    NOT NULL,
  veces   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, ruta, nombre, entorno)
);
CREATE INDEX IF NOT EXISTS eventos_dia ON eventos (entorno, dia);

-- Dónde se pulsa. El "elemento" es el texto visible del enlace o
-- botón, recortado. No se guardan coordenadas: con una web que se
-- adapta a la pantalla no significan nada.
CREATE TABLE IF NOT EXISTS clics (
  dia      TEXT    NOT NULL,
  ruta     TEXT    NOT NULL,
  elemento TEXT    NOT NULL,
  tipo     TEXT    NOT NULL,   -- enlace | boton | pestana | detalle
  entorno  TEXT    NOT NULL,
  veces    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, ruta, elemento, tipo, entorno)
);
CREATE INDEX IF NOT EXISTS clics_dia ON clics (entorno, dia);

-- Hasta dónde se baja en cada página: 25, 50, 75 o 100 %.
CREATE TABLE IF NOT EXISTS lectura (
  dia          TEXT    NOT NULL,
  ruta         TEXT    NOT NULL,
  profundidad  INTEGER NOT NULL,
  entorno      TEXT    NOT NULL,
  veces        INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, ruta, profundidad, entorno)
);
CREATE INDEX IF NOT EXISTS lectura_dia ON lectura (entorno, dia);

-- Cuánto se queda la gente, por tramos. No se guarda el segundo
-- exacto: el tramo dice lo mismo y no individualiza a nadie.
CREATE TABLE IF NOT EXISTS permanencia (
  dia     TEXT    NOT NULL,
  ruta    TEXT    NOT NULL,
  tramo   TEXT    NOT NULL,   -- '0-10s' | '10-30s' | '30-60s' | '1-3min' | '3min+'
  entorno TEXT    NOT NULL,
  veces   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, ruta, tramo, entorno)
);
CREATE INDEX IF NOT EXISTS permanencia_dia ON permanencia (entorno, dia);

-- Dimensiones de poca variedad, todas en una tabla para no
-- multiplicar las filas de "visitas". Se cuentan una vez por
-- visita, no por página.
CREATE TABLE IF NOT EXISTS contexto (
  dia     TEXT    NOT NULL,
  clase   TEXT    NOT NULL,   -- navegador | sistema | idioma | campana
  valor   TEXT    NOT NULL,
  entorno TEXT    NOT NULL,
  veces   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, clase, valor, entorno)
);
CREATE INDEX IF NOT EXISTS contexto_dia ON contexto (entorno, dia);

-- ============================================================
-- Ampliación (diciembre 2026)
-- ------------------------------------------------------------
-- Con el consentimiento del visitante se mide bastante más. Lo
-- que NO cambia: aquí sigue sin haber una sola columna con un
-- identificador. El número al azar que distingue a quien vuelve
-- vive en el navegador del visitante y no sale de ahí; lo que
-- llega al servidor es «esta es su tercera visita», no quién es.
-- Por eso estas tablas siguen siendo contadores: de ninguna de
-- ellas se puede reconstruir la navegación de una persona.
--
--   wrangler d1 execute valentramites-visitas --remote --file=schema.sql
-- ============================================================

-- El camino: de qué página a qué página. Con esto se ve por dónde
-- se entra, por dónde se abandona y qué página lleva a contactar.
CREATE TABLE IF NOT EXISTS recorrido (
  dia     TEXT    NOT NULL,
  desde   TEXT    NOT NULL,   -- '(entrada)' si es la primera de la visita
  hasta   TEXT    NOT NULL,
  entorno TEXT    NOT NULL,
  veces   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, desde, hasta, entorno)
);
CREATE INDEX IF NOT EXISTS recorrido_dia ON recorrido (entorno, dia);

-- Qué secciones se leen de verdad: medio bloque en pantalla
-- durante dos segundos. Bajar por encima no cuenta.
CREATE TABLE IF NOT EXISTS secciones (
  dia      TEXT    NOT NULL,
  ruta     TEXT    NOT NULL,
  seccion  TEXT    NOT NULL,
  entorno  TEXT    NOT NULL,
  veces    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, ruta, seccion, entorno)
);
CREATE INDEX IF NOT EXISTS secciones_dia ON secciones (entorno, dia);

-- Lo rápido que va en el aparato de quien entra, por tramos.
CREATE TABLE IF NOT EXISTS rendimiento (
  dia     TEXT    NOT NULL,
  ruta    TEXT    NOT NULL,
  metrica TEXT    NOT NULL,   -- ttfb | carga | lcp | cls | inp
  tramo   TEXT    NOT NULL,
  entorno TEXT    NOT NULL,
  veces   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, ruta, metrica, tramo, entorno)
);
CREATE INDEX IF NOT EXISTS rendimiento_dia ON rendimiento (entorno, dia);

-- El formulario, paso a paso. En "campo" va el NOMBRE de la
-- casilla, jamás lo que se escribió dentro.
CREATE TABLE IF NOT EXISTS formularios (
  dia     TEXT    NOT NULL,
  form    TEXT    NOT NULL,
  paso    TEXT    NOT NULL,   -- empezado | invalido | abandonado | enviado
  campo   TEXT    NOT NULL,
  entorno TEXT    NOT NULL,
  veces   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, form, paso, campo, entorno)
);
CREATE INDEX IF NOT EXISTS formularios_dia ON formularios (entorno, dia);

-- Lo que no funciona: clics repetidos, clics en cosas que parecen
-- botones y no lo son, rebotes, y el teléfono copiado (que es lo
-- contrario de fricción, pero se mide igual porque es un gesto).
CREATE TABLE IF NOT EXISTS friccion (
  dia     TEXT    NOT NULL,
  ruta    TEXT    NOT NULL,
  tipo    TEXT    NOT NULL,
  detalle TEXT    NOT NULL,
  entorno TEXT    NOT NULL,
  veces   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, ruta, tipo, detalle, entorno)
);
CREATE INDEX IF NOT EXISTS friccion_dia ON friccion (entorno, dia);

-- Errores de JavaScript y recursos que no cargan. Sin esto, una
-- página rota puede estar meses rota sin que nadie se entere.
CREATE TABLE IF NOT EXISTS fallos (
  dia      TEXT    NOT NULL,
  ruta     TEXT    NOT NULL,
  clase    TEXT    NOT NULL,   -- javascript | promesa | recurso
  mensaje  TEXT    NOT NULL,
  entorno  TEXT    NOT NULL,
  veces    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, ruta, clase, mensaje, entorno)
);
CREATE INDEX IF NOT EXISTS fallos_dia ON fallos (entorno, dia);

-- Los filtros que se eligen. El del catálogo de automatización
-- dice a qué se dedica quien nos lee mejor que cualquier encuesta.
CREATE TABLE IF NOT EXISTS filtros (
  dia     TEXT    NOT NULL,
  ruta    TEXT    NOT NULL,
  clase   TEXT    NOT NULL,
  valor   TEXT    NOT NULL,
  entorno TEXT    NOT NULL,
  veces   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, ruta, clase, valor, entorno)
);
CREATE INDEX IF NOT EXISTS filtros_dia ON filtros (entorno, dia);

-- Tiempo con la página de verdad delante, descontando la pestaña
-- abierta de fondo. "permanencia" guarda el total; esta, el activo.
CREATE TABLE IF NOT EXISTS tiempo (
  dia     TEXT    NOT NULL,
  ruta    TEXT    NOT NULL,
  tramo   TEXT    NOT NULL,
  entorno TEXT    NOT NULL,
  veces   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, ruta, tramo, entorno)
);
CREATE INDEX IF NOT EXISTS tiempo_dia ON tiempo (entorno, dia);
