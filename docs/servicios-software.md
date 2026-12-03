# Servicios de software y agentes de IA: qué publicar

Documento de trabajo abierto el 3 de noviembre de 2026. Lista de candidatos a publicar en la
web, para repasar uno por uno. **Nada de esto está publicado todavía.**

Regla de este documento: se separa lo que **ya está hecho y se puede demostrar** de lo que
**habría que construir**. Un servicio del segundo grupo no se anuncia como si existiera.

| Estado | Significado |
|---|---|
| ⬜ | sin repasar |
| ✅ | aprobado para publicar |
| ❌ | descartado |
| 🕓 | aprobado, pero más adelante |

---

## Bloque A · Lo que ya existe (prueba, no promesa)

Todo lo de este bloque está construido y funcionando. Se puede enseñar.

### ⬜ 1. Implantación de Odoo sin código facturable

Puesta en marcha completa: apps, localización española, plan contable, impuestos, diarios
bancarios, productos, clientes. **Todo por configuración, cero líneas de código.**

- *Prueba*: la instancia del despacho, con «Count LoC» a 0 facturable.
- *Diferencia real*: Odoo cobra 144 €/año por cada bloque de 100 líneas de código a medida.
  Casi ningún implantador lo dice. La plantilla del sector traía 68 líneas facturables y se
  quitaron. Ese es el argumento de venta: una implantación que no deja factura recurrente oculta.
- *A quién*: pyme de 1 a 15 personas que quiere salir del Excel, y otros despachos.
- *Modelo*: precio cerrado por proyecto.

### ⬜ 2. Cobro recurrente por domiciliación SEPA

Mandatos, lotes de adeudos, generación del fichero pain.008 y envío al banco.

- *Prueba*: remesa BATCH/IN/2026/0001, 1.149,50 € en 19 adeudos.
- *A quién*: cualquier negocio con cuota mensual (academias, clínicas, mantenimientos, gimnasios).
- *Modelo*: precio cerrado de puesta en marcha.

### ⬜ 3. Web conectada al CRM

Formulario que no abre el correo del visitante: entra en el CRM como oportunidad, con el área,
el origen de la visita y el consentimiento fechado.

- *Prueba*: valentramites.com → receptor en Cloudflare → CRM, con 38 comprobaciones automáticas.
- *A quién*: quien ya tiene web y pierde los contactos por el camino.
- *Modelo*: precio cerrado.

### ⬜ 4. Web profesional con despliegue controlado

Sitio estático rápido, tipografías propias (sin terceros), textos legales completos, y dos
ramas: nada llega a producción sin pasar por una copia de revisión.

- *Prueba*: este mismo sitio.
- *A quién*: autónomo o pyme que necesita presencia seria, no una plantilla.
- *Modelo*: precio cerrado + cuota de mantenimiento.

### ⬜ 5. Vigilancia de convocatorias de ayudas

Barrido automático de la Base de Datos Nacional de Subvenciones por región y actividad, con
ficha redactada y plazo verificado contra el boletín oficial.

- *Prueba*: el buscador del repositorio y las once fichas publicadas.
- *A quién*: otros despachos y asociaciones empresariales; también producto propio.
- *Modelo*: cuota mensual.
- *Ojo*: aquí el trabajo humano no es el barrido, es **leer las bases y verificar el plazo**.
  Eso no se automatiza sin responsabilidad. Hay que decidir si se vende el aviso o el aviso
  ya revisado, porque el precio y el riesgo son distintos.

---

## Bloque B · Los cinco agentes

Lista fijada por el despacho el 3 de noviembre de 2026. Sustituye a los puntos 6 a 11 de la
primera versión de este documento. **Ninguno está construido todavía.**

| # | Agente | Qué hace | Estado |
|---|---|---|---|
| A1 | **Comercial y atención al cliente** | Atiende WhatsApp y web, responde, prepara presupuestos, recoge solicitudes y agenda | ⬜ en repaso |
| A2 | **Administrativo** | Lee facturas, clasifica documentos, extrae datos, prepara informes | ⬜ |
| A3 | **Conocimiento interno** | Conoce documentos, procedimientos, tarifas y políticas; el equipo le pregunta | ⬜ |
| A4 | **Ventas y CRM** | Registra oportunidades, hace seguimientos, actualiza clientes, prepara comunicaciones | ⬜ |
| A5 | **Gestión y reservas** | Citas, reservas, cancelaciones, disponibilidad y recordatorios | ⬜ |

