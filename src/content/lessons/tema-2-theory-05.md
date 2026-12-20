---
title: "Expresiones regulares 1"
topic: 2
type: "theory"
description: "Transcripción de Expresiones regulares 1; cotejo visual pendiente."
summary:
  - "Introduce las expresiones regulares como patrones para buscar, validar y reemplazar texto."
  - "Repasa su creación, los metacaracteres y las opciones de búsqueda, junto con métodos de RegExp y String."
  - "Incluye ejemplos de validación; verificá la sintaxis con la documentación actual de JavaScript."
order: 5
sources:
  - "JavaScript/Teoria/Expresiones regulares-1.pdf"
source: "JavaScript/Teoria/Expresiones regulares-1.pdf"
sourcePages: 8
extractedPages: 8
conversionStatus: "text-extracted-review-required"
---

# Expresiones regulares 1

> Fuente: `JavaScript/Teoria/Expresiones regulares-1.pdf` · 8 páginas; 8 con texto extraíble. Transcripción automática pendiente de cotejo visual.

> Página 1 · Expresiones regulares-1.pdf

Expresiones regulares en Javascript

1. Introducción.

    Una Expresión Regular es un conjunto de caracteres que definen un patrón para operaciones de  
    validación de un contenido, búsqueda o sustitución de un conjunto de caracteres dentro de cadenas de  
    texto.

         Expresión regular: /abd/i

                               (la i es un parámetro opcional que indica que no distinga entre mayúsculas y minúsculas)

                               • "La asignatura de ABD"  
                               • "Abdominales"  
                               • "Scully, esto es un caso claro de abducción"

               El patrón a buscar aquí es el conjunto de caracteres “abd”, que va encerrado entre las  
         barras “/”, con independencia de si las letras están en mayúsculas o en minúsculas (parámetro  
         opcional i).

     Las expresiones regulares las podemos encontrar en múltiples lenguajes de programación y también en  
    los comandos de ciertos sistemas operativos. En Javascript por ejemplo, nos va a ser especialmente útil  
    en la validación de formularios, y las utilizaremos, como más tarde veremos, con los métodos exec y test  
    del objeto RegExp, y con los métodos match, replace, search y split del objeto String.

2. Creación de una expresión regular.  
    Si nos fijamos en el ejemplo anterior, vemos que para describir un patrón utilizaremos caracteres (en el  
    ejemplo ”abd”) y metacaracteres (en el ejemplo “/”). Los primeros se utilizan para definir el conjunto de  
    caracteres a buscar o sustituir, mientras que los metacaracteres van a tener distintas funcionalidades  
    específicas:  
            • Delimitar la expresión regular.  
            • Indicar si el patrón debe buscarse al principio o al final de una cadena.  
            • Cuántas repeticiones debe permitir.  
            • …

     Además, toda expresión regular puede incorporar al final dos parámetros opcionales:  
          • i: establece la no distinción entre mayúsculas y minúsculas.  
          • g: establece una búsqueda global en toda la cadena de modo que no se detendrá en la primera  
              coincidencia y seguirá buscando todas las coincidencias hasta el final de la cadena. Es una  
              opción muy útil para reemplazar texto.

    Disponemos de dos métodos para crea una expresión regular:

    1) El primer método consiste en delimitar el patrón mediante barras “/” . Se compila la expresión regular  
    cuando se evalúa el script, por lo que es apropiado cuando la expresión no va a variar a lo largo de la  
    ejecución del programa:

   Sintaxis:

               var er = /patrón/[opciones]

> Página 2 · Expresiones regulares-1.pdf

Ejemplo: el siguiente ejemplo define una expresión regular que establece un patrón de búsqueda “bio”.  
    Una vez definido, buscará dicho patrón en las cadenas a las que se aplique.

           var exp_reg1 = /bio/;

           if(exp_reg1.test(“Anfibio”)==false);

   La variable se convierte en una variable del tipo expresión regular, por tanto, puede usarse con ella el  
   método test() para validar la cadena. De forma que si se cumple el patrón, el método test() devuelve true y  
   en caso contrario false. En el ejemplo, encontrará el patrón al final de la cadena “Anfibio”, por lo que el  
   método test() devolverá true.

   2) El segundo método compila la expresión regular en tiempo de ejecución (guardada en una variable de  
   tipo cadena o en un campo de un formulario). Aquí los delimitadores son las comillas dobles, no las  
   barras:

                     var er = new RegExp("patrón", ["opciones"] )

   Ejemplos:

       exp_reg2 = new RegExp("^[0-9]+");

                // Ahora exp_reg2 es una variable que contiene una expresión regular.

       exp_reg3 = new RegExp(formu.campo1.value);

                // exp_reg3 tendrá como expresión regular el contenido del campo campo1 del formulario formu.

       exp_reg4 = new RegExp(cadena1);

                // exp_reg4 tendrá como expresión regular el contenido de la variable de cadena cadena1.

       cadena=”123”;

       if (cadena.match(exp_reg2)) …

       o también:

       if(exp_reg2.test(“123”)==false) …

                    // Ahora podrá usarse el método match o test en las variables.

