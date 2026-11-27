# El Museo En Tu Bolsillo

Landing page de una galería de arte online con obras de dominio público del Cleveland Museum of Art. Presenta la galería, sus colecciones y cómo funciona. Está maquetada con React y Tailwind CSS v4, se adapta de móvil a escritorio e incluye modo oscuro.


## Funcionalidades

- Sistema de diseño: todos los colores, fuentes, sombras, radios y animaciones salen de los tokens definidos en `@theme`. Por ejemplo, `--color-marfil` genera `bg-marfil` y `text-marfil`. La paleta se inspira en un museo: marfil para las paredes, dorado para los marcos y burdeos para las llamadas a la acción.
- Tipografía: Playfair Display para los títulos e Inter para el texto, cargadas desde Google Fonts.
- Diseño mobile-first: la base está pensada para móvil y se amplía con dos breakpoints, `md` (768 px) para tablet y `lg` (1024 px) para escritorio.
- Grid: se usa en las distribuciones por columnas. En el hero hay dos columnas en escritorio. Las colecciones pasan de 1 a 2 y a 3 columnas. En la obra del día, la imagen ocupa 2/3 y la ficha 1/3. Las cifras pasan de 2 a 4 columnas.
- Flexbox: se usa para alinear elementos en una sola dirección: la cabecera, los pasos de "Cómo funciona", los botones, el pie y la información de cada tarjeta. En las cifras, `flex-col-reverse` muestra el número encima de su etiqueta sin cambiar el orden del HTML.
- Modo oscuro: un botón en la cabecera añade o quita la clase `.dark` en `<html>`, usando `useState` y `useEffect`. La variante `dark` se redefine con `@custom-variant` para que dependa de esa clase. Cada elemento usa tokens propios para el modo oscuro: `noche`, `crema` y `dorado-claro`.
- Animación de entrada: las `@keyframes aparecer` están registradas en `@theme` como `--animate-aparecer`, lo que genera la utilidad `animate-aparecer`. Se aplica al texto y a la imagen del hero, con un pequeño retraso en la imagen. Usa `motion-safe:`, así que no se ejecuta si el usuario tiene las animaciones desactivadas.
- HTML semántico y accesibilidad: se usan `header`, `main`, `section`, `footer`, `ol`, `dl` y `figure`. Todas las imágenes tienen un `alt` descriptivo, el botón de modo oscuro tiene `aria-label` y el idioma de la página está declarado como español.

## Problemas, soluciones y decisiones

- Una única fuente de verdad para el diseño: todos los colores, fuentes y sombras se definen en `@theme`, y en los componentes no hay valores hexadecimales. Para cambiar la paleta solo hay que editar un archivo.
- Datos separados de la maquetación: las colecciones, los pasos y las cifras están en arrays al principio de cada componente y se pintan con `.map()`. Para añadir una colección basta con añadir una línea al array, sin tocar el HTML.
- Modo oscuro con botón: por defecto, Tailwind aplica `dark:` según la preferencia del sistema operativo. Preferí un botón para que el modo oscuro se pueda probar con un clic, sin cambiar los ajustes del ordenador.
- Menú en móvil: el menú de la cabecera se oculta en pantallas pequeñas para no saturarla. Para compensarlo, el menú del pie se ve en todos los tamaños.
- Cifras en móvil: en pantallas estrechas (375 px), los números grandes podían salirse de sus cajas. Reduje el tamaño del texto y el relleno en móvil, y los amplío a partir de `md`.
- Página estática sin API: valoré cargar las obras desde la API del museo y filtrar las colecciones al hacer clic, pero decidí mantener la landing estática. Con imágenes locales la página no depende de la red ni de que la API esté disponible.
- Imágenes: todas proceden del programa Open Access del Cleveland Museum of Art y son de dominio público.

## Declaración de uso de IA

En este trabajo he utilizado Claude como asistente. La IA me ha ayudado a:

- Plantear el esqueleto de cada archivo y sugerir las clases de Tailwind y los valores de los tokens del sistema de diseño.
- Revisar mi código y señalar errores.
- Traducir al español y resumir textos del museo.

Por mi parte, he montado el proyecto, he completado cada archivo, he comprobado y arreglado todo el codigo, he seleccionado y descargado las imágenes y he comprobado el resultado en distintos tamaños de pantalla.