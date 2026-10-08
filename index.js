// 1.- Crear variable de nombre arrayVacio cuyo valor sea un array vacío

let arrayVacio = [];

console.log(arrayVacio);

// 2.- Crear variable de nombre arrayNumeros declarada con un array de números del 0 al 9 (0, 1, 2...)

let arrayNumeros = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

console.log(arrayNumeros);

// 3.- Crear variable de nombre arrayNumerosPares declarada con un array con los números pares del 0 al 9 (considerando al 0 par)

let arrayNumerosPares = [0, 2, 4, 6, 8];

console.log(arrayNumerosPares);

// 4.- Crear variable de nombre arrayBidimensional declarada con valor array [[0, 1, 2], ['a', 'b', 'c']]

let arrayBidimensional = [[0, 1, 2], ['a', 'b', 'c']];

console.log(arrayBidimensional);

// 5.- Crea la función suma que acepte como argumento dos números y devuelva el resultado de su suma

function suma(a, b) {
    return a + b;
}

console.log("Suma: " + suma(5, 3));

// 6.- Crea la función potenciacion que acepte como argumento dos números y devuelva el resultado de elevar el primero(a) al segundo(b) (a^b)

function potenciacion(a, b) {
    return Math.pow(a, b);
}

console.log("Potenciación: " + potenciacion(2, 3));

// 7.- Crea la función separarPalabras que acepte como argumento un string y devuelva un array de palabras 'hola mundo' => [hola, mundo]

function separarPalabras(str) {
    return str.split(' ');
}

console.log(separarPalabras("hola mundo"));

// 8.- Crea la función repetirString que acepte como argumento un string y un número y devuelva un string que sea el resultado de concatenar el primer string el número dado de veces

function repetirString(str, num) {
    let resultado = '';
    for (let i = 0; i < num; i++) {
        resultado += str;
    }
    return resultado;
}

console.log(repetirString("hola", 3));

// 9.- Crea la función esPrimo que acepte como argumento un número y devuelva true si es primo y false si no lo es

