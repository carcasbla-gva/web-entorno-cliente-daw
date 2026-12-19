---
title: "PRACTICA1 AJAX"
topic: 4
type: "practice"
description: "Transcripción de PRACTICA1 AJAX; cotejo visual pendiente."
order: 1
sources:
  - "Ajax/Practicas/PRACTICA1-AJAX.pdf"
source: "Ajax/Practicas/PRACTICA1-AJAX.pdf"
sourcePages: 8
extractedPages: 8
conversionStatus: "text-extracted-review-required"
---

# PRACTICA1 AJAX

> Fuente: `Ajax/Practicas/PRACTICA1-AJAX.pdf` · 8 páginas; 8 con texto extraíble. Transcripción automática pendiente de cotejo visual.

> Página 1 · PRACTICA1-AJAX.pdf

DESARROLLO WEB EN  
 ENTORNO CLIENTE

     BLOQUE 2  
    PRACTICA 1

     AJAX

                    Página 1 de 8

> Página 2 · PRACTICA1-AJAX.pdf

INTRODUCCIÓN  
En este bloque vamos a trabajar con Ajax. En un principio, al ser algo novedoso,  
puedes pensar que es “algo” de gran dificultad, y que ese “algo” es un lenguaje  
nuevo, una tecnología diferente, etc. Como veréis en esta práctica Ajax se basa en  
conocimientos que ya tenéis adquiridos, bien en este módulo, JavaScript y DOM o  
bien en otros módulos del ciclo, HTML, CSS, XML, PHP, más el manejo del objeto  
XMLHttpRequest, que se gestiona en JavaScript y es el verdadero motor de Ajax.  
Os incluyo, en la parte de teoría, enlaces a varios manuales, unos básicos y otros de  
más nivel para que tengáis material de consulta. En esta práctica haremos unos  
ejercicios básicos para que podáis trabajar ya con páginas en modo asíncrono y  
manejar el objeto XMLHttpRequest, veréis a través de los ejemplos de los manuales  
que hay varias formas de programar este objeto pero el resultado es el mismo.

PRACTICA 1- INTRODUCCIÓN A AJAX

En la actualidad casi todas las páginas web son interactivas pudiéndose establecer  
una comunicación entre el usuario y el recurso recibido, produciéndose un diálogo  
entre el cliente y el servidor. Esta comunicación se puede hacer de dos formas: de  
modo síncrono, que es el que hemos usado hasta ahora y el modo asíncrono, que  
en la actualidad es el que se está usando debido a la popularidad que están  
adquiriendo tecnologías como el Ajax. Vamos a ver en qué consiste cada uno de  
estos modos de comunicación:  
Método de comunicación síncrono- Cuándo estamos trabajando en este método el  
navegador espera la respuesta del servidor hasta que nos devuelve el código HTML  
y se muestra la página solicitada. El tiempo de respuesta es mayor y a veces la  
sensación de espera es un poco molesta, porque el ordenador permanece  
bloqueado hasta que el servidor le responde. Si son pocas las llamadas que  
debemos solicitar puede no ser un problema pero si hay que recibir muchas  
respuestas del servidor y recargarse muchas veces la página no es el modo de  
comunicación apropiado.  
Método de comunicación asíncrono- Es el modo de respuesta que en la actualidad  
está más en auge debido al problema comentado que puede tener el método de  
comunicación síncrono. El mecanismo de comunicación asíncrona permite recargar  
una sola parte de la página sin que el resto de la página web pierda su  
funcionalidad. Esto ayuda a que las aplicaciones web tengan un aspecto similar a  
las de escritorio que es lo que se pretende en la actualidad.

Ajax es una tecnología de uso basada en un conjunto de tecnologías ya conocidas  
para trabajar en desarrollo web. Los datos se solicitan al servidor y se cargan en  
segundo plano sin interferir en la visualización ni en el comportamiento de la  
página. Como ya hemos comentado Ajax en si no es un lenguaje nuevo de  
programación, es una combinación de cuatro tecnologías ya existentes:

   -   XHTML y CSS para una presentación de la página web.  
   -   DOM para la visualización y acceso dinámico de los datos.  
   -   XML y XSLT para el intercambio y transformación de datos.  
   -   XMLHttpRequest para establecer la comunicación asíncrona con el servidor.  
   -   JavaScript para efectuar las funciones de llamada de Ajax.  
                                                                         Página 2 de 8

> Página 3 · PRACTICA1-AJAX.pdf

Vamos a ver un ejemplo:

