---
title: "Curso de JavaScript"
topic: 2
type: "theory"
description: "Transcripción de Curso de JavaScript; cotejo visual pendiente."
summary:
  - "Presenta JavaScript en páginas HTML y explica cómo se organizan los scripts y se ejecutan mediante funciones y eventos."
  - "Repasa variables, operadores, entrada de datos y estructuras de control para construir programas sencillos."
  - "Introduce arrays, controles y objetos del navegador, junto con métodos básicos para fechas, matemáticas y cadenas."
  - "El PDF conserva ejemplos y terminología antiguos; contrastá las APIs con documentación actual."
order: 3
sources:
  - "JavaScript/Teoria/Curso de JavaScript.pdf"
source: "JavaScript/Teoria/Curso de JavaScript.pdf"
sourcePages: 48
extractedPages: 48
conversionStatus: "text-extracted-review-required"
---

# Curso de JavaScript

> Fuente: `JavaScript/Teoria/Curso de JavaScript.pdf` · 48 páginas; 48 con texto extraíble. Transcripción automática pendiente de cotejo visual.

> Página 1 · Curso de JavaScript.pdf

Curso de JavaScript Inicial  
             www.DeCursos.com.ar  
   El directorio de cursos y clases particulares

> Página 2 · Curso de JavaScript.pdf

JavaScript                         página 2 de 48

 1. INTRODUCCIÓN  
    JavaScript es una de las múltiples aplicaciones que han surgido para  
extender las capacidades del Lenguaje HTML. JavaScript es un lenguaje script  
orientado a doc umento. Nunca podrá hacer un programa, tan sólo podrá  
mejorar sus páginas Web.

    E lenguaje de script es un lenguaje de programación cuyo código se inserta  
dentro del documento HTML. Este código se ejecuta en el navegador del  
usuario al cargar la página, o cuando sucede algo especial como puede ser el  
pulsar sobre un enlace.

    Estos lenguajes permiten variar dinámicamente el contenido del  
documento, modificar el comportamiento normal del navegador, validar  
formularios, realizar pequeños trucos visuales, etc... Sin embargo, conviene  
recordar que se ejecutan en el navegador del usuario y no en la máquina  
donde estén alojadas, por lo que no podrán realizar cosas como manejar bases  
de datos. Esto hace que los contadores (por ejemplo) se deban realizar de otra  
manera, utilizando programas CGI.

    El primer lenguaje de script que vió la luz fue el JavaScript de Netscape.  
Nacido con la versión 2.0 de este navegador y basado en la sintaxis de Java,  
su utilidad y el casi absoluto monopolio que entonces ejercía Netscape en el  
mercado de navegadores permitieron que se popularizara y extendiera su uso.

     El máximo rival del Netscape Navigator, el Internet Explorer de Microsoft,  
comenzó a soportar este lenguaje en su versión 3.0. Fue también entonces  
cuando introdujo el único rival serio que el JavaScript ha tenido en el mercado  
de los lenguajes de script: el VBScript. Basado en el lenguaje BASIC, no ha  
tenido excesiva difusión en Internet debido a la previa implantación del  
JavaScript y a que son de parecida funcionalidad, pero sí es utilizado dentro de  
Intranets basadas en el Explorer y dentro de otras aplicaciones de Microsoft,  
como IIS, Access, Word, etc..

2. NORMAS DEL CODIGO EN  
JAVASCRIPT  
    Las normas para poder escribir cualquier código de JavaScript se basan en  
5 puntos básicos y que debemos cumplir siempre. Estas normas son las  
siguientes:

       1. Todo el código (sentencias) esta dentro de funciones.

       2. Las funciones se desarrollan entre las etiquetas &lt;script> y  
          &lt;/script>.

                                    (XLCG)

> Página 3 · Curso de JavaScript.pdf

JavaScript                        página 3 de 48

       3. Las etiquetas “&lt;script>” deben colocarse entre las etiquetas &lt;head>  
          y &lt;/head>.

       4. Las etiquetas “&lt;title> ” no pueden estar colocadas entre las de  
          “&lt;script>”.

       5. La llamada a la función se hace a través de un evento de un  
          elemento del documento.

3. USO DE FUNCIONES  
     Las funciones son un conjunto de sentencias (bloque de código) que  
especifica al programa las operaciones a realizar. Son útiles para evitar la  
repetición de líneas y modular el código. Para trabajar con ellas hay que  
desarrollarlas y llamarlas cuando lo necesitemos.

     SINTAXIS DEL DESARROLLO:

             function nombre_funcion([var1,var2,varN])  
             {  
                  sentencia(s);  
             }

     SINTAXIS DE LA LLAMADA:

          &lt;elemento  
evento=nombre_funcion([val1,val2,valN]);>

             nombre_funcion(valor1,valor2,valorN);

                 En el primero de los casos la llamada se realiza desde un  
                 elemento del documento. En el segundo caso la llamada se  
                 realiza desde el interior de otra función que también es  
                 posible.

4. LA VENTANA “ALERT”  
     Se trata de una ventana estándar que usamos para mostrar información  
en pantalla. Se puede mostrar texto, variables y texto en conjunto con  
variables. El diseño de la ventana ya esta definido lo único que podemos hacer  
es mostrar la información una o varias líneas. Su diseño y sintaxis es:

                                   (XLCG)

> Página 4 · Curso de JavaScript.pdf

JavaScript                           página 4 de 48

     SINTAXIS:

              alert(“texto de la ventana”);

              alert(variable);

              alert(“texto”+variable);

5. PRIMER PROGRAMA  
      Ahora vamos paso a paso a construir nuestro primer programa, y así podremos ver  
los elementos principales del lenguaje y su colocación dentro del documento Web. Solo  
debemos seguir la teoría vista en los temas anteriores.

    EJEMPLO 1: Llamada a una función desde un elemento del documento.

          &lt;html>  
            &lt;head>

                  &lt;script>  
                    function hola()  
                    {  
                       alert("Hola a todos");  
                    }  
                  &lt;/script>

                &lt;title>Autor:Ricardo Amezua&lt;/title>  
              &lt;/head>

             &lt;body onLoad=hola();>  
             &lt;/body>  
           &lt;/html>

                                       (XLCG)

> Página 5 · Curso de JavaScript.pdf

JavaScript                          página 5 de 48

    EJEMPLO 2: Llamada a una función desde otra.

            &lt;html>  
              &lt;head>

                    &lt;script>  
                      function hola()  
                      {  
                         alert("Hola a todos");  
                         rehola();  
                      }

                      function rehola()  
                      {  
                         alert(“hola de nuevo a todos”);  
                      }  
                    &lt;/script>

                 &lt;title>Autor:Ricardo Amezua&lt;/title>  
               &lt;/head>

              &lt;body onLoad=hola();>  
              &lt;/body>  
            &lt;/html>

6. EVENTOS  
     Un evento es un mecanismo por el cual podemos detectar las acciones que realiza el  
usuario y llamar automáticamente a la función que tengamos asociada. Desde esta  
función realizaremos las acciones que tengamos desarrolladas.

    SINTAXIS:

       &lt;elemento nombre_evento=nombre_funcion([parametros]);>

La siguiente tabla muestra los eventos y manipuladores de JavaScript:

         EVENTO                                 SE PRODUCE AL..

  onLoad                     Terminar de cargar una página o frame (entrar).  
  onUnLoad                   Descargar una página o frame (salir).  
  onAbort                    Abortar la carga de una página.  
  onError                    Producirse algún error en la carga de la página.

                                           (XLCG)

> Página 6 · Curso de JavaScript.pdf

