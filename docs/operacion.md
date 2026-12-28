# Operación

Cómo se hacen las cosas del día a día.

## Publicar

```bash
git checkout pruebas          # aquí se trabaja
# … cambios …
git add -A && git commit -m "…" && git push
```

Eso publica en la **copia de revisión**: https://gallartalvaro.github.io/web-fabian-gestoria/

Cuando esté conforme:

```bash
git checkout main && git merge pruebas && git push && git checkout pruebas
```

Eso publica en **valentramites.com**, en un par de minutos. El resultado de cada publicación se
ve en la pestaña *Actions* del repositorio.

> `main` recibe también commits automáticos de la vigilancia (`Anotar las convocatorias ya
> revisadas [skip ci]`). Si un push a `main` se rechaza, haga `git fetch && git merge origin/main`
> y vuelva a subir.

## Añadir una convocatoria

1. **Un objeto en `public/js/subvenciones-data.js`** con `titulo`, `nombreCorto`, `organismo`,
   `plazo` (fechas `AAAA-MM-DD`), `preguntas`, `evaluar()` y `etiquetar()`.
2. **Duplicar una ficha** (`public/ayuda-*.html`), actualizar el contenido y poner el
   identificador en `<div class="wiz" id="wizard" data-grant="…">`.
3. **Una tarjeta en `public/subvenciones.html`** con `data-convocatoria` y los `data-plazo`.
4. Añadir la página a la lista de comprobación de los dos flujos de `.github/workflows/`.
5. **Su dirección canónica en el `<head>`**, junto al `theme-color`:
   `<link rel="canonical" href="https://valentramites.com/ayuda-….html">`. Sin ella la
   publicación se detiene, porque el mapa del sitio saca de ahí las direcciones.
6. **Rehacer el mapa del sitio** y guardarlo con el resto del cambio:

   ```
   node herramientas/mapa-del-sitio.mjs
   ```

   La publicación lo rehace igualmente, así que olvidarlo no rompe nada; es solo para que el
   archivo del repositorio diga la verdad.

Los plazos se calculan solos: no escriba «quedan N días» en ningún texto.

> **Si la convocatoria admite presentación sin certificado digital** —con asistencia de
> funcionario habilitado, o en papel— añada al objeto un campo `pasoSiguiente` con el texto
> que debe salir en el resultado del test. Sin ese campo se usa el de siempre, que dice que
> la sede solo admite firma digital, y que es cierto en casi todas pero no en todas.

> **El test se cierra solo cuando quedan menos de dos días**, porque en la mayoría de
> convocatorias no da tiempo a reunir el expediente y aceptar el encargo sería prometer algo
> que no se puede cumplir. Si una admite presentarse hasta el final —un formulario de sede con
> documentos que el cliente ya tiene— póngale `margenMinimo: 0` y seguirá activa el último día.
> Es una decisión de despacho, no técnica: con cero, quien entre el último día espera que se
> presente ese mismo día. El valor se aplica en la ficha y en la tarjeta del listado a la vez;
> no hay que tocar el HTML.

> **Si el plazo todavía no tiene fecha** —típico de las municipales: «20 días desde la
> publicación en el BOP»— ponga `plazo: { inicio: null, fin: null, nota: "…" }` y en el HTML
> un `data-plazo` **sin** `data-inicio` ni `data-fin`, con `data-nota`. La convocatoria se
> anuncia como «Pendiente de apertura» y el test sigue funcionando. No invente una fecha.

