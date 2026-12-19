---
title: "PRACTICA2 JQUERY DIURNO(JQUERY AJAX) 2020"
topic: 3
type: "practice"
description: "Transcripción de PRACTICA2 JQUERY DIURNO(JQUERY AJAX) 2020; cotejo visual pendiente."
order: 4
sources:
  - "JQuery/Practicas/PRACTICA2-JQUERY-DIURNO(JQUERY-AJAX)-2020.pdf"
source: "JQuery/Practicas/PRACTICA2-JQUERY-DIURNO(JQUERY-AJAX)-2020.pdf"
sourcePages: 5
extractedPages: 5
conversionStatus: "text-extracted-review-required"
---

# PRACTICA2 JQUERY DIURNO(JQUERY AJAX) 2020

> Fuente: `JQuery/Practicas/PRACTICA2-JQUERY-DIURNO(JQUERY-AJAX)-2020.pdf` · 5 páginas; 5 con texto extraíble. Transcripción automática pendiente de cotejo visual.

> Página 1 · PRACTICA2-JQUERY-DIURNO(JQUERY-AJAX)-2020.pdf

DESARROLLO WEB EN  
 ENTORNO CLIENTE

     BLOQUE 3  
    PRACTICA 2

  JQUERY-AJAX

                    Página 1 de 5

> Página 2 · PRACTICA2-JQUERY-DIURNO(JQUERY-AJAX)-2020.pdf

INTRODUCCIÓN  
Conocemos ya la sintaxis básica de jQuery y también trabajamos con Ajax en el bloque  
anterior, en esta segunda práctica utilizaremos todos los conceptos vistos para trabajar con  
Ajax a través de jQuery,

PRACTICA 1

AJAX en jQuery  
Ya vimos que era Ajax, para que servía y como se utilizaba implementado el objeto  
XMLHttpRequest, jQuery trae incorporado un módulo para trabajar con AJAX, que hace muy  
sencillo su uso. Ejemplo básicos de utilización de $.ajax podrían ser los siguientes:

Ejemplo 1  
$.ajax({  
    type: "GET",  
    url: "ejer.js",  
    dataType: "script"  
    async:false;  
});

Ejemplo 2  
$.ajax({  
     type: "POST",  
     url: "programa.php",  
     data: "nombre=Maria&amp;apellido=Garcia",  
     success: respuestacorrecta,  
     error: respuestaerronea  
});

En el Ejemplo 1 utilizamos el método GET como método de envío, en el segundo ejemplo  
utilizamos el POST y le mandamos con data los parámetros que el programa php necesitará  
para ejecutarse correctamente.

La siguiente tabla muestra todas las opciones que se pueden definir para el método $.ajax.  
(www.librosweb.es – Manual Introducción a Ajax)

   Opción                                             Descripción  
Async  
            Indica si la petición es asíncrona. Su valor por defecto es true, el habitual para las  
            peticiones AJAX  
beforeSend  
            Permite indicar una función que modifique el objeto XMLHttpRequest antes de realizar la  
            petición. El propio objeto XMLHttpRequest se pasa como único argumento de la función  
            Permite establecer la función que se ejecuta cuando una petición se ha completado (y  
complete  
            después de ejecutar, si se han establecido, las funciones de success o error). La función  
            recibe el objeto XMLHttpRequest como primer parámetro y el resultado de la petición como  
            segundo argumento  
contentType Indica el valor de la cabecera Content-Type utilizada para realizar la petición. Su valor por  
                                                                                           Página 2 de 5

> Página 3 · PRACTICA2-JQUERY-DIURNO(JQUERY-AJAX)-2020.pdf

Opción                                            Descripción  
            defecto es application/x-www-form-urlencoded  
            Información que se incluye en la petición. Se utiliza para enviar parámetros al servidor. Si  
            es una cadena de texto, se envía tal cual, por lo que su formato debería ser  
data  
            parametro1=valor1&amp;parametro2=valor2. También se puede indicar un array asociativo  
            de pares clave/valor que se convierten automáticamente en una cadena tipo query string  
            El tipo de dato que se espera como respuesta. Si no se indica ningún valor, jQuery lo  
            deduce a partir de las cabeceras de la respuesta. Los posibles valores son: xml (se devuelve  
dataType  
            un documento XML correspondiente al valor responseXML), html (devuelve directamente  
            la respuesta del servidor mediante el valor responseText), script (se evalúa la respuesta  
            como si fuera JavaScript y se devuelve el resultado) y json (se evalúa la respuesta como si  
            fuera JSON y se devuelve el objeto JavaScript generado)  
            Indica la función que se ejecuta cuando se produce un error durante la petición. Esta  
error  
            función recibe el objeto XMLHttpRequest como primer parámetro, una cadena de texto  
            indicando el error como segundo parámetro y un objeto con la excepción producida como  
            tercer parámetro  
            Permite considerar como correcta la petición solamente si la respuesta recibida es diferente  
