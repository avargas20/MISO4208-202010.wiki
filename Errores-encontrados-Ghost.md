# Error 1. Error al enviar invitaciones

Se detecta que al enviar invitaciones a usuarios con rol editor, la aplicación se queda pegada hasta mostrar un error.

Al refrescar la página la invitación aparece como enviada pero no llega al usuario.

Los pasos para replicar el error son:

1. Iniciar sesión
2. Hacer clic en Staff
3. Hacer clic en Invite people
4. Ingresar el correo del usuario que desea invitar y seleccionar el perfil editor
5. Hacer clic en Send invitation now 

A continuación se generó un gif mostrando el error:

[[imagenes/Ghost/error.gif]]

Bug reportado en Jira: [seguir enlace](https://miso4208.atlassian.net/browse/PG6-2?atlOrigin=eyJpIjoiNGJhMDhjMjkxMDA5NDc5ZGE2NDY0YTg5Y2RjMTg3MzYiLCJwIjoiaiJ9)