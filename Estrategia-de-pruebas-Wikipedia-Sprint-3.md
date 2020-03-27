# Descripción de la app bajo pruebas

Wikipedia (versión móvil) es una aplicación de enciclopedia libre colaborativa para dispositivos que corren bajo el sistema operativo Android o IOS. 

En este caso se tendrá en cuenta la aplicación disponible para Android. [Ver repositorio](https://github.com/Wikimedia/apps-Android-Wikipedia).

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* Recurso humano: 1 tester
* Tiempo: dedicación semanal

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Configurar ambiente de desarrollo (Android Studio) y estabilizar aplicación | 3                        |
| Desarrollar los diferentes escenarios en calabash                                       | 8                        |
| Documentar los resultados                         | 3                        |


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

* Emulador de celular Nexus 5 API 26


## Posibles herramientas a usar
* Calabash
* Monkeys

# Objetivos del proceso de pruebas.

* Realizar pruebas E2E con la herramienta calabash para 15 funcionalidades de la aplicación.
* Tomar screenshot en los escenarios probados en Calabash para hacer pruebas VRT
* Identificar posibles fallos en la aplicación.
* Realizar pruebas aleatorias a través de Monkeys

# Funcionalidades a probar
Se han identificado los siguientes grupos de características para ser probados en la aplicación:

## 1. Autenticación en la aplicación
* Ingresar con una cuenta válida
* Ingresar con una cuenta inválida
* Salir

Pantallas asociadas a esa funcionalidad:

<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-1-login.png" width="300">
<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-2-registro.png" width="300">
<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-3-logout.png" width="300">

***

## 2. Búsqueda de artículos
* Buscar algo que exista.
* Buscar algo que no exista.

Pantallas asociadas a esa funcionalidad:

<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-4-buscar.png" width="300">

***

## 3. Historial
* Una página se agrega al historial.
* Remover una página del historial.

<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-5-historia.png" width="300">
<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-6-eliminar-historia.png" width="300">
