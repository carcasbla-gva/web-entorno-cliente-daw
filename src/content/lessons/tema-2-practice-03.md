---
title: "AVANZADO PRACTICA2 JAVASCRIPT DIURNO 1415"
topic: 2
type: "practice"
description: "Transcripción de AVANZADO PRACTICA2 JAVASCRIPT DIURNO 1415; cotejo visual pendiente."
order: 3
sources:
  - "JavaScript/Practicas/AVANZADO-PRACTICA2-JAVASCRIPT-DIURNO-1415.pdf"
source: "JavaScript/Practicas/AVANZADO-PRACTICA2-JAVASCRIPT-DIURNO-1415.pdf"
sourcePages: 3
extractedPages: 3
conversionStatus: "text-extracted-review-required"
---

# AVANZADO PRACTICA2 JAVASCRIPT DIURNO 1415

> Fuente: `JavaScript/Practicas/AVANZADO-PRACTICA2-JAVASCRIPT-DIURNO-1415.pdf` · 3 páginas; 3 con texto extraíble. Transcripción automática pendiente de cotejo visual.

> Página 1 · AVANZADO-PRACTICA2-JAVASCRIPT-DIURNO-1415.pdf

DESARROLLO WEB EN ENTORNO  
         CLIENTE

         ANEXO  
       PRACTICA 2

       JAVASCRIPT  
 PROGRAMACIÓN AVANZADA

                            Página 1 de 3

> Página 2 · AVANZADO-PRACTICA2-JAVASCRIPT-DIURNO-1415.pdf

INTRODUCCIÓN  
Con este anexo completamos lo que no hemos visto hasta ahora en programación avanzada.  
Realizaremos ejercicios básicos con eventos de JavaScript y con la clase Math , también  
veremos cómo utilizar las funciones de tiempo, el operador condicional ? y la función eval.

Funciones de Intervalo de Tiempo

Las funciones setTimeout y setInterval se utilizan para ejecutar un proceso después de un  
intervalo de tiempo que se indicará en milisegundos. La diferencia entre ambas funciones es  
que setTimeout sólo se ejecuta una vez mientras que setInterval continua ejecutándose  
repetidamente después de que pasan los milisegundos que le indiquemos. Ambas funciones se  
pueden cancelar con clearTimeout y clearInterval.  
Ejemplos interesantes con estas funciones además de otros para usar en JavaScript podéis  
encontrarlos en el siguiente enlace:

http://recursostic.educacion.es/observatorio/web/ca/software/programacion/490-lorena-arranz

El operador condicional ?

Se utiliza para reemplazar la instrucción if en JavaScript y escribir un código más abreviado.

Ejemplo:

        If (num1>num2)  
       {  
          numayor=num1;  
       }  
       else  
      {  
          numayor=num2 ;  
      }

Utilizando el operador ? el código sería el siguiente:

     num1>num2 ? numayor=num1 : numayor=num2;

Primero se evalúa la condición que num1 sea mayor que num2. Si se cumple entonces  
numayor es igual a num1 y en caso contrario numayor es igual a num2.

La función eval

Es una función que veréis que se utiliza algunas veces en ejemplos, foros, etc. y que también  
existe en otros lenguajes de programación.  
Es una función singular que a veces se usa inadecuadamente aunque otras veces si se utiliza  
convenientemente puede resultarnos de gran ayuda.  
Esta función coge una cadena que convierte en código válido y después la ejecuta.

Para mayor referencia, consulta el siguiente enlace:

http://es.wikipedia.org/wiki/Eval  
                                                                                    Página 2 de 3

> Página 3 · AVANZADO-PRACTICA2-JAVASCRIPT-DIURNO-1415.pdf

Ejercicios:

1.- Crea una página web que contenga un hipervínculo. Cada vez que el ratón pase por encima  
del enlace debe salir un alert avisándonos que estamos encima de un hipervínculo.

2.- Crea un formulario básico con el campo dni y el botón enviar. Si el usuario deja el campo  
dni vacio saldrá un alert con un mensaje indicándonos que el campo no tiene datos al pulsar el  
botón de enviar.

3.- Crear un caja de texto con un valor inicial de 0, y dos botones : Sumar e Inicializar. Cada  
vez que pinchemos sobre el botón Sumar se irá incrementando el valor del campo de 10 en 10,  
si pinchamos sobre el botón Inicializar el valor del campo pasará a ser 0.

4.- Introduce un número del 1 al 10. Genera un número aleatoriamente, si el número  
introducido en igual al generado que salga un mensaje felicitándonos y si no es así nos debe  
avisar que hemos fallado.

5.- Crea un documento que al cargarse nos muestre un mensaje de Bienvenida. Pasados 20  
segundos nos debe abrir otro nuevo documento.

6.- Partiendo de la cadena de texto: cadena=”2+2”, utilizando la función eval ejecuta la cadena  
para nos muestre la suma.

MATERIALES  
   • Editor de textos sin formato(Notepad++,Gedit…)  
   • Artículos de internet vistos en el tema.

CRITERIOS DE EVALUACIÓN  
La práctica se evaluará como: “satisfactoria” o ”no satisfactoria”.

FORMATO DE ENTREGA  
En formato electrónico en fichero comprimido, con el nombre del alumno, según el ejemplo:

                 Apellido1_nombre_anexoprac2.zip

                                                                                  Página 3 de 3