&lt;html>

  &lt;head>

  &lt;title>Ejemplo con Ajax para sacar Fichero de Texto &lt;/title>

  &lt;script type = "text/javascript">

            var XMLHttpRequestObject = false;

                   if (window.XMLHttpRequest) {

                   XMLHttpRequestObject = new XMLHttpRequest();

                   } else if (window.ActiveXObject) {

                   XMLHttpRequestObject = new ActiveXObject("Microsoft.XMLHTTP");

                   }

  function sacardatos(datos, idDiv){

                 if(XMLHttpRequestObject) {

                         var objeto = document.getElementById(idDiv);

                         XMLHttpRequestObject.open("GET", datos);

                         XMLHttpRequestObject.onreadystatechange = function(){

                         if (XMLHttpRequestObject.readyState == 4 &amp;&amp;  
                         XMLHttpRequestObject.status == 200) {

                         objeto.innerHTML = XMLHttpRequestObject.responseText;

                                                             }

                                                                             }

                         XMLHttpRequestObject.send(null);

                                                }

                                          }

  &lt;/script>

  &lt;/head>

  &lt;body>

  &lt;H1>Mostrar Fichero de Texto en Ajax&lt;/H1>

  &lt;form>

                                                                           Página 3 de 8

> Página 4 · PRACTICA1-AJAX.pdf

&lt;input type = "button" value = "Mostrar Fichero" onclick =  
"sacardatos('datos.txt','contenedor')">

  &lt;/form>

  &lt;div id="contenedor" style="background-color:#99FF66;">

  &lt;p> Mostrar&amp;aacute; contenido del fichero &lt;/p>

  &lt;/div>

 &lt;/body>

&lt;/html>

En este ejemplo mostramos de forma asíncrona el contenido de un fichero de texto que tene-  
mos alojado en un servidor. Para que funcione, es necesario tener un fichero llamado datos .-  
txt en el mismo directorio en el que estará la página html del ejemplo. El texto del fichero por  
ejemplo puede ser simplemente un saludo “Hola a todos”.

Vamos a comentar algunas cosas de este ejemplo:

-La página web muestra un botón, al pinchar sobre él llamamos a la función” sacardatos” para  
que nos muestre la información del fichero de texto . Dicha información la mostrará en la zona  
del div(capa) cuyo identificador es contenedor. El nombre del fichero(realmente debe ser la  
URL donde se encuentra el elemento que vamos a extraer) y del identificador los pasamos en  
los parámetros de llamada de la función.

          &lt;input type = "button" value = "Mostrar Fichero"  
          onclick ="sacardatos('datos.txt','contenedor')">

-Vamos a ver como trabajamos con el objeto XMLHttpRequest. En primer lugar inicializamos la  
variable con un valor booleano falso para poder verificar posteriormente si el objeto ha sido co -  
rrectamente creado. Después comprobamos el tipo de navegador que estamos utilizando para  
instanciar correctamente el objeto. La primera parte del if es para la mayoría de navegadores y  
la parte del if else es para Internet Explorer.

            var XMLHttpRequestObject = false;

                    if (window.XMLHttpRequest) {

                    XMLHttpRequestObject = new XMLHttpRequest();

                    } else if (window.ActiveXObject) {

                    XMLHttpRequestObject = new ActiveXObject("Microsoft.XMLHTTP");

                    }

-La función “sacardatos” empieza verificando que el objeto XMLHttpRequest contiene un valor  
válido(distinto al false del inicio), si es así utilizamos el método open con la información pasada  
en los parámetros de la llamada a función. Usualmente utilizamos GET para enviar poca  
información pero también podemos utilizar POST cuando vamos a mandar muchos datos.

                                                                                     Página 4 de 8

> Página 5 · PRACTICA1-AJAX.pdf

Cuando cambia el estado del objeto XMLHttpRequest se dispara el evento  
“onreadystatechange”, podemos asignar el nombre de una función que será llamada cada  
vez que esto ocurra o también podemos incluir el código mediante una función anónima como  
en nuestro ejemplo.

       XMLHttpRequest.onreadystatechange = respuesta;

Respuesta seria una función que se ejecutaria cada vez que se disparará el evento  
‘onreadystatechange’ del objeto XMLHttpRequest

En este momento debemos tener en cuenta dos atributos readyState y status, el primero nos  
indicará cuando se han terminado de recibir los datos y el segundo nos indica si la  
comunicación con la URL ha sido correcta o se ha producido algún error.

        readyState puede tener los siguiente valores:

         0, sin inicializar, 1=abierto, 2=cabeceras recibidas, 3=cargando y 4 completado.

        status nos devuelve el estado como un número, por ejemplo 404 para “Not found” y 200  
         cuando se ha realizado correctamente la comunicación.

Por último recuperamos los datos del servidor y se los asignamos al div, cuyo nombre hemos  
pasado como parámetro. Con el atributo responseText del XMLHttpRequest devolvemos la  
respuesta como una cadena y la insertamos en el div con innerHTML.

