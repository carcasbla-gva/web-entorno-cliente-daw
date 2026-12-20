---
title: "Tablas HTML en DOM"
topic: 2
type: "theory"
description: "Transcripción de Tablas HTML en DOM; cotejo visual pendiente."
summary:
  - "Presenta las propiedades y métodos DOM para consultar, insertar y eliminar filas y celdas de tablas HTML."
  - "Incluye ejemplos para recorrer tablas y leer o modificar sus contenidos."
order: 7
sources:
  - "JavaScript/Teoria/Tablas HTML en DOM.pdf"
source: "JavaScript/Teoria/Tablas HTML en DOM.pdf"
sourcePages: 4
extractedPages: 4
conversionStatus: "text-extracted-review-required"
---

# Tablas HTML en DOM

> Fuente: `JavaScript/Teoria/Tablas HTML en DOM.pdf` · 4 páginas; 4 con texto extraíble. Transcripción automática pendiente de cotejo visual.

> Página 1 · Tablas HTML en DOM.pdf

Tablas HTML en DOM  
Las tablas son elementos muy comunes en las páginas HTML, por lo que DOM proporciona  
métodos específicos para trabajar con ellas. Si se utilizan los métodos tradicionales, crear una tabla  
es una tarea tediosa, por la gran cantidad de nodos de tipo elemento y de tipo texto que se deben  
crear.  
Afortunadamente, la versión de DOM para HTML incluye varias propiedades y métodos para crear  
tablas, filas y columnas de forma sencilla.  
Propiedades y métodos de &lt;table>:  
    Propiedad/Método                                     Descripción  
rows                      Devuelve un array con las filas de la tabla  
tBodies                   Devuelve un array con todos los &lt;tbody> de la tabla  
insertRow(posicion Inserta una nueva fila en la posición indicada dentro del array de filas  
)                         de la tabla  
deleteRow(posicion  
)                         Elimina la fila de la posición indicada  
Propiedades y métodos de &lt;tbody>:  
   Propiedad/Método                                      Descripción  
rows                      Devuelve un array con las filas del &lt;tbody> seleccionado  
insertRow(posicion Inserta una nueva fila en la posición indicada dentro del array de filas  
)                         del &lt;tbody>  
deleteRow(posicion  
)                         Elimina la fila de la posición indicada  
Propiedades y métodos de &lt;tr>:  
   Propiedad/Método                              Descripción  
cells               Devuelve un array con las columnas de la fila seleccionada  
insertCell(posicio Inserta una nueva columna en la posición indicada dentro del array de  
n)                  columnas de la fila  
deleteCell(posicio  
n)                  Elimina la columna de la posición indicada

Si se considera la siguiente tabla XHTML:  
&lt;table summary="Descripción de la tabla y su contenido">  
&lt;caption>Título de la tabla&lt;/caption>  
&lt;thead>  
  &lt;tr>  
    &lt;th scope="col">&lt;/th>  
    &lt;th scope="col">Cabecera columna 1&lt;/th>  
    &lt;th scope="col">Cabecera columna 2&lt;/th>  
  &lt;/tr>  
&lt;/thead>

&lt;tfoot>  
  &lt;tr>  
    &lt;th scope="col">&lt;/th>  
    &lt;th scope="col">Cabecera columna 1&lt;/th>  
    &lt;th scope="col">Cabecera columna 2&lt;/th>  
  &lt;/tr>  
&lt;/tfoot>

> Página 2 · Tablas HTML en DOM.pdf

&lt;tbody>  
  &lt;tr>  
    &lt;th scope="row">Cabecera fila 1&lt;/th>  
    &lt;td>Celda 1 - 1&lt;/td>  
    &lt;td>Celda 1 - 2&lt;/td>  
  &lt;/tr>  
  &lt;tr>  
    &lt;th scope="row">Cabecera fila 2&lt;/th>  
    &lt;td>Celda 2 - 1&lt;/td>  
    &lt;td>Celda 2 - 2&lt;/td>  
  &lt;/tr>  
&lt;/tbody>

&lt;/table>

A continuación se muestran algunos ejemplos de manipulación de tablas XHTML mediante las  
propiedades y funciones específicas de DOM.  
Obtener el número total de filas de la tabla:  
var tabla = document.getElementById('miTabla');  
var numFilas = tabla.rows.length;

Obtener el número total de cuerpos de la tabla (secciones &lt;tbody>):  
var tabla = document.getElementById('miTabla');  
var numCuerpos = tabla.tBodies.length;

Obtener el número de filas del primer cuerpo (sección &lt;tbody>) de la tabla:  
var tabla = document.getElementById('miTabla');  
var numFilasCuerpo = tabla.tBodies[0].rows.length;

