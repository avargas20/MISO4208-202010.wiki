
## Contexto de ejecución de las pruebas
### Tiempos invertidos
Los tiempos invertidos y el detalle de cada actividad fueron los siguientes:

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Adecuación de ambiente de desarrollo (Android Studio y maquina virtual de un dispositivo Android) | 3                        |
| Clonar y montar código de la aplicación                                                           | 0.5                      |
| Análisis del código de la aplicación                                                              | 2                        |
| Probar todas las distintas características de la aplicación                                       | 1                        |
| Seleccionar características "core" que serán probadas                                             | 0.5                      |
| Documentación en la wiki de las características "core" que serán probadas                         | 3                        |

### Recursos del equipo
* Computador Windows 10 Home Edition
* Emulador de celular Pixel 2 API 29

### Tiempos asignados al proyecto
* 4 horas dedicadas de uno de los integrantes del equipo

### Objetivos
Los objetivos del proceso de pruebas tienen como fin probar las principales características funcionales mencionadas en este plan para encontrar la mayor cantidad de defectos posibles



## Pruebas realizadas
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