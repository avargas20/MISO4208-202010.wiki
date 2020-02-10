# Descripción de la app bajo pruebas

Wikipedia (versión móvil) es una aplicación de enciclopedia libre colaborativa para dispositivos que corren bajo el sistema operativo Android o IOS. 

En este caso se tendrá en cuenta la aplicación disponible para Android. [Ver repositorio](https://github.com/Wikimedia/apps-Android-Wikipedia).

# Contexto de ejecución del proceso de pruebas
## Presupuesto de pruebas
* Recurso humano: 2 testers
* Tiempo: dedicación semanal

| Actividad                                                                                         | Tiempo invertido (horas) |
|---------------------------------------------------------------------------------------------------|--------------------------|
| Configurar ambiente de desarrollo (Android Studio) y estabilizar aplicación | 3                        |
| Analizar el código de la aplicación                                                              | 2                        |
| Probar funcionalidad y características de la aplicación                                       | 1                        |
| Seleccionar características core                                             | 1                      |
| Documentar los resultados                         | 3                        |


## Infraestructura disponible
* Computador IMac

| SO         | macOS Mojave                   |
|------------|--------------------------------|
| Versión    | 10.14.6                        |
| Procesador | 1,6 GHz Intel Core i5          |
| Memoria    | 8 GB 1867 MHz DDR3             |
| Gráficos   | Intel HD Graphics 6000 1536 MB |

* Emulador de celular Pixel 2 API 29


## Posibles herramientas a usar
Aún sin determinar, ya que el software es de tipo móvil.

# Objetivos del proceso de pruebas.

* Entender el comportamiento de la aplicación a nivel funcional y de programación.
* Probar las principales características funcionales e identificar los posibles fallos.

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
