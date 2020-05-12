# Descripción de la app bajo pruebas
Ghost es una solución de gestión de contenidos basado en NodeJS, con multitud de integraciones que permite una completa personalización del aspecto. Es una solución que resulta muy amigable para cualquier desarrollador.

**Página web:** http://ec2-52-205-249-174.compute-1.amazonaws.com/ghost/#/signin


***

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 2 tester.
* **Tiempo:** dedicación semanal.

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Realizar los scripts para pruebas con Cucumber                                                    | 5                        |
| Desarrollar funcionalidad para generación de datos en la aplicación                               | 9                      |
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
* Cucumber

# Objetivos del proceso de pruebas.
* Realizar pruebas E2E con generación de datos a las principales funcionalidades de la aplicación.
* Generar datos con Faker.

# Funcionalidades a probar

* Login válido
* Crear post (borrador)
* Crear página (borrador)
* Crear tag (nombre extra largo)
* Crear tag (Sólo titulo)
* Editar tag
* Eliminar tag

# Tipos y niveles de pruebas

* Nivel: aceptación
* Tipo: E2E