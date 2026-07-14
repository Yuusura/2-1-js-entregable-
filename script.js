// El objetivo de esta práctica es utilizar los conocimientos que has adquirido para resolver los siguientes ejercicios:

/* Escribe una función llamada 'calcularMedia' que tome un array de números como parámetro y calcule la media de los números. La función debe devolver la media. Imprime el resultado en consola.*/
function calcularMedia(arrayDeNumeros) {
  let sumaNumeros = arrayDeNumeros.reduce((acc, num) => acc + num, 0);
  let numerosTotales = arrayDeNumeros.length;
  return sumaNumeros / numerosTotales;
}
const numeros = [3, 5, 9, 8, 10];
console.log(calcularMedia(numeros));

// Escribe un programa que calcule la suma de los números pares del 1 al 100 y la imprima en la consola.
let numerosPares = 0;
for (let numero = 1; numero <= 100; numero++) {
  if (numero % 2 === 0) {
    numerosPares += numero;
  }
}
console.log(numerosPares);

/* Escribe una función que tome un string como parámetro y devuelva un nuevo string que sea la versión invertida del string original (si el parámetro es 'The Bridge', debe devolver 'egdirB ehT')*/
let versionNormal = 'The Bridge';

function versionInvertida(palabra) {
  let inversa = '';
  for (let i = palabra.length - 1; i >= 0; i--) {
    inversa += palabra[i];
  }
  console.log(inversa);
}

versionInvertida(versionNormal);

// Declara una variable de tipo string y cuenta cuantas veces aparece la letra "a" en el string.
let palabra = 'Programar';
let letrasA = 0;

for (let i = 0; i < palabra.length; i++) {
  if (palabra[i] === 'a') {
    letrasA = letrasA + 1;
  }
}
console.log(letrasA);

/* Asigna a una variable con nombre "names" un array de al menos 5 nombres. Crea una función llamada "findLongestName" que encuentre y devuelva el nombre más largo del array.*/
const names = ['Pablo', 'Patricia', 'Penélope', 'Paco', 'Prudencio'];
let nombreMasLargo = '';

function findLongestName(listaNombres) {
  for (let i = 0; i < listaNombres.length; i++) {
    if (listaNombres[i].length > nombreMasLargo.length) {
      nombreMasLargo = listaNombres[i];
    }
  }
  return nombreMasLargo;
}

console.log(findLongestName(names));

// Declara un array de 10 números y realiza lo siguiente:
const arrNumeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Añade un nuevo número al principio del array.
arrNumeros.unshift(0);
console.log(arrNumeros);

// Imprime por consola la longitud del array.
console.log(arrNumeros.length);

// Invierte el orden de los elementos en el array.
console.log(arrNumeros.reverse());

// Declara un array de 10 frutas y realiza lo siguiente:
const frutas = [
  'manzana',
  'pera',
  'piña',
  'melocotón',
  'mango',
  'melón',
  'cereza',
  'sandía',
  'plátano',
  'albaricoque',
];

// Ordena las frutas en orden alfabético.
console.log(frutas.sort());

// Crea un nuevo array que contenga solo las frutas que tengan exactamente 4 caracteres.
const nuevArr = frutas.filter((fruta) => {
  return fruta.length === 4;
});

console.log(nuevArr);

// Concatena todas las frutas en una sola cadena separadas por comas.
console.log(frutas.join());
