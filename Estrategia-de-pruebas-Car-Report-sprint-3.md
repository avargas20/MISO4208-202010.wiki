# Descripción de la app bajo pruebas

Car Report es una aplicación Android que permite administrar los costos de un vehiculo o crear recordatorios basados en el uso de este, como por ejemplo inspecciones periódicas o mantenimientos y presentarlos en reportes amigables. Permite la sincronización con Dropbox y Google Drive.

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* Recurso humano: 1 tester
* Tiempo: dedicación semanal

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Desarrollar los diferentes escenarios en calabash | 8                        |
| Documentar los resultados                         | 3                        |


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

En este se instalarán emuladores de Android para realizar las pruebas, teniendo como principal:

* Emulador de celular Pixel 2 API 29


## Posibles herramientas a usar
* Calabash
* Monkeys

# Objetivos del proceso de pruebas.

* Realizar pruebas E2E con la herramienta calabash para 15 funcionalidades de la aplicación.
* Tomar screenshot en los escenarios probados en Calabash para hacer pruebas VRT
* Identificar posibles fallos en la aplicación.
* Realizar pruebas aleatorias a través de Monkeys

# Funcionalidades a probar

Para la aplicación móvil Car Report se realizaron pruebas manuales para entender la aplicación, a partir de estas pudimos identificar los siguientes grupos de "features" a probar, así como los pasos para realizarlos:

### 1. Agregar un nuevo vehiculo, acciones a probar:
* Indicar nombre
* Indicar color para identificarlo dentro de la app
* Indicar kilometraje inicial
* Indicar si se encuentra activo o inactivo

Pantallas asociadas a esta funcionalidad:

![](https://github.com/avargas20/MISO4208-202010/blob/master/static/carreport-agregarvehiculo.png)


### 2. Agregar un nuevo evento del vehículo, acciones a probar:
* Agregar un ingreso
* Agregar un gasto
* Agregar reporte de combustible

Pantallas asociadas a esta funcionalidad

![](https://github.com/avargas20/MISO4208-202010/blob/master/static/carreport-agregarevento.png)


### 3. Visualización de reportes, acciones a probar:
* Visualizar reporte de consumo de combustible
* Visualizar reporte de precio invertido en combustible
* Visualizar reporte de distancia recorrida
* Visualizar reporte de costos generales del vehiculo

Pantallas asociadas a esta funcionalidad

![](https://github.com/avargas20/MISO4208-202010/blob/master/static/carreport-verreportes.png)