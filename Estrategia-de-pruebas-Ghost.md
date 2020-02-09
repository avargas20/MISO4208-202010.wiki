# Descripción de la app bajo pruebas
Ghost es una solución de gestión de contenidos basado en NodeJS, con multitud de integraciones que permite una completa personalización del aspecto. Es una solución que resulta muy amigable para cualquier desarrollador.

**Página web:** https://ghost.org/

**Repositorio Github:** https://github.com/TryGhost/Ghost

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 1 ingeniero de prueba.
* **Tiempo:** Los tiempos invertidos y el detalle de cada actividad fueron los siguientes:

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Adecuación de ambiente de desarrollo (NodeJs) | 1                        |
| Clonar y montar código de la aplicación                                                           | 0.5                      |
| Análisis del código de la aplicación                                                              | 3                        |
| Probar todas las distintas características de la aplicación                                       | 1                        |
| Seleccionar características "core" que serán probadas                                             | 1                      |
| Documentación en la wiki de las características "core" que serán probadas                         | 3                        |


## Infraestructura disponible
* **Hardware:** 4 equipos portátiles.

## Posibles herramientas a usar
* Cypress
* Protractor

# Objetivos del proceso de pruebas.
Para iniciar se realizarán pruebas exploratorias del código fuente, así como también correr pruebas unitarias de la aplicación. 
Se realizarán también pruebas funcionales con el fin de probar las diferentes características que nos brinda Ghost. 

# Funcionalidades a probar
Para la aplicación web Ghost se identifican los siguientes grupos de características que deben serán probados:
* Creación de cuenta
* Login
* Logout
* Crear Post
* Publicar Post
* Actualizar Post
* Deshacer Post
* Crear Página
* Publicar Página
* Actualizar Página
* Deshacer Página
* Crear Tag
* Borrar Tag
* Filtrar Post por Tag
* Filtar Post por Autor