3. Definición de patrones.

   Un patrón de expresión regular es una combinación de caracteres normales con caracteres especiales o  
   metacaracteres. Por ejemplo, la expresión regular /ejemplo/ encontrará la subcadena "ejemplo" dentro de  
   la cadena "Esto es un ejemplo".

   Aparte de buscar coincidencias con conjuntos de caracteres normales, con la utilización de caracteres  
   especiales se consigue encontrar coincidencias con los retornos de carro, los tabuladores, el inicio o el final  
   de las palabras, las repeticiones de caracteres, ...

> Página 3 · Expresiones regulares-1.pdf

La siguiente tabla muestra una lista de los caracteres especiales más importantes, así como su significado  
y un ejemplo de aplicación:

 Carácter             Texto buscado                                            Ejemplo

 ^           Principio de entrada o línea.        ^T encontrará "T" en "This good earth", pero no en "Uncle Tom's  
                                                  Cabin"

 $           Fin de entrada o línea.              h$ encontrará "h" en "teach", pero no en "teacher"

 *           El carácter anterior 0 o             um* debe de encontrar “u” y el carácter anterior a *,que es “m”, 0  
             más veces.                           o más veces:  
                                                  um* encontrará "um" en "rum", "umm" en "yummy" y "u" en "huge"

 +           El carácter anterior 1 o             um+ debe de encontrar “u” y el carácter anterior a +,que es “m”,  
             más veces.                           1 o más veces:

                                                  um+ encontrará "um" en "rum" y "umm" en "yummy", pero no en  
                                                  "huge"

 ?           El carácter anterior una vez como    st?on encontrará "son" en "Johnson" y "ston" en "Johnston",  
             máximo (es decir, indica que el      pero no en "Appleton" o "tension".  
             carácter anterior es opcional).

 .           Cualquier carácter individual,       .an encontrará "ran" y "can" en la frase "bran muffins can be  
             salvo el de salto de línea.          tasty"

 x|y         x o y.                               FF0000|0000FF encontrará "FF0000" en bgcolor="#FF0000" y  
                                                  "0000FF'" en font color="#0000FF"

 {n}         Exactamente n apariciones del        o{2} encontrará "oo" en "loom" y las dos primeras oes de  
             carácter anterior.                   "mooooo", pero no "money"

 {n,m}       Como mínimo n y como máximo          F{2,4} encontrará "FF" en "#FF0000" y las cuatro primeras efes  
             m apariciones del                    de #FFFFFF  
             carácter anterior.

 [abc]       Cualquiera de los caracteres         [e-g] encontrará "e" en "bed", "f" en "folly", y "g" en "guard".  
             entre corchetes. Se puede            [0-9][2-6][ANR] encontrará “22A” pero no “21A”.  
             especificar un rango de              “c[ao]sa” encontrará en “casa” y en “cosa”.  
             caracteres con un guión: por  
             ejemplo, [a-f] es equivalente a  
             [abcdef].

 [^abc]      Cualquier carácter que no esté       [^aeiou] encontrará inicialmente "r" en "orange", "b" en "book" y  
             entre corchetes. Especifique un      "k" en "eek!"  
             rango de caracteres con un guión  
             (por ejemplo, [^a-f] es  
             equivalente a [^abcdef]).

 \b          Busca un límite de palabra (como     \bb encontrará "b" en "book", porque hay un espacio en blanco o  
             un espacio o un retorno de           retorno de carro antes de “b”, pero no encontrará ni en "goober" ni  
                                                  en "snob".  
             carro).

 \B          Contraria a la anterior, encuentra   \Bb encontrará "b" en "goober", pero no en "book".  
             cualquiera que no sea un límite  
             de palabra.

 \d          Cualquier carácter de dígito.        \d encontrará "3" en "C3PO" y "2" en "apartament 2G"

> Página 4 · Expresiones regulares-1.pdf

Equivalente a [0-9].

      \D                Cualquier carácter que no sea de    \D encontrará "S" en "900S" y "Q" en "Q45"  
                        dígito. Equivalente a [^0-9].

      \f                Salto de página.

      \n                Salto de línea.

      \r                Retorno de carro.

      \s                Cualquier carácter individual       \sbook encontrará "book" en "blue book" (por el espacio), pero  
                        de espacio en blanco (espacios,     no en "notebook".  
                        tabulaciones, saltos de página o  
                        saltos de línea).

      \S                Cualquier carácter individual que   \Sbook encontrará "book" en "notebook", pero no en  
                        no sea un espacio en blanco.        "blue book"

      \t                Tabulación.

      \w                Cualquier carácter alfanumérico,    b\w* encontrará "barking" en "the barking dog" y "big" y "black"  
                        incluido el de subrayado.           en "the big black dog"  
                        Equivalente a [A-Za-z0-9_].

      \W                Cualquier carácter que no sea       \W encontrará "&amp;" en "Jake&amp;Mattie" y "%" en "100%"  
                        alfanumérico. Equivalente a [^A-  
                        Za-z0-9_].