Una vez creada la petición, se envía al servidor mediante el método send(). Es conveniente  
pasarle el parámetro null porque si se lanza sin parámetro en algunos navegadores da error.

             function sacardatos(datos, idDiv){

                   if(XMLHttpRequestObject) {

                            var objeto = document.getElementById(idDiv);

                            XMLHttpRequestObject.open("GET", datos);

                            XMLHttpRequestObject.onreadystatechange = function(){

                            if (XMLHttpRequestObject.readyState == 4 &amp;&amp;  
                            XMLHttpRequestObject.status == 200) {

                            objeto.innerHTML = XMLHttpRequestObject.responseText;

                                                                     }

                                                                                       }

                            XMLHttpRequestObject.send(null);

                                                   }

                                                                                     Página 5 de 8

> Página 6 · PRACTICA1-AJAX.pdf

}

Después de ver este ejemplo podéis seguir los ejemplos de la teoría. Os incluyo un fichero con  
varios enlaces a varios manuales, unos básicos y otros de más nivel para que tengáis material  
de consulta.

En esta práctica haremos unos ejercicios básicos pero que os servirán para que podáis traba -  
jar en modo asíncrono. La técnica básica es la vista en el ejemplo, también en lugar de fichero  
de texto podéis traer páginas HTML que se recargarán únicamente cuando se lo indiquemos  
(sustitución de Frames), traer imágenes, datos de ficheros XML, o información gestionada por  
programas PHP , etc. También puede cambiar la forma de programar el objeto XMLH -  
ttpRequest, podemos hacer funciones genéricas para que admitan diferentes parámetros de  
carga pero el funcionamiento del mismo es igual. El objeto X MLHttpRequest tiene varias pro -  
piedades y métodos, hemos visto brevemente alguno de ellos pero en la teoría lo veréis más  
ampliado y con algunos ejemplos.

Los ejercicios que debéis entregarme son los siguientes:

1.- Realizar un ejercicio similar al ejemplo guía para mostrar los datos de un fichero de texto.

2.- Realizar un ejercicio con dos enlaces a dos páginas web para que cada vez que se pinche  
en uno de los enlaces se cargue la página correspondiente de forma asíncrona . Las paginas  
html deben estar alojadas en el mismo lugar que la principal. No deben tener cabecera HTML,  
HEAD, TITLE ya que se incluyen como contenido dentro de otra página web.  
En este ejemplo que os visualizo al pinchar sobre inicio sale la página de inicio.html, cuyo códi-  
go es el siguiente:

&lt;h2 class="aligncenter">INICI&lt;/h2>  
        &lt;p class="aligncenter">  
                 &lt;em>Zona de continguts&lt;/em>  
        &lt;/p>

                                                                                     Página 6 de 8

> Página 7 · PRACTICA1-AJAX.pdf

3.- Realizar una página web que contenga una imagen que se cambie por otra de forma asín-  
crona (por ejemplo al pinchar un botón “cambio de imagen” se debe producir el cambio).

4.- Realizar una página web que muestre el contenido de un fichero XML de forma  
asíncrona( por ejemplo al pinchar en un botón “Mostrar fichero XML” se debe mostrar el conte -  
nido).

5.- Realizar un página web que haga una llamada a un fichero JavaScript(extension .js) y  
ejecute la respuesta correctamente(utiliza la funcion eval).

6.- Realiza una página web que ejecute el contenido de un programa que realizarás en php. El  
programa es libre, por ejemplo un programa para mostrar la fecha de sistema.(En este ejercicio  
no uses parámetros)

7.- Realiza una página web que ejecute el contenido de un programa que realizarás en php. El  
programa es libre, pero deber interactuar con los parámetros que le pasaremos con la orden  
GET.(En este ejercicio debes usar parámetros)

8.- Realiza una página web que muestre el contenido de un fichero JSON de forma  
asíncrona(por ejemplo al pinchar un botón “Mostrar fichero JSON” se debe mostrar el conteni-  
do).

9.- Realiza una página web que muestre un logo típico de la espera de información en Ajax(ej.  
Gif animado) mientras estamos esperando que nos devuelva algún dato con php.

MATERIALES  
      Editor de textos sin formato(Notepad++,Gedit…  
      Navegador de Internet(Explorer,Firefox…)

       .

BIBLIOGRAFIA Y OTROS RECURSOS  
      Página de la Wikipedia http://es.wikipedia.org/wiki/AJAX y enlaces externos  
       de esta página.  
      Manual “Introducción a Ajax” de la página www.librosweb.es  
      “Mantenimiento de portales en Internet” de Xavier Munté y Jordi Sabaté de la  
       editorial InforBooks.  
      “Diseño de páginas Web” de J.Mariano González Romano y J.Manuel Cordero  
       Valle.  
                                                                                 Página 7 de 8

> Página 8 · PRACTICA1-AJAX.pdf

CRITERIOS DE EVALUACIÓN  
La práctica se evaluará como: “satisfactoria” o ”no satisfactoria”.

FORMATO DE ENTREGA  
En formato electrónico en fichero comprimido, con el nombre del alumno, según el  
ejemplo:

                 Apellido1_nombre_bloq2prac1.zip

                                                                      Página 8 de 8