### Lo que hay que decidir sobre el conjunto, no sobre cada uno

**Se solapan.** A1 agenda citas y A5 gestiona citas. A1 recoge solicitudes y A4 registra
oportunidades. Publicados como cinco productos independientes, el cliente no sabrá cuál
comprar y nosotros acabaremos vendiendo tres veces lo mismo.

Propuesta: **dos que miran afuera y tres que miran adentro.**

- **De cara al cliente**: A1 (habla) y A5 (agenda). Se venden juntos o A1 incluye lo básico de A5.
- **De cara al equipo**: A2 (papel), A3 (saber) y A4 (cartera).

Así son cinco capacidades y dos conversaciones de venta, que es lo que un comprador entiende.

**El diagnóstico sigue haciendo falta.** Era el punto 6 y lo mantengo como paso previo, no como
producto: ningún cliente debería contratar un agente sin que antes alguien haya mirado cómo
trabaja. Si se publica, se publica como «primero miramos, luego montamos».

---

### A1 · Agente comercial y atención al cliente

El más vendible de los cinco, y el que más fácil es hacer mal.

#### Qué hace

1. Atiende en WhatsApp y en el chat de la web, a cualquier hora.
2. Responde con la información del negocio: qué hace, qué cuesta lo que tiene tarifa, cómo se
   trabaja, dónde está, cuándo abre.
3. Pregunta lo imprescindible para entender qué necesita quien escribe.
4. Agenda la cita en el calendario real, con su hueco libre.
5. Deja la ficha en el CRM con la conversación, el canal y el consentimiento fechado.
6. Cuando no sabe, lo dice y pasa el asunto a una persona.

#### Qué no hace nunca

Esta lista no es prudencia: es lo que hace que el servicio se pueda vender sin miedo.

- **No cierra precios.** Lo de «prepara presupuestos» hay que acotarlo: el agente redacta un
  **borrador** con la tarifa publicada y lo deja para que una persona lo valide y lo envíe. Un
  precio dicho por el agente es un precio ofrecido por el negocio, y de ahí no se sale diciendo
  que se equivocó la máquina.
- **No asesora.** Ni fiscal, ni jurídica, ni médica, ni nada que dependa del caso concreto.
  Informa y agenda; el criterio lo pone el profesional.
- **No cobra ni cierra ventas.**
- **No finge ser humano.** Dice que es un asistente en el primer mensaje.

#### Qué hace falta del cliente antes de empezar

Si no tiene esto, el agente no puede funcionar y conviene saberlo antes de cobrar:

- Tarifa escrita, con lo que entra y lo que no.
- Las veinte preguntas que de verdad le hacen, con la respuesta buena.
- Horario y calendario de citas accesible.
- Quién recibe lo que el agente no sabe resolver, y en cuánto tiempo contesta.

#### Qué hay que montar por nuestra parte

| Pieza | Estado |
|---|---|
| Puente del formulario web al CRM | **ya lo tenemos** (punto 3 del bloque A) |
| Chat en la web | nuevo, pero sencillo |
| Agenda de citas | Odoo Citas ya está instalado; falta conectarlo |
| WhatsApp | **la pieza con dependencia externa**: ver abajo |
| Registro de conversaciones y escalado | nuevo |

**WhatsApp no es gratis ni inmediato.** La aplicación gratuita de WhatsApp Business no se puede
automatizar de forma oficial. Hace falta la API de WhatsApp Business, que exige cuenta de
empresa verificada en Meta, un número dedicado y pagar por conversación. Odoo Enterprise trae
módulo de WhatsApp, lo que ahorraría intermediario: **hay que comprobar si está disponible en
nuestra instancia antes de prometer plazos**. Mientras no esté resuelto, A1 se puede vender
solo con el chat de la web.

#### Dos obligaciones legales que conviene convertir en argumento

- **Avisar de que es una máquina.** El reglamento europeo de inteligencia artificial exige
  decirle a la persona que está hablando con un sistema de IA. Es exigible desde agosto de 2026.
