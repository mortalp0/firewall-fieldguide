# Fieldguide · Catálogo interactivo de equipos FortiGate

**[Abrir el catálogo](https://mortalp0.github.io/firewall-fieldguide/)** · En español · Sin instalación

## Por qué lo desarrollé

La idea surgió de mi trabajo en preventa en **SOLIDEM**. Cuando preparábamos una cotización de firewalls, parte del dimensionamiento consistía en revisar qué modelos FortiGate se ajustaban a las necesidades del cliente. Si teníamos dos o tres equipos en mente, terminábamos con la matriz de productos en una pestaña, varias fichas técnicas abiertas y, a veces, una guía de hardware solo para confirmar qué puertos tenía cada modelo.

Lo que más me hacía perder tiempo era volver a encontrar un dato que ya había visto. Por ejemplo, después de revisar el rendimiento NGFW de un equipo, cambiaba de pestaña para consultar las interfaces de otro y tenía que regresar al primer PDF para comparar ambos. Para la siguiente cotización, tocaba repetir la búsqueda o recurrir a los archivos que había guardado.

Por eso decidí reunir la información que más consultaba en una sola página. Quería abrir el catálogo, ubicar los modelos y revisar sus especificaciones en el mismo lugar. Cuando necesito validar un dato con el fabricante, la tarjeta del equipo me lleva directamente a su ficha oficial, sin tener que buscarla de nuevo en el sitio de Fortinet ni guardar una copia por cada modelo.

## Cómo consultarlo

1. Busca un modelo, por ejemplo **90G**, o filtra la galería por formato físico, NGFW y Threat Protection. Los filtros de rendimiento se expresan en Mbps.
2. Revisa las tarjetas para contrastar rendimiento, sesiones concurrentes e interfaces. Usa **Compacto** para ver más información en pantalla.
3. Selecciona **Ver hardware** para explorar los paneles frontal y posterior. Puedes ampliar el esquema y seleccionar un conector para ver sus detalles.
4. Abre **Ficha PDF** para consultar la documentación del modelo o **Matriz oficial** para revisar la gama de productos.

## Consulta local

Descarga el repositorio, descomprime la carpeta y abre `index.html` en un navegador moderno. Conserva juntos los archivos de la carpeta. La galería y los diagramas funcionan sin conexión. Los enlaces del fabricante requieren internet.

## Datos y alcance

La galería reúne 27 familias de equipos a partir de la [Fortinet Product Matrix](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf). Las cifras corresponden a pruebas de laboratorio. Para una cotización, confirma la variante exacta, los puertos y las condiciones de prueba en la documentación vigente. Los esquemas son ilustrativos y la selección final queda a criterio del especialista.

El proyecto usa HTML, CSS y JavaScript sin dependencias externas. **devices.js** contiene los datos, **app.js** gestiona la galería y sus filtros, y **hardware.js** dibuja los paneles interactivos. Solo las preferencias de visualización se guardan en el navegador.

## Autor y licencia

[Manuel Eduardo Pabón Rodrigo](https://github.com/mortalp0) · Ingeniero biomédico y consultor de ventas técnicas.

Proyecto personal inspirado en mi experiencia profesional. Adapté esta edición para mi portafolio con apoyo de inteligencia artificial. Fortinet y FortiGate son marcas de Fortinet, Inc. Este proyecto es independiente y carece de afiliación, patrocinio o aprobación de Fortinet.

El código se distribuye bajo la [licencia MIT](LICENSE). Las marcas y los documentos enlazados conservan sus respectivos términos de uso.
