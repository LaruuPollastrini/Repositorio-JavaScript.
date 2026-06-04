
var nro1 = 10;
var nro2 = 20;
var suma_resultado = 0;

function suma (nro1 , nro2){
    suma_resultado= nro1 + nro2;
    return console.log(suma_resultado);
}

suma(nro1,nro2);


//2

var string1= 'Lara';
var string2 =' termina esto';
var string_resultado=0;

function oraciones(string1, string2){
    string_resultado= string1 + string2;
    return console.log (string_resultado);
}

oraciones(string1, string2);

//3
//Crear dos variables de tipo String y sumar el largo de cada variable (cantidad deletras del string) guardando el resultado de la suma en una 3er variable (utilizarlength)

const texto1 = 'Boca';
const texto2= ' el unico grande';
const totalletras=texto1.length + texto2.length;

console.log("total de letras es " + totalletras);
