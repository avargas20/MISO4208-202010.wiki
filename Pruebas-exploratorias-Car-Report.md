Se realizan pruebas básicas de navegabilidad dentro de la aplicación, evidenciando lo siguiente.

### Navegación dentro de la app:
![Navegación car report](https://github.com/avargas20/MISO4208-202010/blob/master/static/navegacion_car_report.png)

**Funcionalidades destacadas:**

* Añadir uno o más carros
* Ingresar datos sobre tanqueo de gasolina
* Ingresar otros tipos de gastos
* Hacer cálculos sobre los diferentes gastos
* Visualizar reportes
* Exportar o importar datos
* Recordatorios relacionados con el mantenimiento del carro


| Diccionarion de datos de la aplicación |                                |              |
|----------------------------------------|--------------------------------|--------------|
| Funcionalidad: Add car                 |                                |              |
| Campo                                  | Tipo                           | Validaciones |
| Name                                   | Texto                          | Not null     |
| Initial mileage                        | Numérico                       |              |
| Color in reports                       | Menú para selección de colores |              |
| Suspend                                | Checkbox                       |              |
| Funcionalidad: Other income            |                                |              |
| Title                                  | Texto                          |              |
| Total distance                         | Numérico                       |              |
| Price                                  | Numérico                       | != 0         |
| Date                                   | Calendario                     |              |
| Time                                   | Reloj                          | AM/PM        |
| Recurrence                             | Spinner                        |              |
| Note                                   | Texto                          |              |
| Car                                    | Spinner                        |              |
| Funcionalidad: Other Expenditures      |                                |              |
| Title                                  | Texto                          |              |
| Total distance                         | Numérico                       |              |
| Price                                  | Numérico                       | != 0         |
| Date                                   | Calendario                     |              |
| Time                                   | Reloj                          | AM/PM        |
| Recurrence                             | Spinner                        |              |
| Note                                   | Texto                          |              |
| Car                                    | Spinner                        |              |
| Funcionalidad: Add refueling           |                                |              |
| Total distance [km]                    | Numérico                       | Not null     |
| Volume [l]                             | Numérico                       | Not null     |
| Fuel type                              | Spinner                        |              |
| Partial                                | Checkbox                       |              |
| Total price                            | Numérico                       |              |
| Date                                   | Calendario                     |              |
| Time                                   | Reloj                          | AM/PM        |
| Note                                   | Texto                          |              |
| Car                                    | Spinner                        |              |
| Funcionalidad: Calculator              |                                |              |
| Conversion                             | Spinner                        |              |
| Sin nombre                             | Numérico                       |              |

***
