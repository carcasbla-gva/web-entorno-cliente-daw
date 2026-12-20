---
title: "AMPLIACIÓN EVENTOS"
topic: 2
type: "theory"
description: "Transcripción de AMPLIACIÓN EVENTOS; cotejo visual pendiente."
summary:
  - "Explica cómo se propagan los eventos por el DOM mediante burbujeo, captura y el flujo definido por DOM."
  - "Compara manejadores de eventos y listeners, incluidos los métodos para asociarlos y quitarlos."
  - "Incluye ejemplos de propiedades del evento y diferencias históricas entre navegadores; contrastá las APIs con documentación actual."
order: 1
sources:
  - "JavaScript/Teoria/AMPLIACIÓN EVENTOS.pdf"
source: "JavaScript/Teoria/AMPLIACIÓN EVENTOS.pdf"
sourcePages: 13
extractedPages: 13
conversionStatus: "text-extracted-review-required"
---

# AMPLIACIÓN EVENTOS

> Fuente: `JavaScript/Teoria/AMPLIACIÓN EVENTOS.pdf` · 13 páginas; 13 con texto extraíble. Transcripción automática pendiente de cotejo visual.

> Página 1 · AMPLIACIÓN EVENTOS.pdf

6.2.    El flujo de eventos

Además de los eventos básicos que se han visto, los navegadores incluyen  
un mecanismo relacionado llamado flujo de eventos o "event flow". El flujo  
de eventos permite que varios elementos diferentes puedan responder a un  
mismo evento.  
Si en una página HTML se define un elemento &lt;div> con un botón en su  
interior, cuando el usuario pulsa sobre el botón, el navegador permite  
asignar una función de respuesta al botón, otra función de respuesta al  
&lt;div> que lo contiene y otra función de respuesta a la página completa. De  
esta forma, un solo evento (la pulsación de un botón) provoca la respuesta  
de tres elementos de la página (incluyendo la propia página).  
El orden en el que se ejecutan los eventos asignados a cada elemento de la  
página es lo que constituye el flujo de eventos. Además, existen muchas  
diferencias en el flujo de eventos de cada navegador.

6.2.1. Event bubbling  
En este modelo de flujo de eventos, el orden que se sigue es desde el  
elemento más específico hasta el elemento menos específico.

En los próximos ejemplos se emplea la siguiente página HTML:

&lt;html onclick="procesaEvento()">  
&lt;head>&lt;title>Ejemplo de flujo de eventos&lt;/title>&lt;/head>  
&lt;body onclick="procesaEvento()">  
&lt;div onclick="procesaEvento()">Pincha aqui&lt;/div>  
&lt;/body>  
&lt;/html>

Cuando se pulsa sobre el texto "Pincha aquí" que se encuentra dentro del  
&lt;div>, se ejecutan los siguientes eventos en el orden que muestra el  
siguiente esquema:

> Página 2 · AMPLIACIÓN EVENTOS.pdf

Figura 6.4. Esquema del funcionamiento del "event bubbling"  
El primer evento que se tiene en cuenta es el generado por el &lt;div> que  
contiene el mensaje. A continuación el navegador recorre los ascendentes  
del elemento hasta que alcanza el nivelsuperior, que es el elemento  
document.  
Este modelo de flujo de eventos es el que incluye el navegador Internet  
Explorer. Los navegadores de la familia Mozilla (por ejemplo  
Firefox)también soportan este modelo, pero ligeramente modificado. El  
anterior ejemplo en un navegador de la familia Mozilla presenta el  
siguiente flujo de eventos:

Figura 6.5. Esquema del funcionamiento del "event bubbling" en los  
navegadores de Mozilla (por ejemplo, Firefox)

> Página 3 · AMPLIACIÓN EVENTOS.pdf

Aunque el objeto window no es parte del DOM, el flujo de eventos  
implementado por Mozilla recorre los ascendentes del elemento hasta el  
mismo objeto window, añadiendo por tanto un evento más al modelo de  
Internet Explorer.

6.2.2Event capturing

En ese otro modelo, el flujo de eventos se define desde el elemento menos  
específico hasta el elemento más específico. En otras palabras, el  
mecanismo definido es justamente el contrario al"event bubbling". Este  
modelo lo utilizaba el desaparecido navegador Netscape Navigator 4.0.

6.2.3. Eventos DOM

El flujo de eventos definido en la especificación DOM soporta tanto el  
bubbling como el capturing, pero el "event capturing" se ejecuta en primer  
lugar. Los dos flujos de eventos recorren todos los objetos DOM desde el  
objeto document hasta el elemento más específico y viceversa. Además, la  
mayoría de navegadores que implementan los estándares, continúan el  
flujo hasta el objeto window.  
El flujo de eventos DOM del ejemplo anterior se muestra a continuación:

