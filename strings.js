//1
const variable1= 'boca el que nunca se fue a la B';

function convertir(variable1){
    const mayuscula = variable1.toUpperCase();
    return console.log("letras mayuscula " + mayuscula);
}
convertir(variable1);

//2
var variable2 = 'Aguante Paredes';

function caracter5(variable2){
    var recortar = variable2.substring(0, 5); //corta del 01 en adelante.
    return console.log("recortar " + recortar);
}
caracter5(variable2);

//3
var variable3= 'Nacho y Lara amigos';

function caracter3(variable3){
    var recortar_final = variable3.substring(16, 19); //corta desde el 16 en adelante. 
    return console.log("recortar " + recortar_final);
}
caracter3(variable3);

//4
var variable4= 'campeones en tu cara nob 02/06/74';

function convertir_1(variable4){
    var mayuscula_1 = variable4.substring(0,1).toUpperCase(); //recorta la primera letra y la hace mayuscula
    var mayuscula_2 = variable4.substring(1).toLowerCase(); //recorta desde la segunda letra en adelante y las hace minuscula
    var suma2=mayuscula_1 + mayuscula_2;
    return console.log("letras mayuscula " + suma2);
}
convertir_1(variable4);

//5
var variable5= 'Ingenieria en sistemas';
function convertir_2(variable5){
    var espacio_blanco=variable5.indexOf(" "); //busca el espacio en blanco y devuelve su posicion
    return console.log("espacio en blanco " + espacio_blanco);
}
convertir_2(variable5);

//6
var variable6 = "estudiando javaScript";

function convertir_3(texto) {

    var espacio = texto.indexOf(" ");

    var palabra1 =
        texto.substring(0,1).toUpperCase() +
        texto.substring(1, espacio).toLowerCase();

    var palabra2 =
        texto.substring(11,12).toUpperCase() +
        texto.substring(12).toLowerCase();

    var total = palabra1 + " " + palabra2;

    console.log(total);
}

convertir_3(variable6);