Borrar la primera fila de la tabla y la primera fila del cuerpo (sección &lt;tbody>):  
var tabla = document.getElementById('miTabla');  
tabla.deleteRow(0);  
tabla.tBodies[0].deleteRow(0);

Borrar la primera columna de la primera fila del cuerpo (sección &lt;tbody>):  
var tabla = document.getElementById('miTabla');  
tabla.tBodies[0].rows[0].deleteCell(0);

Obtener el número de columnas de la primera parte del cuerpo (sección &lt;tbody>):  
var tabla = document.getElementById('miTabla');  
var numColumnas = tabla.rows[0].cells.length;

Obtener el texto de la primera columna de la primera fila del cuerpo (sección &lt;tbody>):  
var tabla = document.getElementById('miTabla');  
var texto = tabla.tBodies[0].rows[0].cells[0].innerHTML;

Recorrer todas las filas y todas las columnas de la tabla:  
var tabla = document.getElementById('miTabla');  
var filas = tabla.rows;  
for(var i=0; i&lt;filas.length; i++) {  
  var fila = filas[i];  
  var columnas = fila.cells;  
  for(var j=0; j&lt;columnas.length; j++) {

> Página 3 · Tablas HTML en DOM.pdf

var columna = columnas[j];  
        // ...  
    }  
}

Insertar una tercera fila al cuerpo (sección &lt;tbody>) de la tabla:  
var tabla = document.getElementById('miTabla');

// Insertar la tercera fila  
tabla.tBodies[0].insertRow(2);

// Crear la columna de tipo &lt;th> que hace de cabecera de fila  
var cabecera = document.createElement("th");  
cabecera.setAttribute('scope', 'row');  
cabecera.innerHTML = 'Cabecera fila 3'  
tabla.tBodies[0].rows[2].appendChild(cabecera);

// Crear las dos columnas de datos y añadirlas a la nueva fila  
tabla.tBodies[0].rows[2].insertCell(1);  
tabla.tBodies[0].rows[2].cells[1].innerHTML = 'Celda 3 - 1';  
tabla.tBodies[0].rows[2].insertCell(2);  
tabla.tBodies[0].rows[2].cells[2].innerHTML = 'Celda 3 - 2';

Por último, se muestra de forma resumida el código JavaScript necesario para crear la tabla  
XHTML del ejemplo anterior:  
// Crear &lt;table> y sus dos atributos  
var tabla = document.createElement('table');  
tabla.setAttribute('id', 'otraTabla');  
tabla.setAttribute('summary', 'Descripción de la tabla y su contenido');

// Crear &lt;caption> y añadirlo a la &lt;table>  
var caption = document.createElement('caption');  
var titulo = document.createTextNode('Título de la tabla');  
caption.appendChild(titulo);  
tabla.appendChild(caption);

// Crear sección &lt;thead>  
var thead = document.createElement('thead');  
tabla.appendChild(thead);

// Añadir una fila a la sección &lt;thead>  
thead.insertRow(0);

// Añadir las tres columnas de la fila de &lt;thead>  
var cabecera = document.createElement('th');  
cabecera.innerHTML = '';  
thead.rows[0].appendChild(cabecera);

cabecera = document.createElement('th');  
cabecera.setAttribute('scope', 'col');  
cabecera.innerHTML = 'Cabecera columna 1';  
tabla.rows[0].appendChild(cabecera);

cabecera = document.createElement('th');  
cabecera.setAttribute('scope', 'col');  
cabecera.innerHTML = 'Cabecera columna 2';  
tabla.rows[0].appendChild(cabecera);

// La sección &lt;tfoot> se crearía de forma similar a &lt;thead>

> Página 4 · Tablas HTML en DOM.pdf

// Crear sección &lt;tbody>  
var tbody = document.createElement('tbody');  
tabla.appendChild(tbody);

// Añadir una fila a la sección &lt;tbody>  
tbody.insertRow(0);

cabecera = document.createElement("th");  
cabecera.setAttribute('scope', 'row');  
cabecera.innerHTML = 'Cabecera fila 1'  
tabla.tBodies[0].rows[0].appendChild(cabecera);

tbody.rows[0].insertCell(1);  
tbody.rows[0].cells[1].innerHTML = 'Celda 1 - 1';  
// También se podría hacer:  
// tbody.rows[0].cells[0].appendChild(document.createTextNode('Celda 1 - 1'));

tbody.rows[0].insertCell(2);  
tbody.rows[0].cells[2].innerHTML = 'Celda 1 - 2';

// El resto de filas del &lt;tbody> se crearía de la misma forma

// Añadir la tabla creada al final de la página  
document.body.appendChild(tabla);

* Extraido de la página de librosweb.es
