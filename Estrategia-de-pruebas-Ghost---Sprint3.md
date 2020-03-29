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
Para las pruebas de esta aplicación se cuenta con un PC de las siguientes características:
* Operating System: Windows 10 Pro 64-bit
* Language: Español (Regional Setting: Español(Estados unidos))
* System Manufacturer: Dell
* System Model: Latitude 7490
* Processor: Intel(R) Core(TM) i7-8650U CPU @ 1.90GHz, ~2.11GHz
* Memory: 16 GB RAM
* Available OS Memory: 294 GB RAM

## Posibles herramientas a usar
* Cypress
* Protractor

# Objetivos del proceso de pruebas.
Para iniciar se realizarán pruebas exploratorias del código fuente, así como también correr pruebas unitarias de la aplicación. 
Se realizarán también pruebas funcionales con el fin de probar las diferentes características que nos brinda Ghost. 

# Funcionalidades a probar
Para la aplicación web Ghost se identifican los siguientes grupos de características que deben ser probados:
### 1. Cuenta Usuario:
* Creación de cuenta
* Login
* Logout

Pantallas asociadas a esta funcionalidad:

![Creación cuenta](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_registro.jpg)
![Login](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_login.jpg)
![Logout](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_logout.jpg)

### 2. Post:
* Crear Post
* Publicar Post
* Actualizar Post
* Deshacer Post

Pantallas asociadas a esta funcionalidad:

![Crear Post](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_crear_post.jpg)
![Publicar post](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_publicar_post.jpg)
![Actualizar post](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_actualizar_post.jpg)
![Deshacer Post](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_deshacer_post.jpg)

### 3. Página:
* Crear Página
* Publicar Página
* Actualizar Página
* Deshacer Página

Pantallas asociadas a esta funcionalidad:
![Crear Página](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_crear_pagina.jpg)
![Publicar Página](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_publicar_pagina.jpg)
![Actualizar Página](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_actualizar_pagina.jpg)
![Deshacer Página](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_deshacer_pagina.jpg)

### 4. Tag:
* Crear Tag
* Borrar Tag

Pantallas asociadas a esta funcionalidad:

![Crear Tags](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_crear_tags.jpg)
![Borrar Tags](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_delete_tags.jpg)

### 5. Filtros:
* Filtrar Post por Tag
* Filtrar Post por Autor

Pantallas asociadas a esta funcionalidad:

![Filtrar Tags](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_filtrar_tags.jpg)
![Filtrar Autor](https://github.com/avargas20/MISO4208-202010/blob/master/static/ghost_filtrar_autor.jpg)


