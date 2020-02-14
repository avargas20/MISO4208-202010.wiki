Se realizan pruebas básicas de navegabilidad dentro de la aplicación, evidenciando los siguientes flujos de navegación:

## Navegación

**Reportes y calculador:**
![Navegación car report](https://github.com/avargas20/MISO4208-202010/blob/master/static/navegacion_car_report.png)

**Configuración:**
![Navegación car report](https://github.com/avargas20/MISO4208-202010/blob/master/static/navegacion_car_report_settings1.png)

![Navegación car report](https://github.com/avargas20/MISO4208-202010/blob/master/static/navegacion_car_report_settings2.png)

**Ayuda:**
![https://github.com/avargas20/MISO4208-202010/blob/master/static/navegacion_car_report_help.png)

## Funcionalidades destacadas

* Añadir uno o más carros
* Ingresar datos sobre tanqueo de gasolina
* Ingresar otros tipos de gastos
* Hacer cálculos sobre los diferentes gastos
* Visualizar reportes
* Recordatorios relacionados con el mantenimiento del carro
* Exportar o importar datos

### Diccionario de datos

| Funcionalidad: Add car            |                                |              |
|-----------------------------------|--------------------------------|--------------|
| Campo                             | Tipo                           | Validaciones |
| Name                              | Texto                          | Not null     |
| Initial mileage                   | Numérico                       |              |
| Color in reports                  | Menú para selección de colores |              |
| Suspend                           | Checkbox                       |              |
| Funcionalidad: Other income       |                                |              |
| Title                             | Texto                          |              |
| Total distance                    | Numérico                       |              |
| Price                             | Numérico                       | != 0         |
| Date                              | Calendario                     |              |
| Time                              | Reloj                          | AM/PM        |
| Recurrence                        | Spinner                        |              |
| Note                              | Texto                          |              |
| Car                               | Spinner                        |              |
| Funcionalidad: Other Expenditures |                                |              |
| Title                             | Texto                          |              |
| Total distance                    | Numérico                       |              |
| Price                             | Numérico                       | != 0         |
| Date                              | Calendario                     |              |
| Time                              | Reloj                          | AM/PM        |
| Recurrence                        | Spinner                        |              |
| Note                              | Texto                          |              |
| Car                               | Spinner                        |              |
| Funcionalidad: Add refueling      |                                |              |
| Total distance [km]               | Numérico                       | Not null     |
| Volume [l]                        | Numérico                       | Not null     |
| Fuel type                         | Spinner                        |              |
| Partial                           | Checkbox                       |              |
| Total price                       | Numérico                       |              |
| Date                              | Calendario                     |              |
| Time                              | Reloj                          | AM/PM        |
| Note                              | Texto                          |              |
| Car                               | Spinner                        |              |
| Funcionalidad: Calculator         |                                |              |
| Conversion                        | Spinner                        |              |
| Sin nombre                        | Numérico                       |              |
***
