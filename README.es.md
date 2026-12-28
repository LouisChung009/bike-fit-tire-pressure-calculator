# Calculadora de ajuste de bicicleta, altura del sillín y presión de neumáticos | VELO FIT

[English](README.md) · [繁體中文](README.zh-Hant.md) · [简体中文](README.zh-Hans.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md)

Calculadora gratuita y de código abierto para el ajuste de bicicletas (bike fitting) y valores de referencia de presión de neumáticos de carretera, gravel, montaña (MTB), urbanas y más. Estima la altura del sillín según la entrepierna, comprueba el alcance, compara la longitud y el ángulo de la potencia y consulta la presión (PSI/bar) por peso del ciclista y tamaño del neumático. Guarda varios perfiles de ciclista y bicicleta. Funciona en el navegador móvil sin cuenta ni dependencias.

## Funciones

- **Perfiles de ciclista:** guardar y cambiar alias, medidas, peso con equipo y postura por separado de las bicicletas. Los perfiles nuevos guardan ajustes de bicicleta y los anteriores siguen siendo compatibles.
- **Ajuste rápido:** valores iniciales de altura del sillín y alcance a partir de medidas corporales; presión orientativa según el neumático y el peso del ciclista.
- **Ajuste detallado:** comparar longitud y ángulo de la potencia y espaciadores; introducir límites de neumático y llanta por separado para ambas ruedas.
- **Mi garaje:** guardar y cargar varios perfiles de bicicletas en el navegador.
- **Ocho tipos de bicicleta:** carretera de competición, resistencia, grava, híbrida, montaña, plegable, infantil y eléctrica.
- Sin API externa, cuenta, servidor de aplicación ni paso de compilación.

## Primeros pasos

Inicia un servidor web estático en el directorio del proyecto (Python 3):

```sh
python3 -m http.server 8000
```

Abre http://localhost:8000. En un alojamiento estático HTTPS, Safari en iPhone permite elegir «Compartir → Añadir a pantalla de inicio». Otros navegadores móviles ofrecen opciones similares según el dispositivo. El alojamiento debe ser accesible; no se garantiza el uso sin conexión.

Ejecuta las pruebas de cálculo e idiomas con Node.js 18 o superior:

```sh
node --test tests/*.test.js
```

## Idiomas

Chino tradicional, chino simplificado, inglés, japonés, alemán y español. La aplicación detecta el idioma del navegador, usa inglés si no está disponible y recuerda la selección. Cambiar de idioma conserva los ajustes y resultados. Selección directa: `?lang=en`, `?lang=zh-Hant`, `?lang=zh-Hans`, `?lang=ja`, `?lang=de`, `?lang=es`. Las traducciones están en [i18n.js](i18n.js) y la interfaz común en [localized.js](localized.js). Los antiguos app.js y quick.js se conservan como referencia y no se ejecutan.

## Referencias de cálculo

- [Giant](https://www.giant-bicycles.com/tw/adjusting-your-saddle): entrepierna × 0,883 como altura inicial desde el centro del pedalier hasta la superficie superior del sillín.
- [Cycling UK](https://www.cyclinguk.org/cycle-magazine/size-bike-need): comprobación aproximada del alcance, no una longitud exacta de potencia.
- [Schwalbe 2015, p. 37](https://www.schwalbe.com/media/32/85/58/1694006374/Schwalbe-TechInfo-2015_GB.pdf#page=37): valores de referencia habituales de presión.
- [ENVE Road](https://enve.com/pages/road-paved-tire-pressure) y [ENVE Gravel](https://enve.com/pages/gravel-dirt): combinaciones compatibles con las tablas de neumáticos sin cámara y llantas.
- [SRAM / Zipp](https://axs.sram.com/guides/tire/pressure): orientación más completa sobre peso total, construcción del neumático, ancho interno de llanta y superficie.

El motor interpola dentro de los intervalos admitidos y no extrapola. No estima el reparto individual de carga entre las ruedas. Señala los límites de componentes desconocidos y los valores fuera del intervalo.

## Seguridad

Valores iniciales educativos, no un ajuste profesional, evaluación clínica ni recomendación de presión certificada. Antes de modificar la bicicleta, comprueba las especificaciones reales del fabricante de neumáticos, llantas, cuadro, horquilla, tija, potencia y demás componentes. El diámetro de rueda por sí solo no determina la presión. Las bicicletas infantiles, de rueda pequeña, de carga y configuraciones especiales requieren indicaciones específicas. No superes el menor de los máximos aplicables; si los límites son incompatibles, detente y consulta un taller especializado. Comprueba geometría, postura y control reales. Deja de montar si hay dolor, entumecimiento, inestabilidad o dificultad para accionar los frenos.

## Privacidad

Los ajustes se guardan localmente en el navegador, sin sincronización entre dispositivos; borrar los datos del sitio elimina los perfiles. Sin analítica ni servidor de aplicación. El repositorio no incluye registros privados de ciclistas ni credenciales de alojamiento. Los enlaces externos se rigen por las políticas de sus respectivos sitios.

## Licencia

[MIT](LICENSE) para el código original y los recursos visuales originales. Las marcas, los documentos enlazados de fabricantes y los datos de referencia de terceros se citan con fines informativos; sus titulares conservan sus derechos. Este proyecto no vuelve a licenciar materiales de terceros.