JavaScript                              página 6 de 48

 onMouseOver       Pasar el ratón por encima de un enlace, area o frame.  
 onMouseOut        Dejar de estar el ratón encima de un enlace, area o  
                   frame.  
 onMouseMove       Mover el ratón por el documento.  
 onKeyUp           Presionar una tecla.  
 onClick           Hacer click con el ratón.  
 onResize          Dimensionar la ventana del navegador.  
 onMove            Mover la ventana del navegador.  
 onChange          Modificar texto en un control de edición. Sucede al  
                   perder el foco.  
 onSelect          Seleccionar texto en un control de edición.  
 onFocus           Situar el foco en un control.  
 onBlur            Perder el foco un control.  
 onSubmit          Enviar un formulario.  
 onReset           Inicializar un formulario.

  EJEMPLO 1:

       &lt;html>  
         &lt;head>  
            &lt;script>  
              function hola(){alert("Hola a todos");}  
              function adios(){alert("Adios a todos");}  
            &lt;/script>

              &lt;title>Autor:Ricardo Amezua&lt;/title>  
            &lt;/head>

            &lt;body onLoad=hola(); onUnload=adios();>  
            &lt;/body>  
          &lt;/html>

  EJEMPLO 2:

       &lt;html>  
          &lt;head>  
            &lt;script>  
               function pulsa(){alert("Autor:RICARDO  
AMEZUA");}  
               function foco(){alert("Foco en la primera  
Caja");}

                                  (XLCG)

> Página 7 · Curso de JavaScript.pdf

JavaScript                           página 7 de 48

                    function tecla(){alert("Pulsada tecla");}  
                  &lt;/script>

                &lt;title>Autor:Ricardo Amezua&lt;/title>  
              &lt;/head>

          &lt;body>  
            &lt;input type="button" value="Autor"  
onClick=pulsa();>  
            &lt;input type="text" size=”5” onFocus=foco();>  
            &lt;input type="text" size=”5”  
onKeyPress=tecla();>  
          &lt;/body>  
        &lt;/html>

    EJEMPLO 3:

       &lt;html>  
          &lt;head>  
            &lt;script>  
               function cambio(){alert("Cambiado el  
tamaño");}  
            &lt;/script>

                &lt;title>Autor:Ricardo Amezua&lt;/title>  
              &lt;/head>

             &lt;body onResize=cambio();>  
             &lt;/body>  
           &lt;/html>

7. VARIABLES Y CONSTANTES  
VARIABLES:  
      Espacio de memoria con un nombre reservado para guardar información mientras  
la página este cargada. El primer paso para poder trabajar con variables es declararlas,  
que es lugar donde se les da su nombre y su ámbito.

     Para dar nombre a una variable debemos tener en cuenta las siguientes normas:

        1. No pueden contener espacios.

        2. Distingue entre mayúsculas y minúsculas.

                                          (XLCG)

> Página 8 · Curso de JavaScript.pdf

JavaScript                              página 8 de 48

        3. No pueden contener acentos, puntos o cualquier signo gramatical.

        4. No pueden comenzar con un dígito ni contener la letra “ñ”.

        5. Nombre único y exclusivo para cada variable salvo que estén es 2 funciones  
           distintas.

       El ámbito de una variable define si la variable se podrá utilizar en cualquier  
parte del documento (es global). O si solo se podrá utilizar dentro de una función  
determinada (es local). La declaración de las variables globales se realiza dentro de las  
etiquetas “&lt;script>” pero fuera de cualquier función. La declaración de las variables  
locales se realiza dentro de la función que nos interese usar esa variable.

        La sintaxis para declarar una variable es igual en ambos casos, la única diferencia  
es el lugar donde las declaramos. La siguiente línea nos muestra como hacerlo:

                       var nombre_variable[=valor];

      El tipo de variable es asignado automáticamente por JavaScript. Depende del  
primer valor que se guarde en la variable. Por tanto los tipos de variable existentes son  
los que mostramos en la siguiente tabla:

                       TIPO                   VALORES

                 numérica            Cualquier tipo numérico  
                 boolean             True o False.  
                 String              Texto o letra.

       Otro aspecto importante, es la conversión de datos, que en JavaScript es  
automática. Transforma los datos de todas la variables en una expresión según el tipo de  
la primera variable. No es muy segura y puede acarrear muchos problemas.

    EJEMPLO:

       num1=”12”;  
       num2=10;

       x=num1+num2;           // daria como resultado 1210.  
       y=num2+num1;           // daria como resultado 22.

                                          (XLCG)

> Página 9 · Curso de JavaScript.pdf

JavaScript                              página 9 de 48

     Para evitar problemas en las conversiones, se pueden utilizar métodos ya  
implementados que realizan la conversión de una manera más segura.

        TIPO DE CONVERSION                                  SINTAXIS

  De texto a numero entero.                 var_numerica=parseInt(var_te  
                                            xto);  
  De texto a coma flotante (decimal).       var_numerica=parseFloat(var_  
                                            texto);  
  De numérica a texto.                      Es automática sin peligro.

    EJEMPLO:

           &lt;html>  
             &lt;head>  
                &lt;script>  
                  var global=100;

                         function uno()  
                         {  
                           var local_uno=1;  
                           alert("Global " +global +” Local “  
+local_uno);  
                             dos();  
                         }

                         function dos()  
                         {  
                           var local_dos=2;  
                           alert("Global " +global +” Local “  
+local_dos);  
                     }  
                   &lt;/script>

                 &lt;title>Autor:Ricardo Amezua&lt;/title>  
               &lt;/head>

              &lt;body onLoad=uno();>  
              &lt;/body>  
            &lt;/html>

      CONSTANTES (“literales”)  
       Los valores iniciales que se les asigna son invariables. Estos no son variables, sino  
expresiones constantes. Los tipos de literales son los mismos que en las variables, según  
el primer dato que almacenemos será de un tipo u otro.

                                          (XLCG)

> Página 10 · Curso de JavaScript.pdf

JavaScript                            página 10 de 48

                       TIPO                  VALORES

                 numérica           Cualquier tipo numérico  
                 boolean            True o False.  
                 String             Texto o letra.

8. OPERADORES  
      JavaScript define TRES tipos de operadores: aritméticos, relacionales y lógicos.  
También hay definido un operador para realizar determinadas tareas, como las  
asignaciones.

      ASIGNACION (=)  
       En JavaScript se puede utilizar el operador de asignación en cualquier expresión  
valida. Solo con utilizar un signo de igualdad se realiza la asignación. El operador  
destino (parte izquierda) debe ser siempre una variable, mientras que en la parte  
derecha puede ser cualquier expresión valida. Es posible realizar asignaciones múltiples,  
igualar variables entre si y a un valor.

              SINTAXIS:

                      variable=valor;

                      variable=variable1;

       variable=variable1=variable2=variableN=valor;

      ARITMÉTICOS  
      Pueden aplicarse a todo tipo de expresiones. Son utilizados para realizar  
operaciones matemáticas sencillas, aunque uniéndolos se puede realizar cualquier tipo  
de operaciones. En la siguiente tabla se muestran todos los operadores aritméticos.

                     OPERADOR                  DESCRIPCIÓN

                           -          Resta.

                                        (XLCG)

> Página 11 · Curso de JavaScript.pdf

JavaScript                            página 11 de 48

                              +        Suma  
                              *        Multiplica  
                              /        Divide  
                              %        Resto de una división

                              --       Decremento en 1.  
                             ++        Incrementa en 1.  
                        vari+=valor    Incrementa el valor de vari.  
                        vari-=valor    decrementa el valor de vari.  
                        vari*=valor    Multiplica el valor de vari.

      LÓGICOS Y RELACIONALES  
       Los operadores relacionales hacen referencia a la relación entre unos valores y  
otros Los lógicos se refiere a la forma en que esas relaciones pueden conectarse entre  
si. Los veremos a la par por la estrecha relación en la que trabajan.

         OPERADORES                                     OPERADORES LÓGICOS  
        RELACIONALES  
    OPER    DESCRIPCIÓN                                OPER           DESCRIPCIÓN  
    ADOR                                               ADOR  
      &lt; Menor que.                                       &amp;&amp;       Y (AND)

       >     Mayor que.                                   ||      O (OR)

      &lt;=     Menor o igual.                                ¡!     NO (NOT)

      >=     Mayor o igual

     ==      Igual  
     ¡! =    Distinto

9. INTRODUCCIÓN DE DATOS  
       JavaScript permite interactuar al usuario por medio de la introducción de datos. La  
introducción de datos se puede realizar por medio de la ventana prompt o utilizando  
controles como cajas de texto.

                                         (XLCG)

> Página 12 · Curso de JavaScript.pdf

JavaScript                           página 12 de 48

     VENTANA PROMPT:

     SINTAXIS :

              vari=prompt(“Texto de la ventana”,”valor inicial  
caja”);

                                    Al pulsar el botón aceptar, el contenido de la caja  
                                    pasa a vari. Si se pulsa el botón cancelar, el  
                                    contenido de la caja se pierde y vari queda con  
                                    valor null.

     EJEMPLO:

          &lt;html>  
            &lt;head>  
               &lt;script>  
                 function valor()  
                 {  
                    var nombre;  
                    nombre=prompt("Introduce Nombre:","");  
                    alert("hola "+nombre);  
                 }  
               &lt;/script>  
            &lt;/head>

            &lt;body onload=valor();>  
            &lt;/body>  
          &lt;/html>

     CAJA DE TEXTO:  
      Otro mecanismo por el cual se pueden introducir datos, es mediante las cajas de  
texto. Todo el trabajo con las cajas, esta basado en funciones y métodos ya  
implementadas en JavaScript. Estas son las funciones que podemos utilizar:

                                      (XLCG)

> Página 13 · Curso de JavaScript.pdf

JavaScript                                    página 13 de 48

                       FUNCIÓN                                           DESCRIPCIÓN  
  variable=nombre_caja.value;                                  Guarda el contenido de la caja  
  nombre_caja.value=valor o                                    Muestra en la caja el valor.  
  variable;  
  nombre_caja.value=””;                                        Limpia el contenido de la caja.  
  nombre_caja.sefocus();                                       Envía el foco a la caja.

     EJEMPLO :

           &lt;html>  
             &lt;head>  
                &lt;script>  
                  function muestra()  
                  {  
                     var nombre=cnombre.value;  
                     alert("Eres "+nombre);  
                     cnombre.value="";  
                     cnombre.focus();  
                  }  
                &lt;/script>  
             &lt;/head>

          &lt;body>  
            Nombre:&lt;input type="text" name="cnombre"  
size="20">  
            &lt;input type="button" value="Ver"  
onClick=muestra();>  
          &lt;/body>  
        &lt;/html>

10. SENTENCIAS DE CONTROL  
       Es la manera que tiene JavaScript de provocar que el flujo de la ejecución avance  
y se ramifique en función de los cambios y estado de los datos.

           IF-ELSE:  
            La ejecución atraviesa un conjunto de estados boolean que determinan que  
     bloques de código se ejecutan. Con la utilización de esta sentencia nunca se  
     realizarán ambos bloques de código.

           SINTAXIS: En caso de ser una sola sentencia por parte las llaves son opcionales.

                                               (XLCG)

> Página 14 · Curso de JavaScript.pdf

JavaScript                          página 14 de 48

                   if (expresion-booleana)  
                   {  
                        Sentencia(s);  
                   {  
                   [else]  
                   {  
                        Sentencia(s);  
                   }

           La cláusula else es opcional. La expresión puede ser de cualquier tipo y  
    más de una (siempre que se unan mediante operadores lógicos).Otra opción  
    posible es la utilización de if      anidados, es decir unos dentro de otros  
    compartiendo la cláusula else.

         EJEMPLO 1:

            &lt;html>  
              &lt;head>  
                 &lt;script>  
                   function ver()  
                   {  
                      var edad=parseInt(cedad.value);

                          if(edad&lt;=18)  
                            alert("No tienes acceso\nDebes tener  
18");  
                          else  
                            alert("Bienvenido a la pagina");  
                     }  
                  &lt;/script>  
                  &lt;title>Pagina nueva 1&lt;/title>  
                &lt;/head>

                &lt;body>  
                  Edad:  
                   &lt;input type="text" name="cedad" size="3"  
onBlur=ver();>  
              &lt;/body>  
            &lt;/html>

         EJEMPLO 2:

            &lt;html>  
              &lt;head>  
                 &lt;script>  
                   function ver()  
                   {

                                     (XLCG)

> Página 15 · Curso de JavaScript.pdf

JavaScript                          página 15 de 48

                          var edad=parseInt(cedad.value);

                          if(edad&lt;=18)  
                            alert(“Abono Joven”);  
                          else  
                          {  
                            if(edad>=65)  
                               alert(“Abono 3ª Edad”);  
                            else  
                               alert(“Abono normal”);  
                          }  
                     }  
                  &lt;/script>  
                  &lt;title>Pagina nueva 1&lt;/title>  
                &lt;/head>

                &lt;body>  
                  Edad:  
                   &lt;input type="text" name="cedad" size="3"  
onBlur=ver();>  
              &lt;/body>  
            &lt;/html>

         SWITCH:  
         Es una sentencia muy similar a if-else. Si los valores con los que  
    se compara son números se pone directamente el pero si es texto se  
    debe encerrar entre comillas. La sintaxis de esta sentencia es:

         SINTAXIS:

                    switch (expresión){  
                           case constante1:  
                                  sentencia(s);  
                                  break;  
                           case constante2:  
                                  sentencia(s);  
                                  break;  
                           case constante3:  
                                  sentencia(s);  
                                  break;  
                           case constanteN:  
                                  sentencia(s);  
                                  break;  
                           [default:]  
                                  sentencia(s);  
                    }  
          El valor de la expresión se compara con cada una de las constantes de la  
    sentencia case, si coincide alguno, se ejecuta el código que le sigue, y cuando

                                     (XLCG)

> Página 16 · Curso de JavaScript.pdf

JavaScript                         página 16 de 48

     ejecuta break sale de este bloque hasta salir del switch. Si ninguno coincide  
     se realiza el bloque default (opcinal), si no lo hay no se ejecuta nada.

           En el caso que varias sentencias case realicen la misma ejecución se  
     pueden agrupar, utilizando una sola sentencia break. Evitamos de este modo  
     duplicar líneas de código. La sintaxis es la siguiente:

          SINTAXIS:

                    switch (expresión){  
                              case constante1:  
                         case constante5:  
                              sentencia(s);  
                                   break;  
                              case constante3:  
                              sentencia(s);  
                                   break;  
                              [default:]  
                                   sentencia(s);  
                    }

          EJEMPLO:

             &lt;html>  
               &lt;head>  
                  &lt;script>  
                    function espe()  
                    {  
                       var tipo=cespe.value;  
                       switch(tipo)  
                       {  
                         case "humano":  
                            alert("Eres un Humano");  
                            break;  
                         case "planta":  
                            alert("Eres un Vegetal");  
                            break;  
                         case "animal":  
                            alert("Eres del reino Animal");  
                            break;  
                         default:  
                            alert("Especie Desconocida");  
                            break;  
                       }  
                    }  
                  &lt;/script>  
               &lt;/head>  
               &lt;body>  
                  ESPECIE:  
                    &lt;input type="text" name="cespe" size="20"  
onBlur=espe();>

                                     (XLCG)

> Página 17 · Curso de JavaScript.pdf

JavaScript                                    página 17 de 48

          &lt;/body>  
        &lt;/html>

     WHILE:  
      Ejecuta repetidamente el mismo bloque de código hasta que se cumpla una  
condición de terminación. Hay cuatro partes en todos los bucles. Inicialización,  
cuerpo, iteración y condición.

     SINTAXIS:

                  [inicialización;]  
                       while(condicion[es])  
                  {  
                       cuerpo;  
                       [iteración;]  
                       }

     DO..WHILE:  
       Es lo mismo que en el caso anterior pero aquí como mínimo siempre se  
ejecutará el cuerpo del bucle una vez, en el tipo de bucle anterior es posible que  
no se ejecute ni una sola vez el contenido de este.

     SINTAXIS:

                  [inicialización;]  
                  do{  
                       cuerpo;  
                       [iteración;]  
                  }while(condición);

     FOR:  
      Realiza las mismas operaciones que en los casos anteriores pero la sintaxis  
es una forma compacta. Normalmente la condición para terminar es de tipo  
numérico. La iteración puede ser cualquier expresión matemática valida. Si de los  
3 términos que necesita no se pone ninguno se convierte en un bucle infinito.

     SINTAXIS: En caso de ser una sola sentencia por parte las llaves son opcionales.

                  for (inicio;cond_fin;iteración)

                                         (XLCG)

> Página 18 · Curso de JavaScript.pdf

JavaScript                                  página 18 de 48

                     {  
                             sentencia(S);  
                     }

          EJEMPLO:       El tipo de bucle puede ser cualquiera de los 3 (for, while,  
do..while).

             &lt;html>  
               &lt;head>  
                  &lt;script>  
                    function opt()  
                    {  
                       while(valor&lt;=10)  
                       {  
                         alert("Esto sale 10 veces:"+ valor);  
                         valor++;  
                       }  
                    }  
                  &lt;/script>  
               &lt;/head>  
               &lt;body>  
                     &lt;a href="Ejemplo.htm" onMouseOver=opt();>ir a  
uno&lt;/a>  
                &lt;/body>  
             &lt;/html>

           Dentro de las sentencias de control se pueden incluir las  
     sentencias de ruptura ya que van muy ligadas a los bucles. Estas  
     sentencias de ruptura son continue y break. A continuación vamos a  
     ver como actúa cada una de ellas

           La sentencia continue lo que hace es ignorar las sentencias que  
     tiene el bucle y saltar directamente a la condición para ver si sigue siendo  
     verdadera, si es así, sigue dentro del bucle, en caso contrario, saldría  
     directamente de el.

          La sentencia break tiene una operatoria más drástica que la  
     sentencia continue, en vez de saltar a la línea de la condición para  
     comprobar su estado, lo que hace es abandonar directamente el bucle  
     dándolo por terminado.

           EJEMPLO 1: Comparamos la actuación de continue y break.

             CONTINUE                      BREAK

      El bucle terminara cuando            El bucle terminara cuando muestre el 4  
            muestre el 10  
  &lt;html>                                   &lt;html>

                                        (XLCG)

> Página 19 · Curso de JavaScript.pdf

JavaScript                                   página 19 de 48

  &lt;head>                              &lt;head>  
    &lt;script>                            &lt;script>  
      function bucle()                    function bucle()  
      {                                   {  
         var cont=1;                         var cont=1;  
         while(cont&lt;=10)                     while(cont&lt;=10)  
         {                                   {  
           alert(cont);                        alert(cont);  
           cont++;                             cont++;  
           if(cont==5)                         if(cont==5)  
              continue;                                      break;  
         }                                         }  
      }                                 }  
    &lt;/script>                         &lt;/script>  
  &lt;/head>                           &lt;/head>  
  &lt;body                             &lt;body  
onLoad=bucle();>&lt;/body>           onLoad=bucle();>&lt;/body>  
&lt;/html>                           &lt;/html>

       EJEMPLO 2:

        CONTINUE                   CONTINUE

  El bucle terminara cuando        El bucle terminara cuando muestre el 4

        muestre el 10  
&lt;html>                             &lt;html>  
  &lt;head>                             &lt;head>  
    &lt;script>                           &lt;script>  
      function bucle()                   function bucle()  
      {                                  {  
         var cont=1;                        var cont=1;  
         while(cont&lt;=10)                    while(cont&lt;=10)  
         {                                  {  
           alert(cont);                       alert(cont);  
           cont++;                            cont++;  
           if(cont==5)                        if(cont==5)  
              continue;                       {  
         }                                                      cont=30;  
      }                                                         continue;  
    &lt;/script>                                            }  
  &lt;/head>                                           }  
  &lt;body onLoad=bucle();>                 }  
  &lt;/body>                              &lt;/script>  
&lt;/html>                              &lt;/head>  
                                     &lt;body onLoad=bucle();>  
                                     &lt;/body>  
                                   &lt;/html>

        También podríamos considerar como sentencia de ruptura (sin  
  serlo), un tipo de ventana estándar llamada confirm. Este tipo de  
  ventana nos permite elegir entre 2 opciones, cada una con un valor de

                              (XLCG)

> Página 20 · Curso de JavaScript.pdf

JavaScript                      página 20 de 48

   retorno. Con lo que se puede llamar a las sentencias de ruptura (break,  
   continue) según la opción que se elija.

        SINTAXIS:

                 var_boolean=confirm(“texto de la ventana”);

                     BOTON PULSADO             VALOR DE RETORNO  
                         ACEPTAR                       true  
                         CANCELAR                      false

        EJEMPLO 1:

              &lt;html>  
                &lt;head>  
                   &lt;script>  
                     function confirma()  
                     {  
                        var respuesta=confirm("Pulsa un  
botón");

                          if (respuesta==true)  
                            alert("Has pulsado ACEPTAR");  
                          else  
                            alert("Has pulsado CANCELAR");  
                      }  
                   &lt;/script>  
                 &lt;/head>

                &lt;body onLoad=confirma();>  
                &lt;/body>  
              &lt;/html>

        EJEMPLO 2:

              &lt;html>  
                &lt;head>

                                (XLCG)

> Página 21 · Curso de JavaScript.pdf

JavaScript                       página 21 de 48

                       &lt;script>  
                         function salida()  
                         {  
                            var cont=1;  
                            var paso=1;  
                            var res;

                              for(cont=1;cont&lt;=100;cont++)  
                              {  
                                alert("Paso " +cont);  
                                if(paso==10)  
                                {  
                                   paso=0;  
                                   res=confirm("¿Desea Seguir?");  
                                   if (res==false)  
                                   break;  
                                }  
                                paso++;  
                              }  
                         }  
                      &lt;/script>  
                    &lt;/head>

                  &lt;body onLoad=salida();>  
                  &lt;/body>  
                &lt;/html>

11. PASO DE PARÁMETROS A  
FUNCIONES  
      Es el paso de información (parámetros) a una función. Cuando se realiza  
la llamada hay que indicar entre los paréntesis los valores que se van a enviar.  
Estos valores son recogidos por variables locales que son declaradas dentro de  
los paréntesis.

      El utilizar este método de trabajo, evita duplicar líneas, agrupamos el  
código y nos hac e más sencillo la modificación y detección de errores en el  
código. El modo de hacer esto es básicamente igual que cuando trabajos con  
las funciones, lo único que cambia son los valores.

     SINTAXIS DE LA LLAMADA:

          &lt;elemento  
evento=nombre_funcion(valor1,valor2,valorN);>

             nombre_funcion(valor1,valor2,valorN);

                                    (XLCG)

> Página 22 · Curso de JavaScript.pdf

JavaScript                        página 22 de 48

   SINTAXIS DEL DESARROLLO:

            function nombre_funcion(var1,var2,varN)  
            {  
                 sentencia(s);  
            }

                                Solo debemos tener en cuenta, que en  
                                la llamada y el desarrollo, el número de  
                                parámetros coincida en ambos casos.

   EJEMPLO 1:

          &lt;html>  
            &lt;head>  
               &lt;script>  
                 function opt(valor)  
                 {  
                    if(valor==1)  
                      alert("Vas a ir a uno");  
                    else  
                      alert("Vas a ir a dos");  
                 }  
               &lt;/script>  
               &lt;title>Autor:Ricardo Amezua&lt;/title>  
            &lt;/head>

            &lt;body>  
              &lt;a href="Uno.htm" onMouseOver=opt(1);>ir a  
uno&lt;/a>  
              &lt;a href="Dos.htm" onMouseOver=opt(2);>ir a  
dos&lt;/a>  
            &lt;/body>  
          &lt;/html>

   EJEMPLO 2:

    &lt;html>  
      &lt;head>  
         &lt;script>  
           function opt(valor)  
           {  
              var cadena;  
              switch(valor){  
                case 1:  
                   cadena=”uno”;  
                   break;

                            (XLCG)

> Página 23 · Curso de JavaScript.pdf

JavaScript                                página 23 de 48

                          case 2:  
                            cadena=”dos”;  
                            break;  
                          case 3:  
                            cadena=”tres”;  
                            break;  
                          case 4:  
                            cadena=”cuatro”;  
                            break;  
                      }  
                      alert(“Vinculo “ +cadena);  
              }  
            &lt;/script>  
            &lt;title>Autor:Ricardo Amezua&lt;/title>  
          &lt;/head>

       &lt;body>  
          &lt;a href="Uno.htm" onMouseOver=opt(1);>uno&lt;/a>  
          &lt;a href="Dos.htm" onMouseOver=opt(2);>dos&lt;/a>  
          &lt;a href="Tres.htm" onMouseOver=opt(3);>tres&lt;/a>  
          &lt;a href="Cuatro.htm"  
onMouseOver=opt(4);>cuatro&lt;/a>  
       &lt;/body>  
     &lt;/html>

12. MATRICES (Arrays)  
     Una matriz es una colección de variables del mismo tipo que tiene un nombre  
común. A un elemento especifico de un matriz se accede mediante su índice. Todos los  
arrays tienen como primer índice el valor 0. Hay que tener muy presente NO rebasar el  
valor del último índice.

       SINTAXIS:

              var nombre_array=new Array();

       INICIALIZACIÓN DE UN ELEMENTO:

              nombre_array[indice]=valor;

       UTILIZACIÓN DE ELEMENTOS: Casi como si se tratase de una variable normal.

              nombre_array[indice];

                                         (XLCG)

> Página 24 · Curso de JavaScript.pdf

JavaScript                        página 24 de 48

     EJEMPLO:

         &lt;html>  
           &lt;head>  
              &lt;script>  
                function opt()  
                {  
                   var tabla=new Array();

                       tabla[0]="hola";  
                       tabla[1]="adios";  
                       tabla[2]="tarde";  
                       tabla[3]="noche";  
                       tabla[4]=tabla[0]+tabla[1];

                       alert(tabla[0] +"\n" +tabla[1]);  
                       alert(tabla[4]);  
                   }  
                &lt;/script>  
              &lt;/head>

          &lt;body>  
            &lt;input type="button" value="Ver"  
onClick=opt();>  
          &lt;/body>  
       &lt;/html>

13. CONTROLES  
       Hasta el momento hemos visto únicamente botones, cajas de texto y  
enlaces como controles con los cuales el usuario puede interactuar. Con  
JavaScript podemos utilizar cualquier control de un formulario para que el  
usuario interactúe con ellos igual que con los anteriormente vistos, ampliando  
la flexibilidad a la hora de realizar programas. Cuantos más controles podamos  
utilizar mejor.

   CONTROL                                       MODO DE EMPLEO

   Radio Botones (Radio)             Igual que un botón de comando.  
   Casillas de verificación          Igual que un botón de comando o un  
   (checkBox)                        radio botón.  
   Cajas de Contraseña               Igual que una caja de texto.  
   (passWord)  
   Cajas de texto multilínea         Igual que una caja de texto o caja de  
   (area)                            contraseña.  
   Listas y Listas desplegables Construir el elemento como siempre,  
   (select)                          añadiendo en la etiqueta &lt;select> el

                                   (XLCG)

> Página 25 · Curso de JavaScript.pdf

JavaScript                            página 25 de 48

(select)                            evento change. Y en cada etiqueta  
                                    &lt;option> añadir el atributo value  
                                    para poder identificar cual de los  
                                    elementos ha sido elegido.

 EJEMPLO 1: Radio Botones (Radio). El ordenador generará un número aleatorio  
           comprendido entre 1 y 3. Nosotros deberemos pulsar en el radio botón que  
           deseemos. Si acertamos ganamos 100pts, cada fallo perderemos 50pts. Si  
           acertamos el ordenador automáticamente generará otro número para seguir  
           jugando.

  &lt;html>  
    &lt;head>  
       &lt;script>  
         var banco=100;  
         var num_secreto=0;

             function genera()  
             {  
               num_secreto=Math.random()*3;  
               num_secreto=Math.round(num_secreto);  
               if(num_secreto==0)  
                  num_secreto=3;  
             }

          function juego(valor)  
          {  
             if(num_secreto==valor)  
             {  
               alert("Enhorabuena");  
               banco+=100;  
               genera();  
             }  
             else  
             {  
               banco-=50;  
             }  
             caja.value=banco;  
          }  
       &lt;/script>  
     &lt;/head>

     &lt;body onload=genera();>  
       Apuesta:  
       1&lt;input type="radio" name="R1" onClick=juego(1);>  
       &lt;br>  
       2 &lt;input type="radio" name="R1" onClick=juego(2);>  
       &lt;br>  
       3&lt;input type="radio" name="R1" onClick=juego(3);>  
       &lt;br>

                                   (XLCG)

> Página 26 · Curso de JavaScript.pdf

JavaScript                             página 26 de 48

          banco:  
          &lt;input type="text" name="caja" size="20"  
value="100">  
       &lt;/body>  
     &lt;/html>

    EJEMPLO 2: Caja de contraseña (passWord). Escribiremos una palabra en una caja  
              de contraseña, y por cada letra que pongamos, en una caja de texto normal,  
              iremos viendo las letras puestas en la caja de contraseña.

     &lt;html>  
       &lt;head>  
          &lt;script>  
            function pasa()  
            {  
               var temporal;  
               temporal=secre.value;  
               caja.value=temporal;  
            }  
          &lt;/script>  
       &lt;/head>  
       &lt;body>  
          CONTRASEÑA:  
           &lt;input type="password" name="secre" size="5"  
onKeyUp=pasa();>  
          &lt;br>  
          NORMAL:  
          &lt;input type="text" name="caja" size="5">  
       &lt;/body>  
    &lt;/html>

    EJEMPLO 3: Lista o Lista desplegable (select). Mostramos una lista desplegable o  
            lista (el modo de trabajo es el mismo). De la lista desplegable elegimos un  
            destino que nos mostrará información del destino elegido. Más adelante  
            trabajaremos con enlaces.

     &lt;html>  
       &lt;head>  
          &lt;script>  
            function viaje()  
            {  
               var valor=destino.value;  
               var cadena;

                    switch(valor)  
                    {  
                      case "1":  
                         cadena="Quito. Precio: 27.900";  
                         break;  
                      case "2":

                                       (XLCG)

> Página 27 · Curso de JavaScript.pdf

JavaScript           página 27 de 48

                        cadena="Moscu. Precio: 17.000";  
                        break;  
                      case "3":  
                        cadena="Paris. Precio: 57.900";  
                        break;  
                      case "4":  
                        cadena="Roma. Precio: 17.900";  
                        break;  
                  }  
                  alert(cadena);  
             }  
          &lt;/script>                                              (sigue)  
       &lt;/head>  
       &lt;body>  
          &lt;select size="1" name="destino"  
onChange=viaje();>  
            &lt;option value="1">Quito&lt;/option>  
            &lt;option value="2">Moscu&lt;/option>  
            &lt;option value="3">Paris&lt;/option>  
            &lt;option value="4">Roma&lt;/option>  
          &lt;/select>  
       &lt;/body>  
     &lt;/html>

    EJEMPLO 4: Mismo que el anterior pero más reducido.

       &lt;html>  
         &lt;head>  
            &lt;script>  
              function viaje()  
              {  
                 var valor=destino.value;  
                 alert(valor);  
              }  
            &lt;/script>  
         &lt;/head>

          &lt;body>  
            &lt;select size="1" name="destino"  
onChange=viaje();>  
               &lt;option value="Quito.  
Precio:17.900">Quito&lt;/option>  
               &lt;option value="Moscu.  
Precio:17.000">Moscu&lt;/option>  
               &lt;option value="Paris.  
Precio:57.900">Paris&lt;/option>  
               &lt;option value="Roma.  
Precio:27.900">Roma&lt;/option>  
            &lt;/select>  
          &lt;/body>  
        &lt;/html>

                                    (XLCG)

> Página 28 · Curso de JavaScript.pdf

JavaScript                                     página 28 de 48

14. ANIMACIONES  
      La animación en JavaScript puede ser de texto, imágenes o ambas cosas  
interactuando. En todos los casos para conseguirla se trabaja del mismo modo.

      Lo primero que tendremos que hacer es preparar las etiquetas del texto o  
de la imagen dandoles un nombre (con los mismos requisitos que las variables)  
por medio del atributo name en caso de las imágenes e id en caso de texto.  
De esta manera podremos hacer referencia al elemento deseado desde la  
función encargada de ejecutar la animación. Recordar que el autor de este libro  
es Ricardo que ama apasionadamente a Sara y a su hijo.

    A continuación, añadiremos el evento con la llamada a la función (si es  
necesario, en muchas ocasiones se llama a la función por medio del método  
setTimeout que veremos en un momento).

      El último cambio que afecta a las etiquetas del texto o de la imagen afecta  
a los estilos. Por tanto tendremos que añadir obligatoriamente el atributo  
style con todos aquellos estilos que intervengan en la animación. De entre  
todos los estilos que existen, podemos destacar los que hay en la siguiente  
tabla.

    ESTILOS

    SINTAXIS                                                             DESCRIPCIÓN  
    style=”Position:absolute;top:pos;left: Posibilita el  
    pos”                                   cambio de  
                                           posición.  
    style=”color:nombre_color”             Posibilita el  
                                           cambio de color.  
    style=”visibility:hidden o visible”    Posibilita mostrar  
                                           y ocultar.  
    Recordar que si trabajamos con varios estilos todos se incluyen dentro de un atributo  
    style.

     Una vez construida y modificada la o las etiquetas, las variaciones que  
sufran sus etilos o cualquier otro de sus atributos se realizarán en la función  
que tengamos preparada para ello. Para todos los cambios que realicemos la  
sintaxis a seguir es:

     SINTAXIS:

               nombre_etiqueta.style.estilo=valor;

               nombre_etiqueta.atributo=valor;

                                             (XLCG)

> Página 29 · Curso de JavaScript.pdf

JavaScript                  página 29 de 48

       Si nuestra animación avanza según un intervalo de tiempo, debemos  
utilizar el método setTimeout() para establecer el intervalo de tiempo y la  
llamada a la función. Este método se puede utilizar en cualquier parte del  
código, pero normalmente se encuentra al principio del código y dentro de la  
función donde se realiza cada uno de los pasos de nuestra animación. La  
sintaxis del método es (recordar respetar mayúsculas y minúsculas):

     SINTAXIS:

          setTimeout(“nombre_función()”,intervalo  
milisegundos);

     EJEMPLO 1: Texto con movimiento en horizontal.

          &lt;html>  
            &lt;head>  
               &lt;script>  
                 var horizontal=12;  
                 setTimeout("mueve()",500);  
                 function mueve()  
                 {  
                    horizontal+=10;  
                    TEXTO1.style.left=horizontal;  
                    if(horizontal>=200)  
                      horizontal=12;  
                    setTimeout("mueve()",500);  
                 }  
               &lt;/script>  
            &lt;/head>  
            &lt;body>  
                 &lt;p id="TEXTO1" style="position:absolute; top:16;  
left:12">  
                 TEXTO  
             &lt;/p>  
           &lt;/body>  
         &lt;/html>  
     EJEMPLO 2: Texto que aparece y desaparece.

      &lt;html>  
        &lt;head>  
           &lt;script>  
             var estado=true;  
             setTimeout("ver()",500);

                 function ver()  
                 {  
                   estado=!estado;

                     if(estado==true)  
                       TEXTO1.style.visibility="visible";

                                       (XLCG)

> Página 30 · Curso de JavaScript.pdf

JavaScript                     página 30 de 48

                   else  
                     TEXTO1.style.visibility="hidden";

                setTimeout("ver()",500);  
             }  
          &lt;/script>  
        &lt;/head>

       &lt;body>  
          &lt;p id="TEXTO1"  
style="visibility:visible">TEXTO&lt;/p>  
       &lt;/body>  
     &lt;/html>

   EJEMPLO 3: Imagen que cambia cuando entra y sale el ratón.

    &lt;html>  
      &lt;head>  
         &lt;script>  
           function pasa(valor)  
           {  
              if(valor==1)  
                img.src="ten1.gif"  
              else  
                img.src="ten2.gif"  
           }  
         &lt;/script>  
      &lt;/head>

        &lt;body>  
                                  &lt;img             name="img"   src="ten2.gif"  
          onMouseOver=pasa(1); onMouseOut=pasa(2);>  
      &lt;/body>  
    &lt;/html>

   EJEMPLO 4: Imágenes que van cambiando solas.

        &lt;html>  
          &lt;head>  
             &lt;script>  
               var estado=true;  
               setTimeout("cambio()",500);

                   function cambio()  
                   {  
                     estado=!estado;

                       if(estado==true)

                                     (XLCG)

> Página 31 · Curso de JavaScript.pdf

JavaScript                             página 31 de 48

                          img.src="tenista1.gif"  
                        else  
                          img.src="tenista2.gif"

                        setTimeout("cambio()",500);  
                  }  
               &lt;/script>  
             &lt;/head>

            &lt;body>  
              &lt;img name="img" src="tenista1.gif">  
            &lt;/body>  
          &lt;/html>

    EJEMPLO 5: Cambiamos la imagen según situemos el ratón en un texto o en otro.

     &lt;html>  
       &lt;head>  
          &lt;script>  
            function imag(valor)  
            {  
               if(valor==1)  
                 img.src="tenista1.gif"  
               else  
                 img.src="tenista2.gif"  
            }  
          &lt;/script>  
       &lt;/head>  
       &lt;body>  
          &lt;table border="1" width="15%">  
            &lt;tr>  
                    &lt;td width="100%">&lt;p onMouseOver=imag(1);>IMAGEN  
1&lt;/td>  
                 &lt;/tr>  
                 &lt;tr>  
                     &lt;td width="100%">&lt;p onMouseOver=imag(2);>IMAGEN  
2&lt;/td>  
             &lt;/tr>  
          &lt;/table>  
          &lt;br>  
          &lt;img name="img" src="tenista1.gif">  
       &lt;/body>  
     &lt;/html>  
    EJEMPLO 6: Cambiar la imagen por medio de un control. En este caso una lista  
              (select). Es igual que en el caso anterior. Lo único que cambia es el evento  
              que gestiona la llamada a la función.

     &lt;html>  
       &lt;head>  
          &lt;script>  
            function cambio(valor)

                                       (XLCG)

> Página 32 · Curso de JavaScript.pdf

JavaScript                    página 32 de 48

               {  
                   if(valor=="imagen1")  
                     img.src="tenista1.gif"  
                   else  
                     img.src="tenista2.gif"  
             }  
          &lt;/script>  
       &lt;/head>  
       &lt;body>  
          &lt;select size="3" name="lista"  
onChange=cambio(value);>  
            &lt;option value="imagen1">Imagen 1&lt;/option>  
            &lt;option value="imagen2">Imagen 2&lt;/option>  
          &lt;/select>  
          &lt;br>  
          &lt;img name="img" src="tenista1.gif">  
       &lt;/body>  
     &lt;/html>

   EJEMPLO 7: Una imagen moviéndose en vertical automáticamente.

    &lt;html>  
      &lt;head>  
         &lt;script>  
            var vertical=35;  
            var ida=true;  
            setTimeout("mover()",200);  
            function mover()  
            {  
              if(vertical&lt;=200 &amp;&amp; ida==true)  
                 vertical+=10;  
              else  
              {  
                 vertical-=10;  
                 ida=false;  
                 if(vertical&lt;=35)  
                   ida=true;  
              }  
              img.style.top=vertical;  
              setTimeout("mover()",200);  
            }  
         &lt;/script>  
      &lt;/head>  
      &lt;body>  
         &lt;img name="img" src="pic.gif"  
              style="position:absolute; left:12; top:35">  
      &lt;/body>  
    &lt;/html>

                                    (XLCG)

> Página 33 · Curso de JavaScript.pdf

JavaScript                          página 33 de 48

     EJEMPLO 8: Varias imágenes moviéndose en vertical automáticamente.  
       &lt;html>  
         &lt;head>  
            &lt;script>  
              //para que cargue la imagen desde el principio  
              var dibujo=new Image;  
              dibujo.src=”pic2.gif”;

                  var vertical=35;  
                  var ida=true;  
                  var estado=true;  
                  setTimeout("mover()",200);

                  function mover()  
                  {  
                    estado=!estado;

                     if(estado==true)  
                       img.src="tenista1.gif"  
                     else  
                       img.src="tenista2.gif"

                     if(vertical&lt;=200 &amp;&amp; ida==true)  
                       vertical+=10;  
                     else  
                     {  
                       vertical-=10;  
                       ida=false;  
                       if(vertical&lt;=35)  
                          ida=true;  
                     }  
                     img.style.top=vertical;  
                     setTimeout("mover()",200);  
               }  
            &lt;/script>  
          &lt;/head>

         &lt;body>  
            &lt;img name="img" src="pic1.gif"  
                 style="position:absolute; left:12; top:35">  
         &lt;/body>  
       &lt;/html>

15. OBJETOS PREDEFINIDOS  
      Cuando se carga un documento en el navegador, se crean automáticamente una  
colección de Objetos predefinidos, útiles para describir el documento sobre el que se

                                       (XLCG)

> Página 34 · Curso de JavaScript.pdf

JavaScript                        página 34 de 48

trabaja, la ventana del navegador y todo tipo de elementos de las páginas web. Se  
agrupan en los objetos window, document, history, navigator y  
screen. También hay toda una colección de objetos para utilidades varias.

     WINDOW:  
           Nos permite definir las característica de la ventana del navegador o de las  
     ventanas que construyamos nuevas. A continuación tenemos los métodos  
     mediante los cuales podremos definir sus características.

     METODO           DESCRIPCIÓN                              SINTAXIS  
   open           Abrir ventanas.              var=window.open(“url”,”name”  
                                               ,” atrbs”);  
   close          Cerrar ventanas.             var.close();  
   opener         Indica si se abrio.          var_boolean= SI devuelve true  
                                               var.opener  
   closed         Indica si se cerró.          var_boolean= SI devuelve false  
                                               var.closed  
   Location       Enlaza con una página.       var.Location=”url”;  
   print          Imprime el documento.        var.Print();  
   alert          Abre ventanas alert.         var.alert(datos);  
   confirm        Abre ventanas confirm. var.confirm(datos);  
   prompt         Abre ventanas prompt.        var.prompt(datos,”val  
                                               inici”);  
   status         Texto en barra estado.       var.status=”mensaje”;  
   showModalDi    Crea ventana modal.          var=window.showModalDialog(“url  
   alog                                        ”,”atrbs”);  
   La variable solo es necesaria cuando sea una ventana distinta a la del  
   navegador.

                 ATRIBUTOS DE SHOWMODALDIALOG (atrbs)  
              ATRIBUTO                                        ELEMENTO  
   dialogWidth:valor                        Define el ancho.  
   dialogHeight:valor                       Define el alto.  
   dialogTop:valor                          Define posición superior  
   dialogLeft:valor                         Define posición inferior.  
   Todos los atributos que se pongan irán dentro de las comillas y separados por un  
   espacio entres ellos. Todos ellos son opcionales.

                                         (XLCG)

> Página 35 · Curso de JavaScript.pdf

JavaScript                           página 35 de 48

                         ATRIBUTOS DE OPEN (atrbs)  
               ATRIBUTO                                   ELEMENTO  
  toolbar=[yes|no]                          Barra de herramientas.  
  location=[yes|no]                         Barra de direcciones.  
  directories=[yes|no]                      Histórico.  
  channelmode==[yes|no]                     Barra de canales.  
  menubar=[yes|no]                          Barra de menús.  
  status=[yes|no]                           Barra de estado.  
  scrollbars=[yes|no]                       Barras de Scroll.  
  resizable=[yes|no]                        Dimensionable.  
  width=pixels                              Ancho de ventana.  
  height=pixels                             Alto de ventana.  
  fullscreen=[yes|no]                       Maximizada.  
  top=pixels                                Posición superior.  
  left=pixels                               Posición izquierda  
  Todos los atributos que se pongan irán dentro de las comillas y separados por un  
  espacio entres ellos. Todos ellos son opcionales.

    EJEMPLO 1:

     &lt;html>  
       &lt;head>  
          &lt;script>  
            var v1;  
            function abre()  
            {  
                    v1=window.open("ab.htm","v","status=yes  
resizable=yes);  
                    v1.status="Ventana creada para publicidad";  
                    status="Ventana Estandar del Navegador";  
                }

              function cierra()  
              {  
                 v1.close();  
              }  
           &lt;/script>  
         &lt;/head>

                                      (XLCG)

> Página 36 · Curso de JavaScript.pdf

JavaScript                   página 36 de 48

       &lt;body onload=abre();>  
          &lt;input type="button" value="Cerrar"  
onClick=cierra();>  
       &lt;/body>  
     &lt;/html>

    EJEMPLO 2:

     &lt;html>  
       &lt;head>  
          &lt;script>  
            var v1;

             function abre()  
             {  
                  v1=window.open("ab.htm","v","status=yes  
resizable=yes);  
             }

             function opera(valor)  
             {  
                  switch(valor)  
                  {  
                    case 1:  
                       cargapagina();  
                       break;  
                    case 2:  
                       print();  
                       break;  
                    case 3:  
                       var modal;

  modal=window.showModalDialog("ab2.htm");  
                     break;  
                }  
            }

             function cargapagina()  
             {  
               var cerrada=v1.closed;

                  if(cerrada==false)  
                    v1.Location="ab2.htm";  
                  else  
                    alert("Error.\nv1 debe estar abierta.");  
             }  
          &lt;/script>  
        &lt;/head>

        &lt;body onload=abre();>

                              (XLCG)

> Página 37 · Curso de JavaScript.pdf

JavaScript                     página 37 de 48

          &lt;input type="button" value="Cargar”  
onClick=opera(1); >  
          &lt;br>  
          &lt;input type="button" value="Imprime"  
onClick=opera(2);>  
          &lt;br>  
          &lt;input type="button" value="Modal"  
onClick=opera(3);>  
       &lt;/body>  
     &lt;/html>

   DOCUMENT:  
          Objeto dependiente de window, es quien contiene las propiedades para  
   trabajar con el documento y su contenido, es decir, la página web. Sus métodos  
   pueden ser usados también por window. Y estos son con los que normalmente se  
   trabaja.

   METODO           DESCRIPCION                       SINTAXIS  
 write          Escribe en el documento.      document.write(dato);  
 writeln        Escribe y salta de línea.     document.writeln(dato);  
 alinkColor Color de enlace (sin document.alinkColor=”col  
            usar).                     or”;  
 linkColor Color de enlace (activo).   document.linkColor=”colo  
                                       r”;  
 vlinkColor Color de enlace (usado).   document.vlinkColor=”col  
                                       or”;  
 bgColor    Color de fondo.            document.bgColor=”color”  
                                       ;  
 fgColor    Color del texto.           document.fgColor=”color”  
                                       ;  
 referrer   Url       del    documento var=document.referrer;  
            anterior.  
 location   Url       del    documento var=document.location;  
            actual.  
 lastModifi Fecha modificación.        var=document.lastModifie  
 ed                                    d;

   EJEMPLO 1:

    &lt;html>  
      &lt;head>  
         &lt;script>

                                       (XLCG)

> Página 38 · Curso de JavaScript.pdf

JavaScript             página 38 de 48

            function  
fondo(colores){document.bgColor=colores;}  
            function  
texto(colores){document.fgColor=colores;}  
          &lt;/script>  
       &lt;/head>

        &lt;body>  
          COLOR DEL FONDO &lt;br>  
          BLANCO &lt;input type="radio" name="F"  
onClick=fondo("white");>  
           &lt;br>  
           ROJO &lt;input type="radio" name="F"  
onClick=fondo("red");>  
           &lt;br>  
           AZUL &lt;input type="radio" name="F"  
onClick=fondo("blue");>  
          &lt;br>  
          &lt;br>  
          COLOR DEL TEXTO  
          NEGRO&lt;input type="radio" name="T"  
onClick=texto("black");>  
           &lt;br>  
           GRIS &lt;input type="radio" name="T"  
onClick=texto("gray");>  
           &lt;br>  
           VERDE&lt;input type="radio" name="T"  
onClick=texto("green");>  
       &lt;/body>  
     &lt;/html>

    EJEMPLO 2:

     &lt;html>  
       &lt;head>  
          &lt;script>  
            var v1;

               function ver()  
               {  
                 var fecha;  
                 var urlantes;  
                 var urlactual;

                 fecha=v1.document.lastModified;  
                 urlantes=v1.document.referrer;  
                 urlactual=v1.document.location;

                 v1.document.writeln("Creada en " +fecha);  
                 v1.document.writeln("Dirección "  
+urlactual);

                             (XLCG)

> Página 39 · Curso de JavaScript.pdf

JavaScript                     página 39 de 48

                     v1.document.write("Url anterior "  
+urlantes);  
                }

                function abre()  
                {  
                     v1=window.open("ab.htm","v","status=yes  
resizable=yes);  
              }  
           &lt;/script>  
         &lt;/head>

       &lt;body onLoad=crea();>  
          &lt;input type="button" value="Info. Pag"  
onClick=ver();>  
       &lt;/body>  
     &lt;/html>

         HISTORY:  
           Objeto derivado de window, contiene todas las direcciones que se han ido  
    visitando durante la sesión actual. Al ser un objeto derivado de window, este  
    también puede utilizar sus métodos. Tiene 3 métodos:

    METODO                     DESCRIPCIÓN                     SINTAXIS  
  back()            Vuelve a la página anterior.          window.history.b  
                                                          ack();  
  forward()         Nos lleva a la página siguiente.      window.history.f  
                                                          orward();  
  go(valor)         Van donde le -1 como back .           window.history.g  
                    indique      el                       o(valor);  
                    número.    Este  
                    puede ser:  
                                    num lleva a pag X  
                                         1 como forward

    EJEMPLO:

     &lt;html>  
       &lt;head>  
          &lt;script>  
            function pasa(valor)  
            {  
               window.history.go(valor);

                                         (XLCG)

> Página 40 · Curso de JavaScript.pdf

JavaScript                     página 40 de 48

              }  
           &lt;/script>  
         &lt;/head>

         &lt;body>  
           &lt;input type="button" value="Atrás" onClick=pasa(-  
1);>  
          &lt;br>  
          &lt;input type="button" value="Adenlant"  
onClick=pasa(1);>  
          &lt;br>  
          &lt;a href="ab.htm">ir a la paginoa AB&lt;/a>  
       &lt;/body>  
     &lt;/html>

         NAVIGATOR:  
          Objeto que contiene la información del navegador que se esté  
   utilizando. Todos sus métodos muestran información sin posibilidad de  
   modificarla. Los métodos más comunes que se utilizan son:

        MÉTODO          DESCRIPCION                       SINTAXIS  
   appName           Devuelve el Nombre.           var=navigator.appName;  
   appVer            Devuelve la Versión.          var=navigator.appVer;  
   userLanguaje      Código del Lenguaje.          var=navigator.userLangu  
                                                   age;  
   platform          Plataforma de trabajo.        var=navigator.platform;  
   cpuClass          Tipo de micro.                var=navigator.cpuClass;  
   connectionSpee Velocidad de conexón.            var=navigator.connectio  
   d                                               nSpeed;

   EJEMPLO:

       &lt;html>  
         &lt;head>  
            &lt;script>  
              function informa()  
              {  
                 var v1;  
                 var nombre;  
                 var cpu;  
                 var sistema;

                                  (XLCG)

> Página 41 · Curso de JavaScript.pdf

JavaScript                     página 41 de 48

                 v1=window.open("","v","width=300  
height=150");  
                 v1.document.bgColor="gray";

                 nombre=navigator.appName;  
                 cpu=navigator.cpuClass;  
                 sistema=navigator.platform;

                 v1.document.writeln("Navegador: " +nombre);  
                 v1.document.writeln("Sistema: " +sistema);  
                 v1.document.write("Micro: " +cpu);  
            }  
         &lt;/script>  
       &lt;/head>

       &lt;body>  
          &lt;input type="button" value="Info."  
onClick=informa();>  
       &lt;/body>  
     &lt;/html>

          SCREEN:  
         Objeto por el cual podemos conocer la configuración y tipo de tarjeta  
   gráfica que tiene el usuario. Lo mismo que en el objeto anterior, no hay  
   posibilidad de modificar la configuración. Sus métodos más importantes  
   son:

    MÉTODO                  DESCRIPCIÓN                   SINTAXIS  
  height          Altura de la pantalla.           var=screen.height  
  width           Ancho de la pantalla.            var=screen.width  
  colorDepth      Bits por pixel, los colores en var=screen.colorD  
                  pantalla.                      epth

   EJEMPLO:

    &lt;html>  
      &lt;head>  
         &lt;script>  
           function resol()  
           {  
              var ancho=screen.width;  
              var alto=screen.height;

                                     (XLCG)

> Página 42 · Curso de JavaScript.pdf

JavaScript                           página 42 de 48

                    if(ancho&lt;1800 &amp;&amp; alto&lt;1600)  
                    {  
                      alert("Aumentar Resolución a 1800x1600");  
                      document.write("Aumente la Resolución");  
                    }  
               }  
            &lt;/script>  
          &lt;/head>

        &lt;body onLoad=resol();>  
        &lt;/body>  
      &lt;/html>

16. MÉTODOS PARA FECHA Y HORA  
     Métodos que nos van a permitir realizar una serie de operaciones o  
procedimientos utilizando fechas y horas. Lo primero que tendremos que hacer,  
construir un objeto Date, para que posteriormente podamos utilizar los  
métodos de fecha y hora.

     SINTAXIS DEL OBJETO:

             var nombre_objeto=new Date();

                       MÉTODOS DE FECHA Y HORA  
           MÉTODO                                   DESCRIPCIÓN  
  objeto.toGMTString()  
  ;  
  objeto.getDate();  
  objeto.getMonth()+1;  
  objeto.getYear();  
  objeto.getHours();  
  objeto.getMinutes();  
  objeto.getSeconds();  
  Todas estas funciones tienen su pareja que nos permite modificar sus valores. Su  
  sintaxis es la misma, solo que ahora comienzan por set. Por ejemplo  
  setMinutes(minutos) cambiará los minutos de la hora del sistema.

                                      (XLCG)

> Página 43 · Curso de JavaScript.pdf

JavaScript           página 43 de 48

   EJEMPLO 1:

       &lt;html>  
         &lt;head>  
            &lt;script>  
              function fecha()  
              {  
                 var obj_fecha=new Date();

                     var completo=obj_fecha.toGMTString();

                     var hora=obj_fecha.getHours();  
                     var minuto=obj_fecha.getMinutes();  
                     var segundo=obj_fecha.getSeconds();

                     var dia=obj_fecha.getDate();  
                     var mes=obj_fecha.getMonth()+1;  
                     var anis=obj_fecha.getYear();

                     alert(hora +":" +minuto +":" +segundo);  
                     alert(dia +"/" +mes +"/" +anis);  
                     alert(completo);  
                }  
             &lt;/script>  
           &lt;/head>

         &lt;body onLoad=fecha();>  
         &lt;/body>  
       &lt;/html>

   EJEMPLO 2: Creación de un reloj digital.

       &lt;html>  
          &lt;head>  
            &lt;script>  
               setTimeout("reloj()",100);  
               function reloj()  
               {  
                  var tiempo=new Date();  
                  var hora=tiempo.getHours();  
                  var minuto=tiempo.getMinutes();  
                  var segundo=tiempo.getSeconds();  
                  var  
textohora=hora+":"+minuto+":"+segundo;  
                  caja.value=textohora;  
                  setTimeout("reloj()",500);  
               }  
            &lt;/script>  
          &lt;/head>

                                 (XLCG)

> Página 44 · Curso de JavaScript.pdf

JavaScript                               página 44 de 48

            &lt;body>  
              &lt;input type="text" name="caja" size="10">  
            &lt;/body>  
          &lt;html>

17. MÉTODOS MATEMÁTICAS  
      Contiene los métodos para realizar cualquier tipo de operación  
matemática compleja. Solo nec esitamos llamar al método deseado utilizando el  
objeto Math (ya esta creado). Los métodos mas útiles son:

                        MÉTODOS MATEMÁTICOS  
               MÉTODO                              DESCRIPCIÓN  
  var=Math.sin(valor);                 Seno de un ángulo. Expresado en  
                                       radianes.  
  var=Math.cos(valor);                 Coseno de un ángulo. Expresado en  
                                       radianes.  
  var=Math.tan(valor);                 Tangente de un ángulo. Expresado en  
                                       radianes.  
  asin(),acos(),atan()                 Iguales a las anteriores pero devuelve  
                                       arcos.  
  var=Math.abs(valor);                 Valor absoluto (su positivo).  
  var=Math.log(valor);                 Logaritmo decimal de valor.  
  var=Math.max(val1,val2);             Devuelve el mayor de los dos.  
  var=Math.min(val1,val2);             Devuelve el menor de los dos.  
  var=Math.pow(base,expon);            Potencia de base  
  var=Math.sqrt(valor);                Raíz cuadrada del valor.  
  var=Math.round(valor);               Redondea un valor con decimales.  
  var=Math.random()*interv;            Número aleatorio entre 0 y el intervalo.

     EJEMPLO 1:

         &lt;html>  
           &lt;head>  
              &lt;script>  
                function opera(valor)  
                {  
                   var resultado;  
                   var num1=parseInt(cnum1.value);

                                   (XLCG)

> Página 45 · Curso de JavaScript.pdf

JavaScript                             página 45 de 48

                         var num2=parseInt(cnum2.value);

                         switch(valor)  
                         {  
                           case 1:  
                              resultado=Math.sqrt(Math.abs(num1));  
                              break;  
                           case 2:  
                              resultado=Math.pow(num1,num2);  
                              break;  
                           case 3:  
                              resultado=Math.max(num1,num2);  
                              break;  
                         }  
                         resul.value=resultado;  
                  }  
               &lt;/script>  
             &lt;/head>

          &lt;body>  
            NUM1:  
            &lt;input type="text" name="cnum1" size="5"  
value="0">  
            &lt;br>  
            NUM2:  
            &lt;input type="text" name="cnum2" size="5"  
value="0">  
            &lt;br>  
            &lt;br>  
             &lt;input type="button" value="Raiz"  
onClick=opera(1);>  
             &lt;input type="button" value="Potencia"  
onClick=opera(2);>  
             &lt;input type="button" value="Máximo"  
onClick=opera(3);>  
                 &lt;br>  
                 &lt;br>  
                 Resultado:&lt;input type="text" name="resul"  
size="17">  
          &lt;/body>  
        &lt;/html>

    EJEMPLO 2: Creamos números aleatorios entre 1 y 10 para luego intentar acertarlo.

         &lt;html>  
           &lt;head>  
              &lt;script>  
                var secreto;

                     function genera()

                                        (XLCG)

> Página 46 · Curso de JavaScript.pdf

JavaScript                       página 46 de 48

                   {  
                       secreto=Math.random()*10;  
                       secreto=Math.round(secreto);  
                       if(secreto==0)  
                         secreto=10;  
                   }

                  function juego()  
                  {  
                     var numero=parseInt(caja.value);  
                     if(numero==secreto)  
                     {  
                       alert("Muy bien.\n A por otro");  
                       genera();  
                     }  
                     else  
                     {  
                       if(numero&lt;secreto)  
                          alert("Es mayor");  
                       else  
                          alert("es menor");  
                     }  
                     caja.focus();  
                     caja.value="";  
                  }  
               &lt;/script>  
             &lt;/head>

             &lt;body onLoad=genera();>  
               NUMERO:&lt;input type="text" name="caja"  
size="3">  
             &lt;input type="button" value="Compara"  
onClick=juego();>  
            &lt;/body>  
          &lt;/html>

18. MÉTODOS PARA CADENAS  
     Métodos destinados a realizar operaciones con cadenas de texto. Al igual  
que las funciones matemáticas vamos a necesitar un objeto. En este caso el  
objeto puede ser una variable normal y corriente que va a contener texto o  
también podríamos construir un objeto String. En ambos casos se trabajará  
del mismo modo.

     SINTAXIS DEL OBJETO String:

            var nombre_objeto=new String();

                                   (XLCG)

> Página 47 · Curso de JavaScript.pdf

JavaScript                                 página 47 de 48

                MÉTODO                                    DESCRIPCIÓN  
  objeto/var.length;                          Devuelve la longitud de la cadena.  
  objeto/var.charAt(indice); Devuelve la letra que este en la  
                                posición del índice.  
  objeto/var.subString(ind1,ind Devuelve el texto comprendido entre  
  2);                           los índices.  
  objeto/var.indexof(letra); Devuelve el índice de la letra buscada.  
  objeto/var.replace(letr1,letr Reemplaza letr1 por letr2.  
  2);  
  objeto/var.toLowerCase();                   Transforma en minúsculas el texto del  
                                              objeto.  
  objeto/var.toUpperCase();                   Transforma en mayúsculas el texto del  
                                              objeto.

    EJEMPLO: Pedimos una contraseña de mínimo 4 letras, la pasamos a mayúsculas y  
            mostramos la primera letra. Si la contraseña no llega a 4 letras le avisamos del  
            mínimo de letras y volvemos a pedir.

       &lt;html>  
          &lt;head>  
            &lt;script>  
               function pasa()  
               {  
                  var contra=T.value;  
                  var nletras=contra.length;  
                  if(nletras&lt;4)  
                  {  
                    alert("Mínimo 4 letras");  
                    T.value="";  
                    nletras=0;  
                  }  
                  if(nletras!=0)  
                  {  
                    contra=contra.toUpperCase();  
                    alert("La primera es:  
"+contra.charAt(0));  
                  }  
               }  
            &lt;/script>  
          &lt;/head>  
          &lt;body>  
             &lt;input type="password" name="T" size="9"  
onBlur=pasa();>  
            &lt;/body>  
&lt;/html>

                                       (XLCG)

> Página 48 · Curso de JavaScript.pdf

JavaScript                                                                 página 48 de 48

INDICE

1. INTRODUCCIÓN ..................................................................................................................................................2  
2. NORMAS DEL CODIGO EN JAVASCRIPT ................................................................................................2  
3. USO DE FUNCIONES .........................................................................................................................................3  
4. LA VENTANA “ALERT”.......................................................................................................................................3  
5. PRIMER PROGRAMA .........................................................................................................................................4  
6. EVENTOS ................................................................................................................................................................5  
7. VARIABLES Y CONSTANTES .........................................................................................................................7  
   VARIABLES:............................................................................................................................................................7  
   CONSTANTES (“literales” ).................................................................................................................................9  
8. OPERADORES...................................................................................................................................................10  
   ASIGNACION (=) ................................................................................................................................................ 10  
   ARITMÉTICOS .................................................................................................................................................... 10  
   LÓGICOS Y RELACION ALES....................................................................................................................... 11  
9. INTRODUCCIÓN DE DATOS........................................................................................................................11  
   VENTANA PROMPT: ........................................................................................................................................12  
   CAJA DE TEXTO:............................................................................................................................................... 12  
10. SENTENCIAS DE CONTROL ..................................................................................................................... 13  
   IF-ELSE :................................................................................................................................................................. 13  
   SWITCH:................................................................................................................................................................ 15  
   WHILE: ...................................................................................................................................................................17  
   DO..WHILE: .......................................................................................................................................................... 17  
   FOR: ........................................................................................................................................................................17  
11. PASO DE PARÁMETROS A FUNCIONES............................................................................................ 21  
12. MATRICES (Arrays)........................................................................................................................................23  
13. CONTROLES .................................................................................................................................................... 24  
14. ANIMACIONES ................................................................................................................................................ 28  
15. OBJETOS PREDEFINIDOS ........................................................................................................................33  
   WINDOW: ..............................................................................................................................................................34  
   DOCUMENT:........................................................................................................................................................37  
   HISTORY:..............................................................................................................................................................39  
   NAVIGATOR: ....................................................................................................................................................... 40  
   SCREEN:............................................................................................................................................................... 41  
16. MÉTODOS PARA FECHA Y HORA .........................................................................................................42  
17. MÉTODOS MATEMÁTICAS ........................................................................................................................44  
18. MÉTODOS PARA CADENAS ..................................................................................................................... 46

                                                                                 (XLCG)
