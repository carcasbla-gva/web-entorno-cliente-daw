---
title: "PRACTICA1 TYPESCRIPT DIURNO"
topic: 5
type: "practice"
description: "Transcripción de PRACTICA1 TYPESCRIPT DIURNO; cotejo visual pendiente."
order: 1
sources:
  - "Typescript/Practica/PRACTICA1-TYPESCRIPT-DIURNO.pdf"
source: "Typescript/Practica/PRACTICA1-TYPESCRIPT-DIURNO.pdf"
sourcePages: 4
extractedPages: 4
conversionStatus: "text-extracted-review-required"
---

# PRACTICA1 TYPESCRIPT DIURNO

> Fuente: `Typescript/Practica/PRACTICA1-TYPESCRIPT-DIURNO.pdf` · 4 páginas; 4 con texto extraíble. Transcripción automática pendiente de cotejo visual.

> Página 1 · PRACTICA1-TYPESCRIPT-DIURNO.pdf

DESARROLLO WEB EN ENTORNO  
         CLIENTE

       BLOQUE 4  
      PRACTICA 1

     INTRODUCCIÓN  
           A  
       TYPESCRIPT

                            Página 1 de 4

> Página 2 · PRACTICA1-TYPESCRIPT-DIURNO.pdf

INTRODUCCIÓN

En este bloque vamos a ver TYPESCRIPT, un lenguaje de programación libre y de código  
abierto creado por Microsoft. Es un superset* de JAVASCRIPT, que esencialmente añade tipos  
estáticos y objetos basados en clases para trabajar en grandes aplicaciones y que puede ser  
usado en el lado del cliente o del servidor (Node.js)

¿Por qué nos interesa aprender TYPESCRIPT? Entre otras cosas porque es el lenguaje base  
utilizado por ANGULAR a partir de la versión 2, que es el framework que vamos a ver en el  
bloque siguiente. Entonces os podréis preguntar para que sirve JAVASCRIPT, la respuesta es  
que JAVASCRIPT es la base, todo lo que se compile o “transpile”** que sería la palabra  
correcta en TYPESCRIPT, se convierte internamente en JAVASCRIPT, que es el lenguaje  
estándar que conocen los navegadores actuales, concretamente la versión ECMAScript 5.

Para empezar a trabajar con TYPESCRIPT en primer lugar tenemos que instalar el Node.js y  
en segundo lugar instalar el lenguaje con la herramienta npm, el comando de instalación sería:

npm install –g typescript

Si quieres comprobar la versión de TYPESCRIPT que tienes instalada puedes hacer:

tsc –v

Una vez instalado ya puedes ejecutar el fichero que habrás creado con extensión ts con el  
comando:

tsc nombrefichero.ts

El editor aconsejado para trabajar con TYPESCRIPT es el Visual Studio o Visual Sudio  
Code(otros editores tienen plugins para instalarse y que funcione también con este lenguaje).

Esto es básicamente lo que tenéis que saber para poder empezar a trabajar con TYPESCRIPT,  
este bloque es una introducción al lenguaje para que podáis entender un poco más ANGULAR  
que veremos posteriormente.

                                                                                 Página 2 de 4

> Página 3 · PRACTICA1-TYPESCRIPT-DIURNO.pdf

Os adjunto dos ficheros en la parte de teoría, el primer fichero tiene conceptos generales que  
creo que es interesante que sepáis y el segundo fichero tiene enlaces para entender este  
lenguaje.

*Superset, superlenguaje o superconjunto, se trata de un lenguaje escrito sobre otro lenguaje para ampliar  
las características del lenguaje original. En este caso Typescript amplía Javascript con una nueva sintaxis  
que añade, entre otras cosas, el tipado estático opcional, genéricos, decoradores y elementos  
de POO como interfaces o property accessors.

**Transpilar es generar a partir de código en un lenguaje código en otro lenguaje. Es decir, un programa  
produce otro programa en otro lenguaje cuyo comportamiento es el mismo que el original.

** https://www.youtube.com/watch?v=Jx8c-jrqttU

PRACTICA 1- TYPESCRIPT

Debéis realizar los siguientes ejercicios en esta práctica y enviarlos en el formato indicado.

   1. Introducir 5 números. Calcular la suma de todos ellos. Decir cuántos de ellos son  
      mayores de 100.

   2. Introducir el precio de un articulo. Calcular el iva y el precio total(con el iva incluido) que  
      debe salir redondeado a dos decimales. Utilizar una función.

   3. Introducir dos números en dos campos de texto. Calcular la suma de ambos números y  
      mostrar el resultado en un campo de texto de crearás dinámicamente.

   4. Crear una clase alumno que muestre en pantalla los datos siguientes:

   Nombre=”Pedro López”, Edad=18, Curso=1CFSJ

   5 Crea otra clase que se llame curso que implemente utilizando la clase anteriormente

    el nombre del curso:

    Curso= “Primer curso de grado superior de DAW”

   Muestra mediante un alert la siguiente pantalla:

       Mi nombre es Pedro López

       Tengo 18 años

       Estoy en 1CFSJ Primer curso de grado superior de DAW

                                                                                             Página 3 de 4

> Página 4 · PRACTICA1-TYPESCRIPT-DIURNO.pdf

MATERIALES  
      Editor de textos sin formato(Notepad++,Gedit…) o cualquier editor que tengas instalado  
       para que funcione correctamente en TYPESCRIPT

      Páginas de referencia dadas en la parte de Teoría

CRITERIOS DE EVALUACIÓN  
La práctica se evaluará como: “satisfactoria” o ”no satisfactoria”.

FORMATO DE ENTREGA  
En formato electrónico en fichero comprimido, con el nombre del alumno, según el ejemplo:

Apellido1_nombre_bloq4prac1.zip

                                                                                 Página 4 de 4
