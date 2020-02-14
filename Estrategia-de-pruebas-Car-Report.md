# Descripción de la app bajo pruebas
Car Report es una aplicación Android que permite administrar los costos de un vehiculo o crear recordatorios basados en el uso de este, como por ejemplo inspecciones periódicas o mantenimientos y presentarlos en reportes amigables. Permite la sincronización con Dropbox y Google Drive.

# Contexto de ejecución de las pruebas
## Presupuesto de pruebas
* **Recurso Humano:** 1 ingeniero.
* **Tiempo:**
Los tiempos invertidos y el detalle de cada actividad fueron los siguientes:

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Adecuación de ambiente de desarrollo (Android Studio y maquina virtual de un dispositivo Android) | 3                        |
| Clonar y montar código de la aplicación                                                           | 0.5                      |
| Análisis del código de la aplicación                                                              | 2                        |
| Probar todas las distintas características de la aplicación                                       | 1                        |
| Seleccionar características "core" que serán probadas                                             | 0.5                      |
| Documentación en la wiki de las características "core" que serán probadas                         | 3                        |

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
Las herramientas para probar las apps móviles aún se encuentran en determinación

# Objetivos del proceso de pruebas
Los objetivos del proceso de pruebas tienen como fin probar las principales características funcionales mencionadas en este plan para encontrar la mayor cantidad de defectos posibles

### Tiempos asignados al proyecto
* 4 horas dedicadas de uno de los integrantes del equipo





# Funcionalidades a probar
Para la aplicación móvil Car Report se realizaron pruebas manuales para entender la aplicación, a partir de estas pudimos identificar los siguientes grupos de "features" a probar, así como los pasos para realizarlos:

### 1. Agregar un nuevo vehiculo, acciones a probar:
* 1. Indicar nombre
* 2. Indicar color para identificarlo dentro de la app
* 3. Indicar kilometraje inicial
* 4. Indicar si se encuentra activo o inactivo

Pantallas asociadas a esta funcionalidad:

![](https://github.com/avargas20/MISO4208-202010/blob/master/static/carreport-agregarvehiculo.png)


### 2. Agregar un nuevo evento del vehiculo, acciones a probar:
* 1. Agregar un ingreso
* 2. Agregar un gasto
* 3. Agregar reporte de combustible

Pantallas asociadas a esta funcionalidad

![](https://github.com/avargas20/MISO4208-202010/blob/master/static/carreport-agregarevento.png)


### 3. Visualización de reportes, acciones a probar:
* 1. Visualizar reporte de consumo de combustible
* 2. Visualizar reporte de precio invertido en combustible
* 3. Visualizar reporte de distancia recorrida
* 4. Visualizar reporte de costos generales del vehiculo

Pantallas asociadas a esta funcionalidad

![](https://github.com/avargas20/MISO4208-202010/blob/master/static/carreport-verreportes.png)