Figura 6.6. Esquema del flujo de eventos del modelo DOM

> Página 4 · AMPLIACIÓN EVENTOS.pdf

El elemento más específico del flujo de eventos no es el &lt;div> que  
desencadena la ejecución de los eventos, sino el nodo de tipo TextNode  
que contiene el &lt;div>. El hecho de combinar los dos flujos de eventos,  
provoca que el nodo más específico pueda ejecutar dos eventos de forma  
consecutiva.

6.3. Handlers y listeners  
En las secciones anteriores se introdujo el concepto de "event handler" o  
manejador de eventos,que son las funciones que responden a los eventos  
que se producen. Además, se vieron tres formas de definir los manejadores  
de eventos para el modelo básico de eventos:

1. Código JavaScript dentro de un atributo del propio elemento HTML.  
2. Definición del evento en el propio elemento HTML pero el manejador es  
una función externa.  
3. Manejadores semánticos asignados mediante DOM sin necesidad de  
modificar el códigoHTML de la página.

Cualquiera de estos tres modelos funciona correctamente en todos los  
navegadores disponibles en la actualidad. Las diferencias entre  
navegadores surgen cuando se define más de un manejador de eventos  
para un mismo evento de un elemento. La forma de asignar y "desasignar"  
manejadores múltiples depende completamente del navegador utilizado.

6.3.1. Manejadores de eventos de Internet Explorer

La familia de navegadores de Internet Explorer emplean los métodos  
attachEvent() y detachEvent() para asociar y desasociar  
manejadores de eventos. Todos los elementos y el objeto window disponen  
de estos métodos.

Los métodos requieren dos parámetros: el nombre del evento que se quiere  
manejar y una referencia a la función encargada de procesar el evento. El  
nombre del evento se debe indicar con el prefijo on incluido, como  
muestra el siguiente ejemplo:

> Página 5 · AMPLIACIÓN EVENTOS.pdf

function muestraMensaje() {  
alert("Has pulsado el ratón");  
}  
var elDiv = document.getElementById("div_principal");  
elDiv.attachEvent("onclick", muestraMensaje);

// Más adelante se decide desasociar la función del evento  
elDiv.detachEvent("onclick", muestraMensaje);

Asociar más de una función al mismo evento es igual de sencillo:

