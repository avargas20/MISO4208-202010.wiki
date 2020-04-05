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
| Encontrar errores en la aplicación                                       | 4                        |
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

### 1. Autenticación en la aplicación
* Ingresar con una cuenta válida
* Ingresar con una cuenta inválida
* Salir

[Script de Calabash - Login](Scripts/Scripts-calabash-Wikipedia/wikipedia_login.feature "Script de Calabash - Login")

***

### 2. Búsqueda de artículos
* Buscar algo que exista.
* Buscar algo que no exista.

[Script de Calabash - Búsqueda de artículos](Scripts/Scripts-calabash-Wikipedia/wikipedia_search.feature "Script de Calabash - Búsqueda de artículos")

***

### 3. Historial
* Una página se agrega al historial.
* Remover una página del historial.

[Script de Calabash - Historial](Scripts/Scripts-calabash-Wikipedia/wikipedia_history.feature "Script de Calabash - Historial")

***

### 4. Lista
* Agregar un artículo a una lista
* Remover un artículo de la lista.

[Script de Calabash - Lista](Scripts/Scripts-calabash-Wikipedia/wikipedia_list.feature "Script de Calabash - Lista")

***

### 5. Ajustes
* Cambiar tema de la aplicación

[Script de Calabash - Ajuste](Scripts/Scripts-calabash-Wikipedia/wikipedia_settings.feature "Script de Calabash - Ajustes")

***

### 6. Notificaciones
* Ver mensaje recibido

[Script de Calabash - Notificaciones](Scripts/Scripts-calabash-Wikipedia/wikipedia_notifications.feature "Script de Calabash - Notificaciones")

***

### 7. Acerca de
* Visualizar información sobre Wikipedia

[Script de Calabash - Acerca de](Scripts/Scripts-calabash-Wikipedia/wikipedia_about.feature "Script de Calabash - Acerca de")

***

### 8. Configuración
* Eliminar de la vista principal la sección de noticias

[Script de Calabash - Configuración](Scripts/Scripts-calabash-Wikipedia/wikipedia_configure.feature "Script de Calabash - Configuración")

***

### 9. Ediciones sugeridas
* Visualizar las ediciones sugeridas

[Script de Calabash - Ediciones sugeridas](Scripts/Scripts-calabash-Wikipedia/wikipedia_edit.feature "Script de Calabash - Ediciones sugeridas")