- **Declarar el tratamiento.** Las conversaciones son datos personales, y en WhatsApp el
  intermediario es Meta. Hay que decirlo en la política de privacidad del cliente, fijar cuánto
  se conservan y firmar el encargo de tratamiento.

Un despacho que entrega esto resuelto de serie vende algo que un desarrollador suelto no suele
ni mencionar. **Es la mejor baza que tenemos en este servicio**, más que la técnica.

#### Precio propuesto

Alta cerrada + cuota mensual que incluya el consumo, para que el cliente no reciba una factura
variable que no entiende. Cifras a cerrar al repasar el bloque de precios.

#### Riesgos que hay que vigilar

- Que se invente un precio o un plazo. Se ataja con la regla de no cerrar precios y con un
  guion de respuestas cerrado para lo que tenga tarifa.
- Que el cliente espere que resuelva todo y se lleve una decepción. Se ataja prometiendo menos
  en la web de lo que hace.

---

### A2 a A5

Pendientes de repasar. Se definen igual que A1: qué hace, qué no hace nunca, qué hace falta del
cliente, qué hay que montar, obligaciones legales, precio y riesgos.

## Bloque C · Lo que recomiendo no publicar

### ⬜ C1. «Desarrollo a medida» sin más

Aplicaciones móviles, tiendas online, cualquier cosa que pida el cliente. Es un pozo de horas,
no hay nada que enseñar y se compite por precio contra gente que tiene equipo. Mejor decir no.

### ⬜ C2. Agentes que decidan solos en materia fiscal o laboral

Un agente que calcule una cuota, clasifique un gasto como deducible o conteste a una
notificación es responsabilidad profesional del colegiado. No se publica.

### ⬜ C3. Soporte 24/7 o compromiso de disponibilidad

Siendo una persona, prometerlo es prometer lo que no se puede cumplir. Horario de respuesta
claro y honesto en su lugar.

---

## Dos cosas que hay que resolver antes de publicar

### Dónde va

Mi recomendación: **una quinta área dentro de Valentramites**, no una marca nueva. La
combinación que casi nadie ofrece es la de las dos manos: **un ingeniero de ciencia de datos
e inteligencia artificial montándolo y una asesoría detrás** que sabe qué obligaciones genera
lo que se monta. Una marca nueva empieza de cero. Si más adelante crece, se separa.

> **Corregido el 3 de noviembre de 2026.** La primera versión de este documento y de la
> página web atribuían el desarrollo al economista colegiado. Es falso: el desarrollo lo
> lleva el ingeniero. Retirado de los dos sitios.

### El alta de actividad

Los servicios informáticos no entran en el epígrafe de la actividad de asesoría. Antes de
facturar el primero hay que mirar el alta de IAE y, con ella, si esas facturas llevan o no
retención de IRPF: la actividad empresarial y la profesional no se tratan igual. Es su terreno,
pero conviene no descubrirlo con la primera factura emitida.

---

## Estado de la página web (4 de noviembre de 2026)

**Publicada.** `public/automatizacion.html` está en valentramites.com, y las cuatro franjas de
la portada —la ficha de la cabecera, la pestaña 05 del explorador, su panel y la banda de
promoción— también. Se retiraron las marcas `NO-PUBLICAR` y `<!-- BORRADOR -->`.

El despacho confirmó las tres cifras de precio tal como estaban propuestas: **290 €** de
diagnóstico (se descuenta entero del montaje), **desde 690 €** de puesta en marcha por agente
y **desde 79 €/mes** de cuota. También confirmó que el 613 95 02 55 tiene WhatsApp activo.

Los mecanismos de borrador siguen en el flujo de producción, sin usar, para la próxima vez.

Queda abierto, y no impide vender:

| Qué | Quién decide |
|---|---|
| Confirmar que WhatsApp es viable en la instancia de Odoo | comprobación técnica |
| Resolver el alta de IAE de la actividad informática | el despacho, antes de facturar el primero |

Las ilustraciones se generan con `python -I marca/ilustraciones.py`; no se editan a mano.

---

## Demostraciones de los agentes (3 de noviembre de 2026)

Cada ficha de agente lleva una escena que reproduce su flujo. Es lo que mejor explica el
servicio: enseña el trabajo hecho en lugar de describirlo.

**Cada escena tiene tres versiones**, una por sector, con pestañas para cambiar de una a otra.
El visitante elige la suya y la ve con sus palabras. Quince escenas en total:

