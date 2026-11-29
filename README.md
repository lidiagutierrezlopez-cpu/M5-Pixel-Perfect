# El Museo En Tu Bolsillo

Landing page de una galería de arte online con obras de dominio público del Cleveland Museum of Art. Presenta la galería, sus colecciones y cómo funciona. Está maquetada con React y Tailwind CSS v4, se adapta de móvil a escritorio e incluye modo oscuro.


## Funcionalidades

- Sistema de diseño: todos los colores, fuentes, sombras, radios, proporciones, espaciados y animaciones salen de los tokens definidos en `@theme`, y en las clases no hay valores arbitrarios entre corchetes. Por ejemplo, `--color-marfil` genera `bg-marfil` y `--aspect-cuadro` genera `aspect-cuadro`. La paleta se inspira en un museo: marfil para las paredes, dorado para los marcos y burdeos para las llamadas a la acción.
- Tokens semánticos: los componentes no usan colores de la paleta directamente, sino tokens que apuntan a ella: `fondo`, `texto`, `acento` y `superficie` para la página; `banda`, `sobre-banda` y `acento-banda` para la franja de "Cómo funciona"; y `destacado` y `sobre-destacado` para los botones y la llamada final. Los que cambian con el modo se redefinen dentro de `.dark`, así que cada elemento usa una sola clase, como `text-texto`.
- Espaciado y contenedor: el ancho de la página (`--container-pagina`), el margen lateral (`--spacing-margen`), el espacio de las secciones (`--spacing-seccion` y `--spacing-seccion-amplia`), la separación entre bloques (`--spacing-bloque`), el aire alrededor de bloques medianos (`--spacing-respiro`), el hueco entre elementos de una rejilla (`--spacing-hueco`) y el solape de la cartela (`--spacing-solape` y `--spacing-extension`) son tokens. Las utilidades propias `contenedor` y `marco-obra`, creadas con `@utility`, agrupan el contenedor centrado de la página y el marco dorado de las obras.
- Tipografía: Playfair Display para los títulos e Inter para el texto, cargadas desde Google Fonts con `<link>` y `preconnect` en `index.html`, incluidas sus cursivas reales.
- Diseño mobile-first: la base está pensada para móvil y se amplía con tres breakpoints: `md` (768 px) para tablet, `lg` (1024 px) para escritorio y `xl` (1280 px) para pantallas grandes. En `xl` aumentan los espacios, el titular del hero y el ancho de la cartela de la obra del día.
- Grid: se usa en las distribuciones por columnas. El hero pasa a dos columnas desde tablet. Las colecciones pasan de 1 a 2 y a 3 columnas. Los pasos de "Cómo funciona" pasan a 3 columnas iguales. En la obra del día, la imagen ocupa 3/5 en tablet y 2/3 en escritorio, y la cartela el resto. Las cifras pasan de 2 a 4 columnas.
- Flexbox: se usa para alinear elementos en una sola dirección: la cabecera y sus botones, el menú de móvil, los botones, el pie y la información de cada tarjeta. En las cifras, `flex-col-reverse` muestra el número encima de su etiqueta sin cambiar el orden del HTML.
- Navegación en móvil: en pantallas pequeñas, el menú de la cabecera se sustituye por un botón que abre y cierra un menú desplegable. Al elegir una sección, el menú se cierra solo. El menú desplegable tiene fondo propio y usa el mismo margen que el contenedor, así que queda alineado con el logo.
- Modo oscuro: un botón en la cabecera añade o quita la clase `.dark` en `<html>`, usando `useState` y `useEffect`. La variante `dark` se redefine con `@custom-variant` para que dependa de esa clase. En la primera visita se sigue la preferencia del sistema, y la elección del usuario se guarda en `localStorage`. `dark:` solo se usa en una excepción: el borde dorado de la llamada final, que solo existe en modo oscuro. En oscuro, la banda de "Cómo funciona" pasa a un granate muy oscuro, mezclado con `color-mix`, para distinguirse del fondo. En oscuro, `destacado` pasa a un burdeos más claro (`--color-burdeos-claro`) para mantener el contraste con el fondo.
- Animación de entrada: las `@keyframes aparecer` están registradas en `@theme` como `--animate-aparecer`, lo que genera la utilidad `animate-aparecer`. Se aplica al texto y a la imagen del hero al cargar la página, y al resto de secciones cuando entran en pantalla, mediante el componente `Revelar`, que usa `IntersectionObserver`. Usa `motion-safe:`, así que no se ejecuta si el usuario tiene las animaciones desactivadas. La imagen del hero usa `--animate-aparecer-retrasada`, la misma animación con 0,2 s de retraso.
- Dirección visual: las obras llevan un marco dorado. El pie de foto del hero es una cartela de museo montada sobre la esquina del cuadro. Las tarjetas de colecciones se elevan al pasar el ratón, con el token `--shadow-cuadro-elevado`. En escritorio, la cartela de la obra del día se solapa sobre el cuadro y se aparta deslizándose al pasar el ratón o al pulsar la imagen. Las cifras forman un friso con líneas doradas, separadores verticales y números alineados, como placas grabadas.
- HTML semántico y accesibilidad: se usan `header`, `main`, `section`, `footer`, `nav`, `ol`, `dl` y `figure`. Todas las imágenes tienen un `alt` descriptivo y el idioma de la página está declarado como español. El botón de modo oscuro tiene `aria-label` y `aria-pressed`, y el del menú, `aria-expanded` y `aria-controls`. Los iconos de la cabecera son SVG con `aria-hidden`. La imagen de la obra del día es un botón con `aria-pressed`, texto `sr-only` y foco visible, así que el efecto de la cartela funciona también con el teclado y en pantallas táctiles. La cartela apartada vuelve a su sitio con la tecla Escape.


