# Descripción de la app bajo pruebas
Ghost es una solución de gestión de contenidos basado en NodeJS, con multitud de integraciones que permite una completa personalización del aspecto. Es una solución que resulta muy amigable para cualquier desarrollador.

**Página web:** http://ec2-52-205-249-174.compute-1.amazonaws.com/ghost/#/signin

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 2 tester.
* **Tiempo:** dedicación semanal.

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Realizar los scripts para pruebas con Puppeteer                                                   | 5                        |
| Desarrollar funcionalidad para realizar VRT                                                       | 10                      |
| Documentación en la wiki                                                                          | 2                        |

## Infraestructura disponible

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
* Puppeteer

# Objetivos del proceso de pruebas.
* Realizar pruebas E2E con Puppeteer a las principales funcionalidades de la aplicación.
* Realizar VRT a partir de los screenshots recolectados en las pruebas.
* Determinar si la prueba con VRT ha sido exitosa o no.

# Funcionalidades a probar

### 1. Login 

* Login con email inválido
* Login con contraseña inválida
* Login sin ingresar datos
* Login válido

([Ver script](Scripts/Scripts-Puppeteer-Ghost/login.test.js))

***

### 2. Post 

* Crear post (borrador)
* Crear post (publicado)
* Eliminar post 
* Ordenar post por el más reciente

([Ver script](Scripts/Scripts-Puppeteer-Ghost/posts.test.js))

***

### 3. Página 

* Crear página (borrador)
* Crear página (publicada)
* Eliminar página 
* Ordenar página por la más reciente

([Ver script](Scripts/Scripts-Puppeteer-Ghost/pages.test.js))

***

### 4. Tag 

* Crear tag (nombre extra largo)
* Crear tag (Sólo titulo)
* Eliminar tag
* Editar tag (con imagen png)

([Ver script](Scripts/Scripts-Puppeteer-Ghost/tags.test.js))

***

### 5. Filtros 

* Filtrar post por autor
* Filtrar página por autor
* Filtrar página por autor

([Ver script](Scripts/Scripts-Puppeteer-Ghost/filter.test.js))