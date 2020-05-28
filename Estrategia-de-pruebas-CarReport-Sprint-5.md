# Descripción de la app bajo pruebas
Car Report es una aplicación Android que permite administrar los costos de un vehiculo o crear recordatorios basados en el uso de este, como por ejemplo inspecciones periódicas o mantenimientos y presentarlos en reportes amigables. Permite la sincronización con Dropbox y Google Drive.

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 1 tester.
* **Tiempo:** dedicación semanal.


| Actividad                                                           | Tiempo invertido |
|---------------------------------------------------------------------|------------------|
| Realizar pruebas manuales                                           | 5                |
| Mejorar scripts Calabash de pruebas E2E                             | 4                |
| Documentar hallazgos Wiki                                           | 2                |
| Ejecutar scripts de pruebas automatizadas contra la apliacion       | 5                |
| Ejecutar scripts de pruebas automatizadas contra un set de mutantes | 5                |

## Infraestructura disponible

Para las pruebas de esta aplicación se cuenta con un PC de las siguientes características:

| Característica      | Descripción                                                                 |
|---------------------|-----------------------------------------------------------------------------|
| Operating System    | Windows 10 Home 64-bit (10.0, Build 18363) (18362.19h1_release.190318-1202) |
| System Model        | Predator PH315-51                                                           |
| BIOS                | V1.19 (type: UEFI)                                                          |
| Processor           | Intel(R) Core(TM) i7-8750H CPU @ 2.20GHz (12 CPUs), ~2.2GHz                 |
| Memory              | 16384MB RAM                                                                 |
| Available OS Memory | 16226MB RAM                                                                 |

En este se instalarán emuladores de Android para realizar las pruebas:

* Emulador de celular Pixel 2 API 29
* Emulador de celular Pixel 2 API 22
* Emulador de celular Nexus 5 API 29
* Emulador de celular Nexus S API 28

## Herramientas a usar
* Calabash for Android
* Android Studio
* MuteAPK


# Objetivos del proceso de pruebas.
* Encontrar 30 errores y probar 15 funcionalidades en la aplicación
* Validar la calidad de la estrategia de pruebas 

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