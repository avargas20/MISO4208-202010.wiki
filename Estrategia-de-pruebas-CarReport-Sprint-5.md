# Descripción de la app bajo pruebas
Ghost es una solución de gestión de contenidos basado en NodeJS, con multitud de integraciones que permite una completa personalización del aspecto. Es una solución que resulta muy amigable para cualquier desarrollador.

**Página web:** http://ec2-35-153-19-55.compute-1.amazonaws.com/ghost/#/signin

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 2 tester.
* **Tiempo:** dedicación semanal.

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
|Realizar pruebas manuales                                                     | 5                        |
|Mejorar scripts para pruebas E2E con Puppeteer                                | 4                      |
|Documentar hallazgos y Wiki                                                                           | 2                        |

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
* Puppeteer

# Objetivos del proceso de pruebas.
* Encontrar 30 errores y probar 15 funcionalidades en la aplicación
* Validar la calidad de la estrategia de pruebas en cuanto 

# Funcionalidades a probar

A continuación se detallan las funcionalidades incluidas en este sprint:

Labs
* Sent test email configuration

Design
* Upload a theme
* Activate a theme
* Update navigation links

General
* Update publication info
* Update publication identity
* Update site meta settings
* Update social accounts
* Change password for site

Staff
* Invite people (administrator, editor, author and contributor roles)
* Resend invitation

View site
* Navigate in web site
* Share site on social networks

# Tipos y niveles de pruebas

* Nivel: aceptación
* Tipo: E2E y manuales