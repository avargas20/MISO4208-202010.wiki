# Descripción de la app bajo pruebas
Ghost es una solución de gestión de contenidos basado en NodeJS, con multitud de integraciones que permite una completa personalización del aspecto. Es una solución que resulta muy amigable para cualquier desarrollador.

**Página web:** http://ec2-52-205-249-174.compute-1.amazonaws.com/ghost/#/signin

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 1 tester.
* **Tiempo:** dedicación semanal.

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Generar mutantes para la aplicación mediante Stryker | 8                        |

## Infraestructura disponible

* 1 Instancia Amazon EC2 con la aplicación desplegada

* 1 Computador IMac

| SO         | macOS Mojave                   |
|------------|--------------------------------|
| Versión    | 10.14.6                        |
| Procesador | 1,6 GHz Intel Core i5          |
| Memoria    | 8 GB 1867 MHz DDR3             |
| Gráficos   | Intel HD Graphics 6000 1536 MB |

## Posibles herramientas a usar
* Stryker

# Objetivos del proceso de pruebas.
* Realizar pruebas de mutación con Stryker en la aplicación.
* Listar información de las mutaciones realizadas.

# Niveles y tipos de pruebas
* Nivel: unidad
* Tipo: Pruebas unitarias
