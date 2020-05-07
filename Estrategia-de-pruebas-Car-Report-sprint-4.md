# Descripción de la app bajo pruebas
Car Report es una aplicación Android que permite administrar los costos de un vehiculo o crear recordatorios basados en el uso de este, como por ejemplo inspecciones periódicas o mantenimientos y presentarlos en reportes amigables. Permite la sincronización con Dropbox y Google Drive.

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* Recurso humano: 1 tester
* Tiempo: dedicación semanal

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Generar mutantes para la aplicación mediante MutApk | 8                        |


## Infraestructura disponible

* Portátil:

| Característica      | Descripción                                                                 |
|---------------------|-----------------------------------------------------------------------------|
| Operating System    | Windows 10 Home 64-bit (10.0, Build 18363) (18362.19h1_release.190318-1202) |
| System Model        | Predator PH315-51                                                           |
| BIOS                | V1.19 (type: UEFI)                                                          |
| Processor           | Intel(R) Core(TM) i7-8750H CPU @ 2.20GHz (12 CPUs), ~2.2GHz                 |
| Memory              | 16384MB RAM                                                                 |
| Available OS Memory | 16226MB RAM                                                                 |

* Emulador Android Studio: Pixel 2 API 29

## Posibles herramientas a usar
* MutApk

# Objetivos del proceso de pruebas.

* Generar mutantes de la aplicación a partir de los operadores seleccionados.
* Listar información de las mutaciones realizadas.

# Niveles y tipos de pruebas

* Nivel: aceptación
* Tipo: E2E