Se realizaron pruebas exploratorias a las siguientes funcionalidades de la aplicación:

### Diagrama de navegación

<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/Navegaci%C3%B3n%20Wikipedia.png">

### Ingresar a la app

Se identificó que si la autenticación es válida la aplicación redirecciona a la búsqueda de artículos y permite visualizar los artículos relacionados con los temas de actualidad (Funciona según lo esperado).

<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-pagina_principal.png" width="300">

***

### Ver listas

Esta funcionalidad permite visualizar en forma de lista los artículos guardados y el total de los mismos (Funciona según lo esperado).

<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-mis_listas.png" width="300">

***

### Página de búsquedas

Esta funcionalidad permite buscar artículos dentro de la aplicación y seleccionar el idioma de su preferencia (Funciona según lo esperado).

<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-busqueda.png" width="300">

<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-realziar_busqueda.png" width="300">

***

### Mostrar artículo

Esta funcionalidad permite visualizar el contenido de los artículos consultados (Funciona según lo esperado).

<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-ver_articulo.png" width="300">

***

### Ver historial

Esta funcionalidad permite visualizar en forma de lista el historial de artículos consultados (Funciona según lo esperado).

<img src="https://github.com/avargas20/MISO4208-202010/blob/master/static/wikipedia-mi_historial.png" width="300">

## Diccionario de Datos

Se generó una versión básica del diccionario de datos de acuerdo a los menús explorados:

| Main            |        |              |
|-----------------|--------|--------------|
| search          | string | Not null     |

| Join            |        |              |
|-----------------|--------|--------------|
| username        | string | Not null     |
| password        | string | Not null     |

| My Lists        |        |              |
|-----------------|--------|--------------|
| search          | string | Not null     |

| History         |        |              |
|-----------------|--------|--------------|
| search          | string | Not null     |