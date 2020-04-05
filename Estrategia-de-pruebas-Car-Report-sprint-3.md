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

### 1. Agregar combustuble:

[Script de Calabash - Agregar combustible](Scripts/Scripts-calabash-CarReport/agregar_combustible.feature "Script de Calabash - Agregar combustible")

***

### 2. Agregar gasto:

[Script de Calabash - Agregar gasto](Scripts/Scripts-calabash-CarReport/agregar_gasto.feature "Script de Calabash - Agregar gasto")

***

### 3. Agregar ingreso:

[Script de Calabash - Agregar ingreso](Scripts/Scripts-calabash-CarReport/agregar_ingreso.feature "Script de Calabash - Agregar ingreso")

***

### 4. Agregar recordatorio:

[Script de Calabash - Agregar recordatorio](Scripts/Scripts-calabash-CarReport/agregar_recordatorio.feature "Script de Calabash - Agregar recordatorio")

***

### 5. Agregar tipo combustible:

[Script de Calabash - Agregar tipo combustible](Scripts/Scripts-calabash-CarReport/agregar_tipo_combustible.feature "Script de Calabash - Agregar tipo combustible")

***

### 6. Cambiar ajustes generales:

[Script de Calabash - Cambiar ajustes generales](Scripts/Scripts-calabash-CarReport/cambiar_ajustes_generales.feature "Script de Calabash - Cambiar ajustes generales")

***

### 7. Crear demo data:
[Script de Calabash - Crear demo data](Scripts/Scripts-calabash-CarReport/crear_demo_data.feature "Script de Calabash - Crear demo data")

***

### 8. Crear respaldo:

[Script de Calabash - Crear respaldo](Scripts/Scripts-calabash-CarReport/crear_respaldo.feature "Script de Calabash - Crear respaldo")

***

### 9. Eliminar vehículo:

[Script de Calabash - Eliminar vehículo](Scripts/Scripts-calabash-CarReport/eliminar_vehiculo.feature "Script de Calabash - Eliminar vehiculo")

***

### 10. Exportar CSV:

[Script de Calabash - Exportar CSV](Scripts/Scripts-calabash-CarReport/exportar_CSV.feature "Script de Calabash - Exportar CSV")

***

### 11. Modificar vehículo:

[Script de Calabash - Modificar vehículo](Scripts/Scripts-calabash-CarReport/modificar_vehiculo.feature "Script de Calabash - Modificar vehículo")

***

### 12. Acerca de:

[Script de Calabash - Acerca de](Scripts/Scripts-calabash-CarReport/pantalla_about.feature "Script de Calabash - Acerca de")

***

### 13. Ayuda:

[Script de Calabash - Ayuda](Scripts/Scripts-calabash-CarReport/pantalla_ayuda.feature "Script de Calabash - Ayuda")

***

### 14. Registrar vehículo:

[Script de Calabash - Registrar vehículo](Scripts/Scripts-calabash-CarReport/registrar_vehiculo.feature "Script de Calabash - Registrar vehículo")

