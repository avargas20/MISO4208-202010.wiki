# Descripción de la app bajo pruebas
Ghost es una solución de gestión de contenidos basado en NodeJS, con multitud de integraciones que permite una completa personalización del aspecto. Es una solución que resulta muy amigable para cualquier desarrollador.

**Página web:** http://ec2-52-205-249-174.compute-1.amazonaws.com/ghost/#/signin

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

* 1 Instancia Amazon EC2 con la aplicación desplegada

* 1 Computador IMac

| SO         | macOS Mojave                   |
|------------|--------------------------------|
| Versión    | 10.14.6                        |
| Procesador | 1,6 GHz Intel Core i5          |
| Memoria    | 8 GB 1867 MHz DDR3             |
| Gráficos   | Intel HD Graphics 6000 1536 MB |

## Posibles herramientas a usar
* Cypress
* Puppeteer

# Objetivos del proceso de pruebas.
* Aplicar pruebas E2E con Cypress y Puppeteer a las principales funcionalidades de la aplicación.
* Identificar posibles fallos en la aplicación.
* Realizar pruebas aleatorias a través de monkeys con Cypress.

# Funcionalidades a probar
Para la aplicación web Ghost se identifican los siguientes grupos de características y escenarios:

### 1. Login
Descripción de las pruebas:

* Login con email inválido
* Login con contraseña inválida
* Login sin ingresar datos
* Login válido

### 2. Post
Descripción de las pruebas:
* Crear post (borrador)
* Crear post (publicado)
* Eliminar post 
* Ordenar post por el más reciente

### 3. Página
Descripción de las pruebas:
* Crear página (borrador)
* Crear página (publicada)
* Eliminar página 
* Ordenar página por la más reciente

### 4. Tag:
Descripción de las pruebas:
* Crear tag (nombre extra largo)
* Crear tag (Sólo titulo)
* Eliminar tag
* Editar tag (con imagen png)

### 5. Filtros:
* Filtrar post por autor
* Filtrar página por autor