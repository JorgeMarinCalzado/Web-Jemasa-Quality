# Jemasa Quality — sitio web

Sitio estático (HTML + CSS + JS, sin frameworks ni instalación) para jemasaconstrucciones.es.

## Estructura

```
index.html                 Inicio
sobre-nosotros.html
proyectos.html
contacto.html               Formulario listo para Netlify Forms
aviso-legal.html
politica-privacidad.html
politica-cookies.html
css/style.css                Todo el diseño (colores, tipografía, layout)
js/main.js                   Menú móvil, banner de cookies, animaciones al hacer scroll
robots.txt / sitemap.xml
```

No hay "build" ni dependencias que instalar: es HTML plano, se puede abrir cualquier archivo `.html` directamente en el navegador para verlo.

## 1. Dónde publicarlo (hosting)

Recomendado: **Netlify** (plan gratuito). Motivo: el formulario de contacto de `contacto.html` ya está preparado para **Netlify Forms**, que recoge los envíos y te avisa por email sin necesidad de programar un backend. Además permite conectar tu dominio propio gratis con certificado HTTPS automático.

Pasos:

1. Entra en [app.netlify.com](https://app.netlify.com) y crea una cuenta gratuita.
2. En el panel, busca la opción de **"Add new site" → "Deploy manually"** (arrastrar y soltar).
3. Arrastra la carpeta `JemasaQuality-Web` completa (o comprime su contenido en un `.zip` si te lo pide) a la zona de subida.
4. En 10-20 segundos tendrás una URL provisional del tipo `nombre-aleatorio.netlify.app` — ya puedes navegar por la web ahí para revisarla.
5. Ve a **Site settings → Forms** y confirma que aparece el formulario `contacto` — Netlify lo detecta solo, no hay que configurar nada más. En **Forms → Notifications** añade tu email para recibir cada mensaje del formulario.

Alternativas equivalentes si prefieres otra plataforma: **Vercel** o **Cloudflare Pages** (ambas gratuitas y con el mismo método de arrastrar y soltar); en ese caso el formulario de contacto necesitaría un servicio externo como Formspree en vez de Netlify Forms, porque esa parte sí es específica de Netlify.

## 2. Conectar tu dominio jemasaconstrucciones.es

1. En Netlify: **Site settings → Domain management → Add a domain** → escribe `jemasaconstrucciones.es`.
2. Netlify te dará unos registros DNS (normalmente un registro `A` apuntando a una IP, o unos nameservers si prefieres que Netlify gestione el DNS completo).
3. Entra en el panel de tu proveedor de dominio actual (donde compraste `jemasaconstrucciones.es`) y sustituye los registros DNS actuales por los que te indique Netlify.
4. El cambio puede tardar entre unos minutos y 24-48h en propagarse. Netlify emitirá un certificado HTTPS automáticamente en cuanto detecte el dominio apuntando correctamente.
5. Repite lo mismo para `www.jemasaconstrucciones.es` si quieres que ambas versiones funcionen (Netlify suele ofrecer redirigir una a la otra automáticamente).

## 3. Imágenes — de Webador a aquí

Ahora mismo las 6 fotos del sitio se cargan directamente desde el servidor de tu antiguo editor (Webador/jwwb.nl). Esto funciona como puente mientras migras, pero **no lo dejes así de forma permanente** — si algún día cancelas Webador, esas fotos dejarán de cargar en tu nueva web.

Para hacerlas propias:

1. Entra en tu cuenta de Webador y descarga estas 6 imágenes desde la biblioteca de medios (o desde las páginas actuales, botón derecho → guardar imagen):
   `img_4447-high.jpg`, `img_1689-high-mhuxmq.jpg`, `img_4423-high.jpg`, `img_2336-high.jpg`, `img_4447-high-n373rg.jpg`, `img_4336-high.jpg`
2. Guárdalas dentro de la carpeta `img/` de este proyecto.
3. En cada archivo `.html`, busca la etiqueta `<img src="https://primary.jwwb.nl/...">` correspondiente y cambia el `src` por la ruta local, por ejemplo: `src="img/img_4447-high.jpg"`.
4. Vuelve a subir la carpeta actualizada a Netlify (o conecta el proyecto a un repositorio de Git para que se actualice solo — ver punto 4).
5. A medida que tengas fotos reales de nuevas obras, añádelas en `proyectos.html` siguiendo el mismo patrón de tarjeta (`.project-card`) que ya existe.

## 4. Cómo hacer cambios más adelante

- **Cambios de texto puntuales**: abre el `.html` de la página en cualquier editor de texto (o Visual Studio Code) y edita directamente el texto entre etiquetas.
- **Cambios de color/tipografía**: todo está centralizado en `css/style.css`, en la sección `:root` al principio del archivo (variables `--teja`, `--ink`, `--cal`, etc.).
- **Publicar cambios**: si subiste el sitio arrastrando la carpeta, repite el arrastre en Netlify cada vez que cambies algo. Si quieres que se publique solo al guardar, conecta el proyecto a un repositorio de GitHub y enlázalo en Netlify (**Site settings → Build & deploy → Link repository**) — así cada cambio que subas a GitHub se publica automáticamente.

## 5. Pendiente de tu parte

- Rellenar `[NIF/CIF]` y `[forma jurídica]` en `aviso-legal.html` y `politica-privacidad.html`.
- Confirmar el horario de atención en `contacto.html` (actualmente sin especificar).
- Revisar con un gestor/asesor los textos legales antes de darlos por definitivos.
- Sustituir las fotos hotlinked por las tuyas propias (punto 3).