function muestraMensaje() {  
alert("Has pulsado el ratón");  
}  
function muestraOtroMensaje() {  
alert("Has pulsado el ratón y por eso se muestran estos  
mensajes");  
}  
var elDiv = document.getElementById("div_principal");  
elDiv.attachEvent("onclick", muestraMensaje);  
elDiv.attachEvent("onclick", muestraOtroMensaje);

Si el usuario pincha sobre el &lt;div>, se muestran los dos mensajes de aviso  
que se han asignado al evento.

Se pueden mezclar incluso diferentes técnicas para asociar múltiples  
manejadores de eventos a un mismo evento de un elemento. El siguiente  
ejemplo utiliza la asignación semántica de manejadores para asignar el  
primer manejador y la función attachEvent() para asignar                el  
segundo manejador. El resultado final es igual al del ejemplo anterior:

var elDiv = document.getElementById("div_principal");  
elDiv.onclick = muestraMensaje;  
elDiv.attachEvent("onclick", muestraOtroMensaje);

Sin embargo, no es posible asignar múltiples eventos mediante las  
propiedades de DOM:

var elDiv = document.getElementById("div_principal");  
elDiv.onclick = muestraMensaje;

> Página 6 · AMPLIACIÓN EVENTOS.pdf

elDiv.onclick = muestraOtroMensaje;

6.3.2. Manejadores de eventos de DOM

La especificación DOM define otros dos métodos similares a los disponibles  
para InternetExplorer y denominados addEventListener()                   y  
removeEventListener() para asociar y desasociar manejadores de  
eventos.

La principal diferencia entre estos métodos y los anteriores es que en este  
caso se requieren tres parámetros: el nombre del "event listener", una  
referencia a la función encargada de procesar el evento y el tipo de flujo de  
eventos al que se aplica.

El primer argumento no es el nombre completo del evento como sucede en  
el modelo de Internet Explorer, sino que se debe eliminar el prefijo on. En  
otras palabras, si en Internet Explorer se utilizaba el nombre onclick,  
ahora se debe utilizar click.

Si el tercer parámetro es true, el manejador se emplea en la fase de  
capture. Si el tercer parámetro es false, el manejador se asocia a la fase de  
bubbling.

A continuación, se muestran los ejemplos anteriores empleando los  
métodos definidos por DOM:

function muestraMensaje() {  
alert("Has pulsado el ratón");  
}  
var elDiv = document.getElementById("div_principal");  
elDiv.addEventListener("click", muestraMensaje, false);

// Más adelante se decide desasociar la función al evento  
elDiv.removeEventListener("click", muestraMensaje, false);

Asociando múltiples funciones a un único evento:  
function muestraMensaje() {  
alert("Has pulsado el ratón");  
}

> Página 7 · AMPLIACIÓN EVENTOS.pdf

function muestraOtroMensaje() {  
alert("Has pulsado el ratón y por eso se muestran estos  
mensajes");  
}  
var elDiv = document.getElementById("div_principal");  
elDiv.addEventListener("click", muestraMensaje, true);  
elDiv.addEventListener("click", muestraOtroMensaje, true);

Si se asocia una función a un flujo de eventos determinado, esa función sólo  
se puede desasociar en el mismo tipo de flujo de eventos. Si se considera el  
siguiente ejemplo:

function muestraMensaje() {  
alert("Has pulsado el ratón");  
}  
var elDiv = document.getElementById("div_principal");  
elDiv.addEventListener("click", muestraMensaje, false);

// Más adelante se decide desasociar la función al evento  
elDiv.removeEventListener("click", muestraMensaje, true);

La última instrucción intenta desasociar la función muestraMensaje en el  
flujo de eventos de capture, mientras que al asociarla, se indicó el flujo de  
eventos de bubbling. Aunque la ejecución de la aplicación no se detiene y  
no se produce ningún error, la última instrucción no tiene ningún efecto.

6.4.2. Similitudes y diferencias entre navegadores

6.4.2.1. Similitudes

En ambos casos se utiliza la propiedad type para obtener el tipo de evento  
que se trata:

function procesaEvento(elEvento) {  
if(elEvento.type == "click") {  
alert("Has pulsado el raton");  
}

> Página 8 · AMPLIACIÓN EVENTOS.pdf

else if(elEvento.type == "mouseover") {  
alert("Has movido el raton");  
}  
}  
elDiv.onclick = procesaEvento;  
elDiv.onmouseover = procesaEvento;

Mientras que el manejador del evento incluye el prefijo on en su nombre,  
el tipo de evento devuelto por la propiedad type prescinde de ese prefijo.  
Por eso en el ejemplo anterior se compara su valor con click y  
mouseover y no con onclick y onmouseover.

Otra similitud es el uso de la propiedad keyCode para obtener el código  
correspondiente al carácter de la tecla que se ha pulsado. La tecla pulsada  
no siempre representa un carácter alfanumérico. Cuando se pulsa la tecla  
ENTER por ejemplo, se obtiene el código 13. La barra espaciadora se  
corresponde con el código 32 y la tecla de borrado tiene un código igual a  
8.

Una forma más inmediata de comprobar si se han pulsado algunas teclas  
especiales, es utilizar las propiedades shiftKey, altKey y ctrlKey.

Para obtener la posición del ratón respecto de la parte visible de la ventana,  
se emplean las propiedades clientX y clientY. De la misma forma, para  
obtener la posición del puntero del ratón respecto de la pantalla completa,  
se emplean las propiedades screenX y screenY.

6.4.2.2. Diferencias

Una de las principales diferencias es la forma en la que se obtiene el  
elemento que origina el evento. Si un elemento &lt;div> tiene asignado un  
evento onclick, al pulsar con el ratón el interior del &lt;div> se origina un  
evento cuyo objetivo es el elemento &lt;div>.

// Internet Explorer  
var objetivo = elEvento.srcElement;

// Navegadores que siguen los estandares  
var objetivo = elEvento.target;

> Página 9 · AMPLIACIÓN EVENTOS.pdf

Otra diferencia importante es la relativa a la obtención del carácter códigos  
diferentes: el primero es el código de latecla que ha sido presionada y el  
otro código es el que se refiere al carácter pulsado.

El primer código es un código de tecla interno para JavaScript. El segundo  
código coincide con el código ASCII del carácter. De esta forma, la letra a  
tiene un código interno igual a 65 y un código ASCII de 97. Por otro lado, la  
letra A tiene un código interno también de 65 y un código ASCII de 95.

En Internet Explorer, el contenido de la propiedad keyCode depende de  
cada evento. En los eventos de "pulsación de teclas" (onkeyup y  
onkeydown) su valor es igual al código interno. En los eventos de "escribir  
con teclas" (onkeypress) su valor es igual al código ASCII del carácter  
pulsado.

Por el contrario, en los navegadores que siguen los estándares la propiedad  
keyCode es igual al código interno en los eventos de "pulsación de teclas"  
(onkeyup y onkeydown) y es igual a 0 en los eventos de "escribir con  
teclas" (onkeypress).

En la práctica, esto supone que en los eventos onkeyup y onkeydown se  
puede utilizar la misma propiedad en todos los navegadores:

function manejador(elEvento) {  
var evento = elEvento || window.event;  
alert("["+evento.type+"] El código de la tecla pulsada es  
" + evento.keyCode);  
}  
document.onkeyup = manejador;  
document.onkeydown = manejador;

En este caso, si se carga la página en cualquier navegador y se pulsa por  
ejemplo la tecla a, se muestra el siguiente mensaje:

> Página 10 · AMPLIACIÓN EVENTOS.pdf

Figura 6.7. Mensaje mostrado en el navegador Firefox

Figura 6.8. Mensaje mostrado en el navegador Internet Explorer

La gran diferencia se produce al intentar obtener el carácter que se ha  
pulsado, en este caso la letra a. Para obtener la letra, en primer lugar se  
debe obtener su código ASCII. Como se ha comentado, en Internet Explorer  
el valor de la propiedad keyCode en el evento onkeypress es igual al  
carácter ASCII:

function manejador() {  
var evento = window.event;

// Internet Explorer  
var codigo = evento.keyCode;  
}  
document.onkeypress = manejador;

Sin embargo, en los navegadores que no son Internet Explorer, el código  
anterior es igual a 0para cualquier tecla pulsada. En estos navegadores que  
siguen los estándares, se debe utilizar lapropiedad charCode, que devuelve  
el código de la tecla pulsada, pero solo para el evento onkeypress:

> Página 11 · AMPLIACIÓN EVENTOS.pdf

function manejador(elEvento) {  
var evento = elEvento;

// Navegadores que siguen los estándares  
var codigo = evento.charCode;  
}  
document.onkeypress = manejador;

Una vez obtenido el código en cada navegador, se debe utilizar la función  
String.fromCharCode() para obtener el carácter cuyo código ASCII se  
pasa como parámetro. Por tanto, la solución completa para obtener la tecla  
pulsada en cualquier navegador es la siguiente:

function manejador(elEvento) {  
var evento = elEvento || window.event;  
var codigo = evento.charCode || evento.keyCode;  
var caracter = String.fromCharCode(codigo);  
}  
document.onkeypress = manejador;

Una de las propiedades más interesantes es la posibilidad de impedir que  
se complete el comportamiento normal de un evento. En otras palabras,  
con JavaScript es posible no mostrar ningún carácter cuando se pulsa una  
tecla, no enviar un formulario después de pulsar el botón de envío, no  
cargar ninguna página al pulsar un enlace, etc. El método avanzado de  
impedir que un evento ejecute su acción asociada depende de cada  
navegador:

// Internet Explorer  
elEvento.returnValue = false;

// Navegadores que siguen los estandares  
elEvento.preventDefault();

En el modelo básico de eventos también es posible impedir el  
comportamiento por defecto de algunos eventos. Si por ejemplo en un  
elemento &lt;textarea> se indica el siguiente manejador de eventos:

> Página 12 · AMPLIACIÓN EVENTOS.pdf

&lt;textarea onkeypress="return false;">&lt;/textarea>

En el &lt;textarea> anterior no será posible escribir ningún carácter, ya que  
el manejador de eventos devuelve false y ese es el valor necesario para  
impedir que se termine de ejecutar el evento y por tanto para evitar que la  
letra se escriba.

Así, es posible definir manejadores de eventos que devuelvan true o  
false en función de algunos parámetros. Por ejemplo se puede diseñar un  
limitador del número de caracteres que se pueden escribir en un  
&lt;textarea>:

function limita(maximoCaracteres) {  
var elemento = document.getElementById("texto");  
if(elemento.value.length >= maximoCaracteres ) {  
return false;  
}  
else {  
return true;  
}  
}  
&lt;textarea id="texto" onkeypress="return  
limita(100);">&lt;/textarea>

El funcionamiento del ejemplo anterior se detalla a continuación:

1. Se utiliza el evento onkeypress para controlar si la tecla se escribe o  
no.  
2. En el manejador del evento se devuelve el valor devuelto por la función  
externa limita() a la que se pasa como parámetro el valor 100.  
3. Si el valor devuelto por limita() es true, el evento se produce de  
forma normal y el carácter se escribe en el &lt;textarea>. Si el valor  
devuelto por limita() es false, el evento no se produce y por tanto el  
carácter no se escribe en el &lt;textarea>.  
4. La función limita() devuelve true o false después de comprobar si  
el número de caracteres del &lt;textarea> es superior o inferior al máximo  
número de caracteres que se le ha pasado como parámetro.

> Página 13 · AMPLIACIÓN EVENTOS.pdf

El objeto event también permite detener completamente la ejecución del  
flujo normal deeventos:

 // Internet Explorer  
elEvento.cancelBubble = true;

// Navegadores que siguen los estandares  
elEvento.stopPropagation();

Al detener el flujo de eventos pendientes, se invalidan y no se ejecutan los  
eventos que restan desde ese momento hasta que se recorren todos los  
elementos pendientes hasta el elemento window.  
.

Nota: Extraido de la página wwww.librosweb.es