## Problemas, soluciones y decisiones

- Una única fuente de verdad para el diseño: todos los colores, fuentes y sombras se definen en `@theme`, y en los componentes no hay valores hexadecimales. Para cambiar la paleta solo hay que editar un archivo.
- Datos separados de la maquetación: las colecciones, los pasos, las cifras y los enlaces del menú están en arrays al principio de cada componente y se pintan con `.map()`. Para añadir una colección basta con añadir una línea al array, sin tocar el HTML.
- Clases de modo oscuro repetidas: cada elemento llevaba una pareja de clases, como `text-tinta dark:text-crema`, repetida decenas de veces. Lo solucioné con los tokens semánticos, que cambian de valor bajo `.dark`.
- Espaciado repetido: `max-w-6xl mx-auto px-margen` y `py-16 md:py-24` se repetían en casi todas las secciones. Los convertí en tokens y en la utilidad `contenedor`.
- Modo oscuro con botón: por defecto, Tailwind aplica `dark:` según la preferencia del sistema operativo. Preferí un botón para que el modo oscuro se pueda probar con un clic, sin cambiar los ajustes del ordenador.
- Modo oscuro sin parpadeo: al guardar la elección en `localStorage`, la página podía verse un instante en claro antes de pasar a oscuro. Lo evité con un pequeño script en el `<head>` de `index.html`, que pone la clase `.dark` antes de que se pinte la página. React solo lee esa clase al arrancar, así que la lógica no se repite.
- Menú en móvil: al principio, el menú de la cabecera se ocultaba en móvil y la navegación solo quedaba en el pie. Añadí un menú hamburguesa para que la navegación esté siempre disponible arriba.
- Vista de tablet: el hero y la obra del día pasaban a dos columnas en `lg`, así que a 768 px las imágenes ocupaban todo el ancho y quedaban muy altas. Adelanté el cambio a `md` y limité el ancho de la imagen del hero en móviles grandes.
- Pasos con Grid: los pasos de "Cómo funciona" usaban `flex-1`. Los cambié a `grid md:grid-cols-3`, que garantiza tres columnas iguales aunque los textos tengan largos distintos.
- Cifras en móvil: en pantallas estrechas, los números grandes podían salirse de su espacio. Reduje su tamaño en móvil y lo amplío a partir de `md`.
- Cartela que se aparta: al principio, la cartela se solapaba con un margen negativo. Al quitarlo, cambiaba de ancho y el texto se recolocaba durante la animación. Lo cambié por `translate-x`, que mueve la cartela entera sin cambiar su tamaño y sin que se salga de la pantalla.
- Animación de secciones altas: si la animación esperara a que se viera un porcentaje de la sección, las secciones muy altas, como las colecciones en móvil, seguirían ocultas mientras se baja. Por eso se activa en cuanto el borde superior de la sección entra en pantalla, y solo una vez.
- Página estática sin API: valoré cargar las obras desde la API del museo y filtrar las colecciones al hacer clic, pero decidí mantener la landing estática. Con imágenes locales, la página no depende de la red ni de que la API esté disponible.
- Imágenes: todas proceden del programa Open Access del Cleveland Museum of Art y son de dominio público.
- Componentes con colores de la paleta: `ComoFunciona`, `LlamadaFinal` y el hero usaban directamente `bg-tinta`, `text-marfil` o `bg-burdeos`, mezclados con los tokens semánticos. Creé los tokens de banda y de destacado para que todos los componentes usen solo tokens semánticos.
- Efecto solo con hover: la cartela de la obra del día solo se apartaba con el ratón. Convertí la imagen en un botón que la aparta al pulsarlo, para que funcione en pantallas táctiles y con el teclado.
- Scroll horizontal: como red de seguridad, `main` lleva `overflow-x-clip`, que recorta lo que se salga de la pantalla. Usé `clip` y no `hidden` porque no crea un contenedor de scroll propio, así que no afecta al header `sticky`.
- Escala de espaciado: los espacios que marcan el ritmo de la página son tokens propios. Los espacios pequeños de dentro de los componentes, como `mt-2` o `gap-4`, usan la escala de Tailwind, que ya es un sistema coherente. Convertir cada valor en token haría el `@theme` difícil de mantener.


## Contrastes

Calculados con la fórmula de luminancia relativa de WCAG 2.x. El mínimo es 4,5:1 para texto normal y 3:1 para elementos de interfaz.

| Combinación | Modo claro | Modo oscuro |
|---|---|---|
| `texto` sobre `fondo` | 15,2:1 | 15,3:1 |
| `texto/80` sobre `fondo` | 8,3:1 | 11:1 |
| `texto/70` sobre `fondo` | 6:1 | 7,9:1 |
| `acento` sobre `fondo` | 5,1:1 | 9,2:1 |
| `sobre-banda` sobre `banda` | 15,2:1 | 12,8:1 |
| `sobre-banda/80` sobre `banda` | 10:1 | 9:1 |
| `acento-banda` sobre `banda` | 8,4:1 | 7,7:1 |
| `sobre-destacado` sobre `destacado` | 8,3:1 | 5,2:1 |
| `destacado` sobre `fondo` (interfaz) | 7,1:1 | 3,2:1 |


## Declaración de uso de IA

En este trabajo he utilizado Claude como asistente. La IA me ha ayudado a:

- Plantear el esqueleto de cada archivo y sugerir las clases de Tailwind y los valores de los tokens del sistema de diseño.
- Revisar mi código y señalar errores.
- Traducir al español y resumir textos del museo.
- Hacer los iconos SVG.

Por mi parte, he montado el proyecto, he completado cada archivo, he comprobado y arreglado todo el código, he seleccionado y descargado las imágenes y he comprobado el resultado en distintos tamaños de pantalla.