| Agente | Taller / primera | Segunda | Tercera |
|---|---|---|---|
| 01 Atención | Taller: la ITV de un sábado a las 21:46 | Clínica dental: una urgencia que no se diagnostica | Academia: precio, horario y plaza reservada |
| 02 Agenda | Fisioterapia: sesión de 45 min y bono | Peluquería: un color cae y entran dos cortes | Taller: reparto por foso, no por reloj |
| 03 Administración | Facturas: 40 → 35 registradas + 5 apartadas | Albaranes: faltan 3 cajas, reclamación redactada | Notificaciones: 18 clasificadas, 4 con plazo |
| 04 Conocimiento | Gestoría: tarifa de un cambio de titularidad | Taller: qué cubre la garantía a los 3 años | Comercio: devolución de web en tienda |
| 05 Ventas | Instalaciones: presupuesto del día 1 al 16 | Contratos anuales: aviso a 60 días | Mayorista: el cliente que lleva 6 meses sin pedir |

Arrancan solas al entrar en pantalla y se repiten con el botón. Si el visitante pide menos
movimiento, se retira el botón y se queda la ilustración.

Esto sustituye a la lista de «el mismo agente en otros negocios» que había en texto al lado:
decía lo mismo y le quitaba sitio a la escena.

### Por qué no se han usado Rive, Motion, React Flow ni Lottie

Se valoraron. Quedan descartadas **para esta web**, no en general:

- **React Flow** exige React. Esta web es HTML, CSS y JavaScript sin empaquetador, y se publica
  por FTP con las rutas versionadas. Meter React para dibujar cinco diagramas obligaría a montar
  una compilación y a rehacer el despliegue entero.
- **Rive** tiene runtime para web sin React, pero los archivos `.riv` se dibujan en su editor.
  No se pueden generar desde aquí, así que haría falta que alguien los diseñara a mano.
- **Lottie** necesita animaciones ya hechas; las de la biblioteca pública tienen cada una su
  licencia y ninguna habla de tarifas, plazos ni facturas de esta casa.
- **Motion** sí vale sin React y era la única que merecía una segunda mirada. Se le dio, el
  3 de diciembre de 2026, y se retiró el mismo día: ver abajo.

Las cinco escenas juntas son **24 KB** sin comprimir: 15 de guion y 9 de estilos. Un runtime
de animación solo empieza por encima de los 50, y React con React Flow pasa de 200 antes de
dibujar nada. Y lo que de verdad importa: el contenido de las escenas es nuestro, con
nuestras tarifas y nuestros plazos. Eso es lo que hace que una demostración venda.

### Motion: probado y retirado (3 de diciembre de 2026)

No se quedó en una estimación. Se integró de verdad en la página de automatización —la
variante «mini» de Motion 14.14.0, MIT, servida desde el propio dominio porque la política
de contenido no admite guiones de un CDN— y se animaron dos cosas: la entrada del panel al
cambiar de pestaña, con los pasos del recorrido en cascada, y las fichas que aparecen al
ampliar el catálogo.

Funcionaba. Y aun así se retiró, porque los números no lo justifican:

| | gzip |
|---|---|
| `motion-mini.js` | 13.489 bytes |
| `animaciones.js` (el enganche) | 2.087 bytes |
| JavaScript de la página | 34.412 → 49.988 (**+45 %**) |
| La página entera | ~72 KB → ~87 KB (**+21 %**) |

Quince kilobytes por dos cascadas que el visitante ve, con suerte, una vez. La página ya
tiene una transición de 0,4 s en CSS al cambiar de pestaña, que cuesta cero y se nota casi
lo mismo.

**Lo que sí merece la pena conservar de aquel intento**, y queda hecho: los paneles de los
agentes llevaban la clase `.reveal`, que deja un bloque a opacidad 0 hasta que el observador
lo ve al bajar por la página. Un panel escondido tras una pestaña no lo ve nunca, así que al
abrir su pestaña habría quedado **invisible**. Se les quitó al integrar Motion y se queda
quitado: un panel de pestaña no aparece «al bajar», aparece cuando se pulsa.