function esPrimo(num) {
    if (num <= 1) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

console.log("Es primo: " + esPrimo(7));

// 10.- Crear la función ordenarArray que acepta como argumento un array de números y devuelva un array ordenado de menor a mayor

function ordenarArray(array) {
    return array.sort((a, b) => a - b);
}   

const arrayDesordenado = [5, 2, 9, 1, 5, 6];
console.log("Array ordenado: " + ordenarArray(arrayDesordenado));

// 11.- Crear la función obtenerPares que acepta como argumento un array de números y devuelva un array con los elementos pares

function obtenerPares(array) {
    return array.filter(num => num % 2 === 0);
}

const arrayNumeros2 = [1, 2, 3, 4, 5, 6];
console.log("Elementos pares: " + obtenerPares(arrayNumeros2));

// 12.- Crear la función pintarArray que acepte como argumento un array y devuelva una cadena de texto Array entrada: [0, 1, 2] String salida: '[0, 1, 2]'

function pintarArray(array) {
    let resultado = '[';
    for (let i = 0; i < array.length; i++) {
        resultado += array[i];
        if (i < array.length - 1) {
            resultado += ', ';
        }
    }
    resultado += ']';
    return resultado;
}

const arrayEjemplo = [0, 1, 2];
console.log("Array pintado: " + pintarArray(arrayEjemplo));

// 13.- Crear la función arrayMapi que acepte como argumento un Array y una función y devuelva un array en el que se haya aplicado la función a cada elemento del array

function arrayMapi(array, func) {
    let resultado = [];
    for (let i = 0; i < array.length; i++) {
        resultado.push(func(array[i]));
    }
    return resultado;
}   

const arrayEjemplo2 = [1, 2, 3, 4];

function duplicar(num) {
    return num * 2;
}

console.log("Array mapeado: " + arrayMapi(arrayEjemplo2, duplicar));

// 14.- Crear la función eliminarDuplicados que acepte como argumento un array y devuelva un array en el que se hayan eliminado los duplicados

function eliminarDuplicados(array) {
    let resultado = [];
    for (let i = 0; i < array.length; i++) {
        if (!resultado.includes(array[i])) {
            resultado.push(array[i]);
        }
    }
    return resultado;
}   

const arrayConDuplicados = [1, 2, 3, 2, 4, 1, 5];
console.log("Array sin duplicados: " + eliminarDuplicados(arrayConDuplicados));

// 15.- Crear variable de nombre arrayNumerosNeg declarada con un array de números del 0 al -9 (0, -1, -2...)

let arrayNumerosNeg = [0, -1, -2, -3, -4, -5, -6, -7, -8, -9];

console.log(arrayNumerosNeg);

// 16.- Crear variable de nombre holaMundo declarada con valor array con las palabras 'Hola' y 'Mundo'

let holaMundo = ['Hola', 'Mundo'];

console.log(holaMundo);

// 17.- Crear variable de nombre loGuardoTodo declarada con valor array con valores 'hola', 'que', 23, 42.33 y 'tal'

let loGuardoTodo = ['hola', 'que', 23, 42.33, 'tal'];

console.log(loGuardoTodo);

// 18.- Crear variable de nombre arrayDeArrays declarada con valor array: [[756, 'nombre'], [225, 'apellido'], [298, 'direccion']]

let arrayDeArrays = [[756, 'nombre'], [225, 'apellido'], [298, 'direccion']];

console.log(arrayDeArrays);

// 19.- Crea la función multiplicacion que acepte como argumento dos números y devuelva el resultado de su multiplicación

function multiplicacion(a, b) {
    return a * b;
}

console.log("Multiplicación: " + multiplicacion(5, 3));

// 20.- Crea la función division que acepte como argumento dos números y devuelva el resultado de su division

function division(a, b) {
    if (b === 0) {
        throw new Error("No se puede dividir por cero");
    }
    return a / b;
}

console.log("División: " + division(15, 3));

// 21.- Crea la función esPar que acepte como argumento un número y devuelva true si es par y false si es impar

function esPar(num) {
    return num % 2 === 0;
}

console.log("Es par: " + esPar(4));

// 22.- Crea el array arrayFunciones que tenga como valor las funciones: suma, resta y multiplicación (todas aceptan 2 números como argumento y devuelve el resultado de su operación)
function resta(a, b) {
    return a - b;
}

const arrayFunciones = [suma, resta, multiplicacion];

console.log("Array de funciones: " + arrayFunciones.map(func => func.name));

// 23.- Crear la función ordenarArray2 que acepta como argumento un array de números y devuelva un array ordenado de mayor a menor

function ordenarArray2(array) {
    return array.sort((a, b) => b - a);
}

const arrayDesordenado2 = [5, 2, 9, 1, 5, 6];
console.log("Array ordenado de mayor a menor: " + ordenarArray2(arrayDesordenado2));

// 24.- Crear la función obtenerImpares que acepta como argumento un array de números y devuelva un array con los elementos impares

function obtenerImpares(array) {
    return array.filter(num => num % 2 !== 0);
}

const arrayNumeros3 = [1, 2, 3, 4, 5, 6];
console.log("Elementos impares: " + obtenerImpares(arrayNumeros3));

// 25.- Crear la función sumarArray que acepte como argumento un array numérico y devuelva la suma de los números en el array Array: [1, 2, 3] resultado: 6

function sumarArray(array) {
    return array.reduce((acc, curr) => acc + curr, 0);
}

const arrayParaSumar = [1, 2, 3];
console.log("Suma del array: " + sumarArray(arrayParaSumar));

// 26.- Crear la función multiplicarArray que acepte como argumento un array numérico y devuelva la multiplicación de los números en el array Array: [2, 3, 4] resultado: 24

function multiplicarArray(array) {
    return array.reduce((acc, curr) => acc * curr, 1);
}

const arrayParaMultiplicar = [2, 3, 4];
console.log("Multiplicación del array: " + multiplicarArray(arrayParaMultiplicar));