Criterio de redacción del test: ver [decisiones.md](decisiones.md#el-test-no-descarta-a-la-ligera).

## Retirar una convocatoria cerrada

La web no deja desfasada una convocatoria cuyo plazo ha vencido: la tarjeta desaparece sola del
listado dos días después del cierre. Lo que sigue en pie es la ficha, que ya no enlaza nadie
pero que Google tiene indexada. Cuando toque hacer limpieza:

1. **Borrar la página** `public/ayuda-….html`.
2. **Borrar su objeto** de `public/js/subvenciones-data.js` y **su tarjeta** de
   `public/subvenciones.html`.
3. **Quitar la página de la lista de comprobación** de los dos flujos de `.github/workflows/`,
   y cuadrar el número que dice el mensaje final.
4. **Añadir su nombre al `RedirectMatch 301`** de `public/.htaccess`, en el bloque
   «Convocatorias retiradas». Quien llegue desde Google o desde un enlace guardado verá el
   listado con las que sí están en plazo, en lugar de un 404.
5. **Rehacer el mapa del sitio**: `node herramientas/mapa-del-sitio.mjs`.

No hace falta guardar copia: casi todas estas ayudas se vuelven a convocar al año siguiente, y
el texto de la ficha anterior sigue en el historial de git. Para recuperarlo:

```
git log --diff-filter=D --name-only -- public/ayuda-….html
git show <commit>^:public/ayuda-….html > public/ayuda-….html
```

## Dejar una página fuera de producción

Una página a medias —un texto legal sin validar, una ficha a falta de un dato— puede revisarse
sin riesgo de que se publique por descuido. Basta un comentario en su primera línea:

```html
<!-- NO-PUBLICAR -->
```

El flujo de producción **la retira antes de subir nada** y además **le quita el enlace del pie**
de las demás páginas, para no dejar un 404. Si queda alguna referencia suelta, la publicación se
detiene en vez de subir enlaces rotos.

En la copia de revisión sí se ve, que es de lo que se trata. Para publicarla, borre el comentario.

Tampoco entra en el mapa del sitio: anunciar al buscador una página que no se publica es
ofrecerle un 404. La publicación lo comprueba y se detiene si el mapa y las páginas no cuadran.

Ahora mismo no lo lleva ninguna página. Lo llevaron el aviso legal y las condiciones mientras
les faltaban datos, hasta el 1 de octubre de 2026.

## Cambiar un dato de contacto

Todo está en `public/js/config.js`: correo, teléfono, WhatsApp, agenda de citas, horario de
atención y dirección del receptor. El horario decide si el panel invita a llamar o a reservar.

## Tocar el receptor de contactos

```bash
cd backend
node test-worker.mjs      # 26 comprobaciones contra un Odoo simulado, sin credenciales
npx wrangler deploy       # publica el cambio
npx wrangler tail         # ver errores en vivo
```

La clave de API de Odoo **no está en el repositorio**: vive en `backend/.dev.vars` (excluido) y,
en producción, cifrada en Cloudflare (`npx wrangler secret put ODOO_API_KEY`).

## Afinar la vigilancia

Los criterios están al principio de `vigilancia/buscar-ayudas.mjs`. Para probarlos:

```bash
DIAS=14 node vigilancia/buscar-ayudas.mjs
```

Para que vuelva a mirar todo desde cero: `echo '{"codigos": []}' > vigilancia/vistas.json`.

También se puede lanzar a mano desde *Actions → Vigilancia de convocatorias → Run workflow*.

## Regenerar las tipografías

Viven en `public/assets/fonts/` y se declaran en `public/css/fuentes.css`. **No se cargan desde
Google**: ver [decisiones.md](decisiones.md#las-tipografías-se-sirven-desde-el-propio-dominio).

Solo hay que tocarlas si cambia la marca. El procedimiento: pedir a Google Fonts el CSS de las
familias con un agente de navegador moderno, quedarse con los bloques `latin` y `latin-ext`,
descargar sus `.woff2` y reescribir `fuentes.css` apuntando a las rutas locales.

> Un detalle que ahorra trabajo: Inter y Source Serif 4 son **variables**, y Google sirve el mismo
> archivo para cada peso que se le pida. Son cuatro archivos, no dieciséis, y el `font-weight` del
> `@font-face` es un rango.

## Regenerar el logotipo

```bash
cd marca && npm install && npm run generar
```

Y copiar los archivos a `public/assets/`. Detalle en [marca/README.md](../marca/README.md).

## Trabajar en local

```bash
python -m http.server 8124 --directory public
```

O el perfil `web-fabian` de `.claude/launch.json`.

> El navegador cachea el CSS y los guiones en local. Si un cambio no aparece, fuerce la recarga
> del archivo concreto, no solo de la página.

---

# Averías conocidas

Todas ocurrieron de verdad. Se documentan porque el síntoma no señalaba a la causa.

### La web da 403 y los archivos parecen subidos

`valentramites.com` está dado de alta como **dominio adicional**: no se sirve desde el
`public_html` de la cuenta, sino desde `domains/valentramites.com/public_html`. Un 403 en la raíz
con 404 en cada archivo significa carpeta vacía: los archivos están, pero en otra carpeta.

Para ver la estructura real del FTP sin adivinar: *Actions → Diagnóstico del FTP → Run workflow*.

### Un cambio no llega a los visitantes

La CDN de Hostinger cachea. El origen puede estar bien y la CDN servir lo viejo: compruébelo
añadiendo un parámetro (`?x=1`) a la dirección, que evita la caché. Las rutas versionadas lo
previenen; si aun así ocurre, vacíe la caché en *hPanel → Rendimiento → CDN*.

### El FTP falla con «530 Login incorrect»

Credenciales. El flujo avisa si el usuario o la contraseña llevan espacios invisibles. Si están
limpios, rehaga la contraseña en *hPanel → Archivos → Cuentas FTP* y actualice los secretos.

### El FTP falla con «ENOTFOUND»

El servidor no resuelve. Debe ser `ftp.valentramites.com`, sin `ftp://` delante ni puerto detrás.

### GitHub Pages no publica desde `pruebas`

*Settings → Environments → github-pages → Deployment branches* debe incluir `pruebas`.

### El formulario de contacto no registra nada y abre el correo

Es el camino alternativo, no un fallo del navegador: el receptor ha contestado con error o no se
ha podido llamar. Mire `npx wrangler tail` mientras envía uno de prueba.

La causa habitual es que el receptor no tenga desplegada la versión que entiende el `tipo` que le
manda la web. Cada vez que se añade un formulario nuevo hay que desplegar el Worker **antes** de
pasar la web a producción:

```bash
cd backend && node test-worker.mjs && npx wrangler deploy
```

> Ocurrió de verdad: el formulario largo de la portada nunca llamó al receptor desde que se
> escribió. Abría un `mailto:` y daba por bueno el envío, así que no llegaba ninguna oportunidad
> al CRM y en los equipos sin cliente de correo no pasaba nada de nada.

### La vigilancia devuelve acentos rotos o falla con 429

La BDNS mezcla registros en Latin-1 y UTF-8 en la misma respuesta, y limita la frecuencia de
consultas. Ambas cosas están resueltas en el código; si se toca, no las pierda de vista.
