# Descripción de la app bajo pruebas
Ghost es una solución de gestión de contenidos basado en NodeJS, con multitud de integraciones que permite una completa personalización del aspecto. Es una solución que resulta muy amigable para cualquier desarrollador.

**Página web:** http://ec2-52-205-249-174.compute-1.amazonaws.com/ghost/#/signin

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 2 ingenieros de prueba.
* **Tiempo:** Los tiempos invertidos y el detalle de cada actividad fueron los siguientes:

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Realizar los scripts para pruebas BDT en Cucumber                                                | 4                        |
| Implementar worker para Cucumber                                                 | 12                        |
| Implementar generación de datos                                                 | 12                        |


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
* Cucumber

# Objetivos del proceso de pruebas.
* Aplicar pruebas BDT con Cucumber a las principales funcionalidades de la aplicación.
* Generación de Datos masivo para pruebas BDT con Cucumber

# Funcionalidades a probar
Para la aplicación web Ghost se identifican los siguientes grupos de características y escenarios:

### 1. Post 
Descripción de las pruebas:
* Crear post (borrador)
* Crear post (publicado)
* Eliminar post 
* Ordenar post por el más reciente

***

# Niveles y tipos de pruebas
* Nivel: Sistema
* Tipo: BDT
