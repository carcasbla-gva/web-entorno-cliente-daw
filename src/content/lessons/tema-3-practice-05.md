---
title: "PRACTICA3 JQUERY DIURNO(JQUERY EFECTOS)"
topic: 3
type: "practice"
description: "Transcripción de PRACTICA3 JQUERY DIURNO(JQUERY EFECTOS); cotejo visual pendiente."
order: 5
sources:
  - "JQuery/Practicas/PRACTICA3-JQUERY-DIURNO(JQUERY-EFECTOS).pdf"
source: "JQuery/Practicas/PRACTICA3-JQUERY-DIURNO(JQUERY-EFECTOS).pdf"
sourcePages: 5
extractedPages: 5
conversionStatus: "text-extracted-review-required"
---

# PRACTICA3 JQUERY DIURNO(JQUERY EFECTOS)

> Fuente: `JQuery/Practicas/PRACTICA3-JQUERY-DIURNO(JQUERY-EFECTOS).pdf` · 5 páginas; 5 con texto extraíble. Transcripción automática pendiente de cotejo visual.

> Página 1 · PRACTICA3-JQUERY-DIURNO(JQUERY-EFECTOS).pdf

DESARROLLO WEB EN  
 ENTORNO CLIENTE

     BLOQUE 3  
    PRACTICA 3

 JQUERY EFECTOS

                    Página 1 de 5

> Página 2 · PRACTICA3-JQUERY-DIURNO(JQUERY-EFECTOS).pdf

INTRODUCCIÓN  
Ya os habréis dado cuenta que uno de los atractivos más importantes de jQuery son los  
efectos que podéis asignar a los elementos de la página. Vimos eventos básicos como hide,  
slow, fadeOut y fadeIn ,aunque los vamos a repasar, también vamos a ver métodos de  
animación nuevos como el animate y algunos efectos de deslizamiento.

PRACTICA 1- EFECTOS EN JQUERY  
animate  
Uno de los efectos más interesantes que podemos utilizar es el método animate a partir de la  
modificación de propiedades CSS. Para invocarlo tenemos que indicar una serie de  
parámetros, aunque sólo el primero es obligatorio:

.animate( Propiedades, [ Duración], [ Función de animación ], [ Callback ] )

Vemos un ejemplo:

$(document).ready(function() {  
    $("#boton1").click(function() {  
        $("#elemento1").animate({  
           height: "20px",  
           width: "10px",  
        }, 1000);  
        $("#elemento2").animate({  
           height: "50px",  
           width: "400px"  
        }, 1000);  
    });  
});

Algunos enlaces interesantes:

http://www.desarrolloweb.com/articulos/animate-jquery-animacion.html

http://www.owurl7.com.ar/jquery-aparecer-y-deslizar-un-div/

http://christian.sietemedia.com.mx/animate/animate.html

                                                                                 Página 2 de 5

> Página 3 · PRACTICA3-JQUERY-DIURNO(JQUERY-EFECTOS).pdf

Efectos de fundido  
Son efectos interesantes para provocar efecto de fundido (desvanecer y aparecer un  
contenido) en jQuery. Serian los métodos : fadeOut(), fadeIn(), fadeTo().

Ejemplo:

&lt;script type="text/javascript">  
$(document).ready(function(){  
  $(document).ready(function () {  
    $('#contenedor').fadeIn(1200);  
  });  
});  
&lt;/script>

http://www.desarrolloweb.com/articulos/fading-jquery.html

http://www.lewebmonster.com/metodos-para-realizar-animaciones-estandar-con-la-libreria-  
jquery-parte-2/

Efectos de deslizamiento  
Estos efectos se utilizan para deslizar hacia abajo (slideDown) o hacia arriba (slideUp) el  
contenido indicado.

Ejemplo:

$("button").click(function(){  
$("p").slideDown();  
});

Enlace:  
http://api.jquery.com/category/effects/sliding/

Cola de efectos  
Cada vez que invocamos un efecto en jQuery este se va introduciendo en una cola de efectos  
para ejecutarse automáticamente. Si llamamos al método queue() podemos trabajar con los  
método que se encuentren en la cola en esos momentos. A veces hay que trabajar con  
métodos de esta cola de efectos para que se gestione correctamente como son stop(), delay(),  
etc.  
Nota: Los temas 44-49 del manual de desarrolloweb hablan sobre este tema.

Un artículo referente a esto:

http://fernetjs.com/2011/11/jquery-animate-y-stop/

                                                                               Página 3 de 5

> Página 4 · PRACTICA3-JQUERY-DIURNO(JQUERY-EFECTOS).pdf

Los ejercicios que debéis entregarme son los siguientes:

1º) Mediante botones haz que se puedan aplicar todos los efectos (básicos, fundido,  
deslizamiento, animate ) sobre una imagen. Ejemplo: botón hide ( al pinchar sobre él se  
ocultará la imagen, así con el resto de efectos).

2º) Sobre un fondo de color azul muestra en el centro de la pantalla un mensaje con el texto  
“Bienvenidos a esta aplicación” que cambie de transparente a opaco al pinchar sobre el botón  
“Saludo” y a la inversa, de opaco a transparente al pinchar sobre el botón “Despedida”.

3º) En la pantalla debe aparecer un cubo que se mueva haciendo la trayectoria de un  
cuadrado. En la página habrán dos botones uno será “Parar Efecto” que parará todos los  
efectos que tenga asignado el cubo y el otro será “Iniciar Efecto” que hará que se reanude su  
movimiento.

4º) Utilizando animate cambia el color inicial(al hacer click sobre estas) de todas las etiquetas  
h1 de un documento.

5º) Utilizando el método queue para acceder a la cola de efectos, encola los siguientes efectos  
(por este orden) sobre una capa(puede ser el cubo creado en el ejercicio 3).

-animate  
-css  
-animate

Entre cada efecto utilizar un delay para que se pueda ver mejor cada efecto.

MATERIALES  
    •   Editor de textos sin formato(Notepad++,Gedit…  
    •   Navegador de Internet(Explorer,Firefox…)  
    •   La librería jQuery accesible para ejecutar los scripts.  
    •   La librería jQuery Ui para trabajar con Widgets  
.

BIBLIOGRAFIA Y OTROS RECURSOS  
    • El manual “Introducción a Ajax” de la página www.librosweb.es  
    • El manual de jQuery de desarrolloweb y otros recursos de Internet.  
    • “Mantenimiento de portales en Internet” de Xavier Munté y Jordi Sabaté de la editorial  
      InforBooks.  
    • “Diseño de páginas Web” de J.Mariano González Romano y J.Manuel Cordero Valle.  
    • “Superutilidades para JavaScript” de Jeff Frentzen y Henry Sobotka.  
                                                                                    Página 4 de 5

> Página 5 · PRACTICA3-JQUERY-DIURNO(JQUERY-EFECTOS).pdf

CRITERIOS DE EVALUACIÓN  
La práctica se evaluará como: “satisfactoria” o ”no satisfactoria”.

FORMATO DE ENTREGA  
En formato electrónico en fichero comprimido, con el nombre del alumno, según el ejemplo:

                 Apellido1_nombre_bloq3prac3.zip

FECHA DE ENTREGA  
La fecha límite de entrega es el 24/02/2014.

                                                                                Página 5 de 5
