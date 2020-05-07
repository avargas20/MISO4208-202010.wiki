# Semana 2 (27 enero - 2 febrero)

Se realiza una reunión grupal donde se decide que cada miembro el grupo hará pruebas exploratorias sobre distintas aplicaciones. Al finalizar la semana se decide usar las siguientes:

1. [Car Report (Móvil)](https://github.com/avargas20/MISO4208-202010/wiki/Car-Report)
2. [Ghost (Web)](https://github.com/avargas20/MISO4208-202010/wiki/Ghost)
3. [Wikipedia (Móvil)](https://github.com/avargas20/MISO4208-202010/wiki/Wikipedia)

Para cada una de las anteriores se descarga el código, se estabiliza en los equipos y se hace un recorrido sobre las principales funcionalidades de la aplicación.

# Semana 3 (3 febrero - 9 febrero)

Se realiza reunión grupal para definir una primer propuesta de la arquitectura de la solución propuesta, así como también documentar un poco más las aplicaciones escogidas

# Semana 4 (10 febrero - 16 febrero)

Se realiza reunión con el profesor Mario para mostrar avances y recibir retroalimentación del trabajo realizado hasta el momento, de la misma forma se recibe retroalimentación del tutor Camilo y con base en estos FeedBacks se realizan ajustes al diagrama de componentes de la aplicación y al diagrama de datos. 

También se complementan las aplicaciones con el flujo de información entre sus respectivas pantallas, así como también un diccionario de datos inicial de los posibles datos de entrada de cada uno de sus respectivos campos.

# Semana 5 (17 febrero - 23 febrero)

Se inició con la implementación de la UI que permitiría la funcionalidad del proyecto. Para este propósito se plantea el uso de Django como back end y HMTL con Bootstrap y JS para el front end.
La capa de persistencia se manejará localmente en la etapa inicial del proyecto, se plantea un cambio a RDS de AWS en el futuro.
Se realizó la primera entrega del proyecto.

# Semana 6 (24 febrero - 1 marzo)

Se agrega el primer worker a las capacidades de la aplicación. Este worker estará encargado de los trabajos que sean para la herramienta Cypress.
El almacenamiento de los scripts está haciéndose localmente, aunque planeamos que más adelante puede ser en un S3 bucket.

# Semana 7 (2 marzo - 8 marzo)

Se agregaron scripts para las diferentes herramientas a probar.
Estos fueron generados para la herramienta Cypress.
Se realizaron ajustes generales en las pantallas para mejorar las funcionalidades.

# Semana 8 (9 marzo - 15 marzo)

No se realizaron avances significativos pues el tiempo fue dedicado a realizar el parcial practico.

# Semana 9 (23 marzo - 29 marzo)

En esta semana se agregaron nuevos Workers para la aplicación y se siguieron sumando scripts de pruebas para cada una de las herramientas.

Ahora contamos con los workers para Monkey Web dinámico y Calabash.

# Semana 10 (30 marzo - 5 abril)

En esta semana se realizaron los desarrollos pertinentes a VRT.

Se reportaron errores encontrados en las aplicaciones Wikipedia, Ghost y CarReport.

Se realizaron ajustes generales en las pantallas para mejorar las funcionalidades.


# Semana 11 (13 abril - 19 abril)

En esta semana se trabajó en mostrar los resultados de las pruebas en la aplicación. Visualizando:
1. Screenshots
2. Videos de Cypress
3. Logs de Calabash y Monkeys
4. Imágenes de VRT
5. Reportes HTML

Se implementó worker para Cucumber.

Se diseñó plantilla para reporte de errores.

Se hicieron ajustes en el front de la aplicación. 

Se validó en cada worker si el resultado de la prueba fue exitoso o no.


# Semana 12 (20 abril - 26 abril)

En esta semana se implementó la generación de mutantes para aplicaciones Android con MutAPK y se definió la estrategia para implementar generación de datos.

Se hicieron ajustes en el front de la aplicación. 

Se realizaron varias reuniones de seguimiento para garantizar el cumplimiento de los entregables del sprint.


# Semana 13 (27 abril - 3 mayo)

Esta semana se avanzó en mostrar en la aplicación un resumen de las mutaciones realizadas y se continua con las oportunidades de mejora para la generación de datos.

Se hicieron ajustes en el front de la aplicación. 

Se hace reunión para definir las tareas pendientes en la aplicación y su responsable.