ifModified  
            de la anterior respuesta. Por defecto su valor es false  
processData  
            Indica si se transforman los datos de la opción data para convertirlos en una cadena de  
            texto. Si se indica un valor de false, no se realiza esta transformación automática  
            Permite establecer la función que se ejecuta cuando una petición se ha completado de forma  
success     correcta. La función recibe como primer parámetro los datos recibidos del servidor,  
            previamente formateados según se especifique en la opción dataType  
timeout  
            Indica el tiempo máximo, en milisegundos, que la petición espera la respuesta del servidor  
            antes de anular la petición  
type  
            El tipo de petición que se realiza. Su valor por defecto es GET, aunque también se puede  
            utilizar el método POST  
url         La URL del servidor a la que se realiza la petición

Algunos ejemplos interesantes del uso de $.ajax en este enlace:

http://luiscanada.com/blog/ajax-y-jquery-ejemplos-basicos/

Además de esta función genérica existen otras en jQuery para realizar funciones especificas  
como pueden ser: $.load, $.get(), $.post, etc.

Su utilización es muy sencilla, veamos la sintaxis de estas funciones y algunos ejemplos:

$.load

La función más simple para cargar contenido en Ajax es load(). Su sintaxis es la siguiente:

load(url,parametros,callback)

      url: La URL a la que se envía la petición.  
      parámetros: Parámetros que pasamos junto con la petición. "parámetros". La solicitud  
       se realiza mediante el método POST. Si queremos realizar una solicitud GET con los  
       parámetros, podemos incluirlos en la URL. .  
      callback: Llamada a la función que se encargará de gestionar la respuesta del servidor.  
                                                                                          Página 3 de 5

> Página 4 · PRACTICA2-JQUERY-DIURNO(JQUERY-AJAX)-2020.pdf

El primer parámetro es obligatorio, los otros dos son opcionales.

Por ejemplo

$("#contenedor").load("pagina.html");

Cargará la página y la dejará dentro del div “contenedor”.

Consultar este enlace para ver más información: http://www.desarrolloweb.com/articulos/uso-  
ajax-jquery.html

$.get

La función $.get se utiliza para realizar peticiones de forma sencilla con este método. Su  
sintaxis es la siguiente:

     $.get(url, datos, funcion, tipo_dato_respuesta)

El primer parámetro es obligatorio, los otros dos son opcionales.

Ejemplo:

$.get(“pagina.php", { nombre:"Maria", ciudad:"Castellon" });

Consultar este enlace para ver más información:  
http://www.desarrolloweb.com/articulos/funcion-get-jquery-ajax.html

$.post

Funciona de la misma manera que la anterior y con la misma sintaxis.

$.post('pagina.html', function(data) {  
  $('.result').html(data);  
});

Consultar este enlace para mayor información:

http://api.jquery.com/jQuery.post/

                                                                                    Página 4 de 5

> Página 5 · PRACTICA2-JQUERY-DIURNO(JQUERY-AJAX)-2020.pdf

Los ejercicios que debéis entregarme son los siguientes:

1º) Crea una página que nos muestre el contenido de un fichero de texto utilizando $.ajax al  
pinchar sobre el botón “Mostrar fichero de texto”.

2º) Crea una página que nos cargue otra página html utilizando el método $.load al pinchar  
sobre el botón “Carga una página html”.

3º) Crea una página que nos muestre el contenido de un fichero XML utilizando el método $.get  
al pinchar sobre el botón “Mostrar fichero XML”.

   Ver como referencia el siguiente enlace:  
   http://www.returngis.net/2011/01/leer-archivos-xml-con-jquery/

4º) Crea una página que utilizando el método $.post pase uno o dos parámetros a un fichero  
php y nos devuelva un resultado.

MATERIALES  
      Editor de textos sin formato(Notepad++,Gedit…  
      Navegador de Internet(Explorer,Firefox…)  
      La librería jQuery accesible para ejecutar los scripts.  
      La librería jQuery Ui para trabajar con Widgets

BIBLIOGRAFIA Y OTROS RECURSOS  
    El manual “Introducción a Ajax” de la página www.librosweb.es  
    El manual de jQuery de desarrolloweb y otros recursos de Internet.  
    “Mantenimiento de portales en Internet” de Xavier Munté y Jordi Sabaté de la editorial  
     InforBooks.  
    “Diseño de páginas Web” de J.Mariano González Romano y J.Manuel Cordero Valle.  
    “Superutilidades para JavaScript” de Jeff Frentzen y Henry Sobotka.

CRITERIOS DE EVALUACIÓN  
La práctica se evaluará como: “satisfactoria” o ”no satisfactoria”.

FORMATO DE ENTREGA  
En formato electrónico en fichero comprimido, con el nombre del alumno, según el ejemplo:

                 Apellido1_nombre_bloq3prac2.zip

                                                                                 Página 5 de 5
