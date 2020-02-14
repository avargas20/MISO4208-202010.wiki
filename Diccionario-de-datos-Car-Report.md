El siguiente diccionario de datos ha sido elaborado teniendo en cuenta los diferentes formularios de la aplicación:

| Cars                   |         |                                                                     |
|------------------------|---------|---------------------------------------------------------------------|
| Campo                  | Tipo    | Validaciones                                                        |
| car_name               | string  | Not null                                                            |
| color                  | int     |                                                                     |
| suspended_since        | date    |                                                                     |
| fuel_types             |         |                                                                     |
| fuel_type_name         | string  | Not null                                                            |
| category               | string  |                                                                     |
| other_costs            |         |                                                                     |
| mileage                | int     |                                                                     |
| price                  | int     |                                                                     |
| recurrence_interval    | int     | 0 = once, 1 = daily, 2 = monthly, 3 = every quarter, 4 = every year |
| recurrence_multiplier  | int     |                                                                     |
| title                  | string  | Not null                                                            |
| date                   | date    |                                                                     |
| note                   | string  |                                                                     |
| end_date               | date    |                                                                     |
| Refuelings             |         |                                                                     |
| partial                | boolean |                                                                     |
| date                   | date    |                                                                     |
| note                   | string  |                                                                     |
| volume                 | float   |                                                                     |
| fuel_type              | int     |                                                                     |
| price                  | float   |                                                                     |
| mileage                | int     |                                                                     |
| Reminders              |         |                                                                     |
| title                  | string  | Not null                                                            |
| after_time_span_unit   | int     | 0 = days, 1 = months, 2 = years                                     |
| after_time_span_count  | int     |                                                                     |
| after_distance         | int     |                                                                     |
| start_date             | date    |                                                                     |
| start_mileage          | int     |                                                                     |
| notification_mismissed | boolean |                                                                     |
| snoozed_until          | date    |                                                                     |