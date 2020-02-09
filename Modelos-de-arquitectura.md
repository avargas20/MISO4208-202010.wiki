## Diagrama de contexto
A continuación se describe el diagrama de contexto planeado de nuestra aplicación:

![Diagrama contexto](https://github.com/avargas20/MISO4208-202010/blob/master/static/diagrama_contexto.png)

La aplicación será una solución web que recibirá solicitudes de pruebas de parte de los usuarios en una capa web, esta capa se encargará de gestionar y enviar las solicitudes a otra capa que hará las veces de "worker", la cual procesará las solicitudes, las ejecutará y dejará los soportes de estas en un repositorio de información que podrá ser consultado eventualmente por los usuarios de la aplicación.

## Diagrama de componentes
A continuación se describe el diagrama de componentes planeado de nuestra aplicación:

![Diagrama de componentes](https://github.com/avargas20/MISO4208-202010/blob/master/static/diagrama_componentes.png)

La aplicación estará desplegada en una instancia EC2 de tipo gratuito, esta instancia recibirá las solicitudes de pruebas de los clientes y las enviará a una cola SQS de Amazon. 
De forma asíncrona otra instancia EC2 de tipo gratuito, procesará la solicitud y generará los resultados guardandolos en un FileServer que compartirá con la instancia Web, así como también de una BD RDS de Amazon.
La capa web también se encarga de mostrar los resultados de las pruebas a los usuarios, para hacerlo consulta el FileServer y la BD y muestra por pantalla a los usuarios los resultados.
