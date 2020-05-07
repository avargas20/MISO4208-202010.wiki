# Descripción de la app bajo pruebas

Wikipedia (versión móvil) es una aplicación de enciclopedia libre colaborativa para dispositivos que corren bajo el sistema operativo Android o IOS. 

En este caso se tendrá en cuenta la aplicación disponible para Android. [Ver repositorio](https://github.com/Wikimedia/apps-Android-Wikipedia).

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* Recurso humano: 1 tester
* Tiempo: dedicación semanal

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Generar mutantes para la aplicación mediante MutApk | 8                        |


## Infraestructura disponible
* Portátil Dell

| Característica      | Descripción                                                                 |
|---------------------|-----------------------------------------------------------------------------|
| Operating System    |  Windows  10 Pro 64-bit (10.0, Build 17763) (17763.rs5_release.180914-1434) |
| System Model        |  Latitude 7490                                                              |
| BIOS                |  1.5.1 (type  UEFI)                                                         |
| Processor           |  Intel(R) Core(TM) i7-8650U CPU @ 1.90GHz (8 CPUs), ~2.1GHz                 |
| Memory              |  16384MB RAM                                                                |
| Available OS Memory |  16264MB RAM                                                                |

* Emulador Android Studio: Nexus 5 API 26

## Posibles herramientas a usar

* MutAPK


# Objetivos del proceso de pruebas.

* Generar mutantes de la aplicación a partir de los operadores seleccionados.
* Listar información de las mutaciones realizadas.

# Niveles y tipos de pruebas

* Nivel: aceptación
* Tipo: E2E
