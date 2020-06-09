# Descripción de la app bajo pruebas

Wikipedia (versión móvil) es una aplicación de enciclopedia libre colaborativa para dispositivos que corren bajo el sistema operativo Android o IOS. 

En este caso se tendrá en cuenta la aplicación disponible para Android. [Ver repositorio](https://github.com/Wikimedia/apps-Android-Wikipedia).


# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 1 tester.
* **Tiempo:** dedicación semanal.


| Actividad                                                           | Tiempo invertido |
|---------------------------------------------------------------------|------------------|
| Realizar pruebas manuales                                           | 5                |
| Mejorar scripts Calabash de pruebas E2E                             | 4                |
| Documentar hallazgos Wiki                                           | 2                |
| Ejecutar scripts de pruebas automatizadas contra la aplicación      | 5                |
| Ejecutar scripts de pruebas automatizadas contra un set de mutantes | 5                |

## Infraestructura disponible

Para las pruebas de esta aplicación se cuenta con un PC de las siguientes características:

| Característica      | Descripción                                                                 |
|---------------------|-----------------------------------------------------------------------------|
| Operating System    |  Windows  10 Pro 64-bit (10.0, Build 17763) (17763.rs5_release.180914-1434) |
| System Model        |  Latitude 7490                                                              |
| BIOS                |  1.5.1 (type  UEFI)                                                         |
| Processor           |  Intel(R) Core(TM) i7-8650U CPU @ 1.90GHz (8 CPUs), ~2.1GHz                 |
| Memory              |  16384MB RAM                                                                |
| Available OS Memory |  16264MB RAM                                                                |

En este se instalarán emuladores de Android para realizar las pruebas:

* Emulador de celular Pixel 2 API 29
* Emulador de celular Pixel 2 API 22
* Emulador de celular Nexus 5 API 29


## Herramientas a usar
* Calabash for Android
* Android Studio
* MutAPK


# Objetivos del proceso de pruebas.
* Encontrar 30 errores y probar 15 funcionalidades en la aplicación
* Validar la calidad de la estrategia de pruebas 

# Funcionalidades a probar

A continuación se detallan las funcionalidades que se probaron en la aplicación a lo largo del semestre, están divididas entre las que se automatizaron y las que se probaron manualmente:

## Probadas con scripts automatizados

1. Autenticación en la aplicación
2. Búsqueda de artículos
3. Historial
4. Lista
5. Ajustes
6. Notificaciones
7. Acerca de
8. Configuración
9. Ediciones sugeridas

## Probadas manualmente:
1. Ir a la página del archivo de una imágen
2. Instalar wikipedia en una versión de android 4.0


# Tipos y niveles de pruebas

* Nivel: aceptación
* Tipo: E2E y manuales