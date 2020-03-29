# Descripción de la app bajo pruebas
Ghost es una solución de gestión de contenidos basado en NodeJS, con multitud de integraciones que permite una completa personalización del aspecto. Es una solución que resulta muy amigable para cualquier desarrollador.

**Página web:** https://ghost.org/

**Repositorio Github:** https://github.com/TryGhost/Ghost

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 2 ingenieros de prueba.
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
Para las pruebas de esta aplicación se cuenta con un PC de las siguientes características:


## Posibles herramientas a usar
* Cypress
* Puppeteer

# Objetivos del proceso de pruebas.


# Funcionalidades a probar
Para la aplicación web Ghost se identifican los siguientes grupos de características que deben ser probados:

### 1. Login:
* Creación de cuenta
* Login
* Logout

### 2. Post:
* Crear Post
* Publicar Post
* Actualizar Post
* Deshacer Post

### 3. Página:
* Crear Página
* Publicar Página
* Actualizar Página
* Deshacer Página

### 4. Tag:
* Crear Tag
* Borrar Tag

### 5. Filtros:
* Filtrar Post por Tag
* Filtrar Post por Autor