**Si vuelve a plantearse**, que no debería sin un motivo nuevo: el enganche estaba montado
para no romper nada —el módulo publicaba `window.vtAnim` y los guiones de siempre lo
llamaban solo si existía— y esa forma es la correcta. Lo que falla no es el cómo, es el
cuánto. Está en el historial, en el commit «Animar con Motion el cambio de pestaña y el
catálogo».

### Si en algún momento se quiere Rive

Tendría sentido para una sola cosa: **un asistente animado reaccionando al visitante**. Eso sí
es difícil de hacer a mano y es lo que esa herramienta hace mejor. Requiere que alguien diseñe
el personaje en su editor.

### Retirado el 3 de noviembre de 2026

- **La sección «Prueba»** (las cifras 0, 19 y 38 de la propia casa). Decisión del despacho.
- **El aviso de que los precios eran orientativos.** Siguen sin confirmar en este documento,
  pero ya no se avisa en la página.

### Las escenas, rehechas como pantallas reales (3 de noviembre de 2026)

Encargo del despacho: *«las escenas deben ser lo más fiel posible a la realidad para que el
cliente, cuando las vea, pueda sentir que está viendo una demo de cómo será en su negocio el
agente funcionando»*.

Se miraron productos reales antes de dibujar nada: la agenda de Odoo Citas, el patrón de
calendario semanal con franjas y bloques de color, y las bandejas de los capturadores de
facturas (documento a un lado, campos extraídos al otro).

| Escena | Qué imita ahora |
|---|---|
| 01 y 04 | Una conversación: cabecera con avatar y canal, píldora de fecha, burbujas con hora, dobles marcas de entregado, barra de escribir |
| 02 | Una agenda semanal: navegación de semana, días con número, columna de horas, bloques proporcionales a la duración, colores por servicio y leyenda |
| 03 | Una bandeja de documentos: contador «12 de 40», el documento con sus líneas y su total a la izquierda, los campos extraídos con su visto a la derecha |
| 05 | Un embudo de CRM: columnas con el total de cada una, fichas con importe, responsable y fecha de la próxima gestión |

La maqueta de la cabecera usa **las mismas piezas** que la escena del agente 01: lo que se
promete arriba es exactamente lo que se enseña abajo.

### Pendiente: enlazar con el resto de servicios

Encargo del despacho, para después: relacionar los agentes con la asesoría de siempre
—contabilidad, fiscal, laboral—. La idea a desarrollar es que el agente administrativo
alimenta la contabilidad que ya lleva el despacho, de modo que el cliente no compra una
herramienta suelta sino menos trabajo dentro de un servicio que ya tiene contratado.

---

## En la portada (4 de noviembre de 2026)

Automatización pasa a ser **la quinta área de servicio** del despacho, no una página suelta.
`automatizacion.html` se queda como el sitio donde se explica a fondo.

| Dónde | Qué hay |
|---|---|
| Selector del hero | Quinta ficha, «Automatización e IA», con distintivo de nuevo |
| Explorador de servicios | Quinta pestaña, con los cinco agentes en acordeón y enlace a la página |
| Debajo de los servicios | Franja azul con los cinco agentes y las dos llamadas a la acción |
| Menú y pie | Enlace a la página |

**El enganche con la asesoría está escrito en dos sitios**, que era lo que faltaba: en el
acordeón del agente administrativo («alimenta la contabilidad que ya le llevamos desde aquí»)
y en la franja («si además le llevamos la contabilidad, el trabajo que quitan se nota por los
dos lados»).

### Cómo se evita que salga a producción antes de tiempo

La página sigue marcada `NO-PUBLICAR`, pero eso solo retira páginas enteras, y la pestaña del
área es un `<button>`, no un enlace: en producción habría quedado un área sin su página.

Se añaden dos cosas al flujo de producción:

1. **Bloques de borrador.** Lo que va entre `<!-- BORRADOR -->` y `<!-- /BORRADOR -->`
   desaparece al publicar. Los cuatro trozos de portada van marcados así.
2. **Los enlaces se retiran enteros.** Antes se borraba la línea que contuviera el enlace, lo
   que obligaba a escribirlos en una sola línea; un enlace con un icono dentro habría dejado el
   icono suelto. Ahora se quita el elemento `<a>` completo.

Probado sobre una copia real del sitio: la portada publicada sale con cuatro áreas, cuatro
fichas y cuatro paneles, sin una sola mención a automatización y con todas las etiquetas
equilibradas.