Existen dos metacaracteres especialmenterelevantes, ^ y $, que representan el comienzo y el final de una  
cadena respectivamente. Permiten comprobar que una cadena coincide exactamente con el patrón de una  
expresión regular en lugar de comprobar solamente si lo contiene.

           /^sol$/ encontraría coincidencia sólo con “sol”, y no con: “asolar”, “sol y sol”, “solo”.

Para usar como literales aquellos caracteres que se usan en la sintaxis de los metacaracteres es necesario  
precederlos de la barra \. Estos caracteres son:

           \^$*+?{}.()|[

           Ejemplo: re = new RegExp(“\{\}”) encontraría las dos llaves consecutivas en: “Aquí hay una llaves {}”

Los paréntesis (), se utilizan para agrupar caracteres dentro de una expresión regular, así para verificar un  
código postal podemos establecer el siguiente patrón:

           ^([1-9]{2}|[0-9][1-9]|[1-9][0-9])[0-9]{3}$

                   Aquí encerramos entre paréntesis tres posibles condiciones para los 2 dígitos de comienzo de  
           nuestro patrón:

                     1ª- O que contenga 2 dígitos del 1 al 9.

                     2ª- O que el primer dígito sea del 0 al 9 y el segundo del 1 al 9.

                     3ª- O que el primer dígito sea del 1 al 9 y el segundo del 0 al 9.

> Página 5 · Expresiones regulares-1.pdf

Patrones especiales:

Operador lookahead negativo (?! exp) : se utiliza para definir patrones con exclusiones.

        Ejemplo: seleccionar los “:” que no tengan espacio en blanco detrás.

                          “:(?!\s)”

                Aquí le decimos que busque los dos puntos “:” + donde no aparezca después “(?!” cualquier espacio “\s” y cerramos  
                el paréntesis “)”. Encontraría el patrón en la cadena de tiempo: “16:23:00” pues detrás de los “:” no hay ningún espacio  
                en blanco.

Operador lookahead positivo (?= exp) : es el caso contrario, se utiliza para definir patrones con inclusiones.

        Ejemplo: seleccionar los “:” que tengan espacio en blanco detrás.

                          “:(?=\s)”

                Aquí le decimos que busque los dos puntos “:” + donde si aparezca después “(?=” un espacio “\s” y cerramos el  
                paréntesis “)”. ¿Encontraría aquí el patrón en la cadena de tiempo: “16:23:00” ?. No, pues detrás de los “:” no hay  
                ningún espacio en blanco. Donde sí lo encontraría sería en la cadena “Decíamos ayer: La literatura es …”

4. Utilización de las expresiones regulares.

    Las expresiones regulares en JavaScript, como se ha mencionado anteriormente, pueden utilizarse  
    mediante métodos de las clases RegExp o String:

    Métodos de la clase RegExp:

        – er.test(cadena): devuelve true si encuentra alguna coincidencia del patrón dentro de la cadena o  
        false en caso contrario.  
           function valida_expreg(cadena,expreg,opcions){  
                exp_reg = new RegExp(expreg,opcions);  
                result=exp_reg.test(cadena); alert(result);  
                if (result) { document.getElementById('resultat').value=true }  
                else { document.getElementById('resultat').value=false };  
           }

        – er.exec(cadena): devuelve null si no encuentra el patrón dentro de la cadena; si lo encuentra,  
        devuelve un array con la coincidencia.  
           function valida_expreg(cadena,expreg,opcions){  
                exp_reg = new RegExp(expreg,opcions);  
                result=exp_reg.exec(cadena);  
                if (result) { document.getElementById('resultat').value=true }  
                else { document.getElementById('resultat').value=false };  
           }

> Página 6 · Expresiones regulares-1.pdf

Métodos de la clase String:

   – cadena.match(er): devuelve null si no encuentra el patrón definido por er dentro de la cadena; si lo  
   encuentra, devuelve un array con la coincidencia.  
      function valida_expreg(cadena,expreg,opcions){  
           exp_reg = new RegExp(expreg,opcions);  
           result=cadena.match(exp_reg);  
           if (result) {document.getElementById('resultat').value=true}  
           else {document.getElementById('resultat').value=false};  
      }

   – cadena.search(er): devuelve -1 si no encuentra el patrón definido por er dentro de la cadena o el  
   índice del elemento de la cadena en el que empieza la coincidencia.  
      function valida_expreg(cadena,expreg,opcions){  
           exp_reg = new RegExp(expreg,opcions);  
           result=cadena.search(exp_reg);  
           if (result) {document.getElementById('resultat').value=true}  
           else {document.getElementById('resultat').value=false};  
      }

   – cadena.replace(er, texto): devuelve una copia de la cadena en la que las coincidencias del patrón  
   definido por er han sido reemplazadas por el texto indicado. Si la opción g está activa, reemplaza todas  
   las coincidencias, si no, sólo la primera.

   canviat=cadena.replace(exp_reg,"**");       -> cambiaría el patrón encontrado por los dos asceriscos.

   – cadena.split(er): este método del String permite dividir la cadena en un array de cadenas a partir del  
patrón de una expresión regular.  
           var linea=new String("Título: El portero");  
           var lista = linea.split(/:\s*/);  
   La variable lista es un array con dos elementos "Título" y "El portero".

Equivalencias entre métodos:

   Los métodos de expresiones regulares de String y de RegExp son equivalentes:

           er.exec(cadena) = cadena.match(er)

           er.test(cadena) = ( cadena.search(er) != -1)

> Página 7 · Expresiones regulares-1.pdf

Ejemplos:

Un ejemplo para controlar que la clave que se introduce sea segura podría ser:

&lt;html >  
&lt;head>  
&lt;title>&lt;/title>  
&lt;script type="text/javascript">  
&lt;!--  
function validatePass(campo) {  
     var RegExPattern = /(?!^[0-9]*$)(?!^[a-zA-Z]*$)^([a-zA-Z0-9]{8,10})$/;  
     var errorMessage = 'Password Incorrecta.';  
     if ((campo.value.match(RegExPattern)) &amp;&amp; (campo.value!='')) {  
         alert('Password Correcta');  
     } else {  
         alert(errorMessage);  
         campo.focus();  
     }  
}  
//-->  
&lt;/script>  
&lt;/head>  
&lt;body>  
&lt;form action="#" method="post">  
&lt;p>&lt;input type="text" name="date" onblur="validatePass(this);">  
    &lt;input name="button" type="button" value="Probar">  
    &lt;br>  
    Entre 8 y 10 caracteres, por lo menos un dígito y un alfanumérico, y no puede contener caracteres  
especiales.  
&lt;/form>  
&lt;/body>  
&lt;/html>

> Página 8 · Expresiones regulares-1.pdf

Ejemplos de control de formularios con expresiones regulares:

    Cualquier letra en  
                                                                      [a-z]  
       minúscula  
         Entero  
                                                                 ^(?:\+|-)?\d+$

   Correo electrónico                           /[\w-\.]{3,}@([\w-]{2,}\.)*([\w-]{2,}\.)[\w-]{2,4}/

                                ^(ht|f)tp(s?)\:\/\/[0-9a-zA-Z]([-.\w]*[0-9a-zA-Z])*(:(0-9)*)*(\/?)( [a-zA-Z0-9\-  
          URL  
                                                            \.\?\,\'\/\\\+&amp;%\$#_]*)?$

                                             (?!^[0-9]*$)(?!^[a-zA-Z]*$)^([a-zA-Z0-9]{8,10})$  
   Contraseña segura         (Entre 8 y 10 caracteres, por lo menos un dígito y un alfanumérico, y no puede  
                                                     contener caracteres especiales)

                                                           ^\d{1,2}\/\d{1,2}\/\d{2,4}$  
         Fecha  
                                                          (Por ejemplo 01/01/2011)

                                                   ^(0[1-9]|1\d|2[0-3]):([0-5]\d):([0-5]\d)$  
          Hora  
                                                          (Por ejemplo 10:45:23)  
                              ^((67\d{2})|(4\d{3})|(5[1-5]\d{2})|(6011))(-?\s?\d{4}){3}|(3[4,7])\ d{2}-?\s?\d{6}-  
Número tarjeta de crédito  
                                                                   ?\s?\d{5}$

    Número teléfono                                       ^[0-9]{2,3}-? ?[0-9]{6,7}$

     Código postal                                 ^([1-9]{2}|[0-9][1-9]|[1-9][0-9])[0-9]{3}$

Certificado Identificación  
                               ^(X(-|\.)?0?\d{7}(-|\.)?[A-Z]|[A-Z](-|\.)?\d{7}(-|\.)? [0-9A-Z]|\d{8}(-|\.)?[A-Z])$  
          Fiscal

Enlaces de interés:

https://developer.mozilla.org/en/Core_JavaScript_1.5_Reference/Objects/RegExp

http://www.w3schools.com/jsref/jsref_obj_regexp.asp

http://regexlib.com/Search.aspx?k=password&amp;c=-1&amp;m=-1&amp;ps=20

http://www.regular-expressions.info/
