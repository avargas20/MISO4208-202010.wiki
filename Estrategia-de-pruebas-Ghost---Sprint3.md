# Descripción de la app bajo pruebas
Ghost es una solución de gestión de contenidos basado en NodeJS, con multitud de integraciones que permite una completa personalización del aspecto. Es una solución que resulta muy amigable para cualquier desarrollador.

**Página web:** http://ec2-52-205-249-174.compute-1.amazonaws.com/ghost/#/signin

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 2 ingenieros de prueba.
* **Tiempo:** Los tiempos invertidos y el detalle de cada actividad fueron los siguientes:

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Realizar los scripts para pruebas E2E en Puppeteer                                                | 4                        |
| Realizar los scripts para pruebas E2E en Cypress                                                  | 4                        |
| Realizar scripts para pruebas aleatorias   en Cypress                                             | 4                      |
| Identificar y reportar errores                                                                    | 2                        |
| Documentación en la wiki de las características "core" que serán probadas                         | 2                        |


## Infraestructura disponible
Para las pruebas de esta aplicación se cuenta con un PC de las siguientes características:

* 1 Instancia Amazon EC2 con la aplicación desplegada

* 1 Computador IMac

| SO         | macOS Mojave                   |
|------------|--------------------------------|
| Versión    | 10.14.6                        |
| Procesador | 1,6 GHz Intel Core i5          |
| Memoria    | 8 GB 1867 MHz DDR3             |
| Gráficos   | Intel HD Graphics 6000 1536 MB |

* Computador Windows

| SO         | Windows 10 Home                |
|------------|--------------------------------|
| Versión    | Home                           |
| Procesador | 2,6 GHz Intel Core i7          |
| Memoria    | 12 GB 1867 MHz DDR3            |
| Gráficos   | Nvidia Geforce                 |

## Posibles herramientas a usar
* Cypress
* Puppeteer

# Objetivos del proceso de pruebas.
* Aplicar pruebas E2E con Cypress y Puppeteer a las principales funcionalidades de la aplicación.
* Identificar errores en la aplicación.
* Realizar pruebas aleatorias a través de monkeys con Cypress.

# Funcionalidades a probar
Para la aplicación web Ghost se identifican los siguientes grupos de características y escenarios:

### 1. Login 

Descripción de las pruebas:

* Login con email inválido
* Login con contraseña inválida
* Login sin ingresar datos
* Login válido

([Ver script](Scripts/Scripts-Puppeteer-Ghost/login.test.js))

***

### 2. Post 
Descripción de las pruebas:
* Crear post (borrador)
* Crear post (publicado)
* Eliminar post 
* Ordenar post por el más reciente

([Ver script](Scripts/Scripts-Puppeteer-Ghost/posts.test.js))

***

### 3. Página 
Descripción de las pruebas:
* Crear página (borrador)
* Crear página (publicada)
* Eliminar página 
* Ordenar página por la más reciente

([Ver script](Scripts/Scripts-Puppeteer-Ghost/pages.test.js))

***

### 4. Tag 
Descripción de las pruebas:
* Crear tag (nombre extra largo)
* Crear tag (Sólo titulo)
* Eliminar tag
* Editar tag (con imagen png)

([Ver script](Scripts/Scripts-Puppeteer-Ghost/tags.test.js))

***

### 5. Filtros 
Descripción de las pruebas:
* Filtrar post por autor
* Filtrar página por autor

([Ver script](Scripts/Scripts-Puppeteer-Ghost/filter.test.js))