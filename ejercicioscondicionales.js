// Condicional simple: if

// 13.1.- Escriu un programa que donat un número llegit amb prompt escrigui el missatge "el
// número llegit és negatiu" si el número és més petit que zero.
function exercici13_1() {
    let numero = parseInt(prompt("Introdueix un número:"));
    if (numero < 0) {
        console.log("El número llegit és negatiu");
    }
}

// 13.2.- Escriu un programa que donat un número llegit amb prompt, escrigui el missatge "el
// número llegit és parell" si el número es parell.
function exercici13_2() {
    let numero = parseInt(prompt("Introdueix un número:"));
    if (numero % 2 === 0) {
        console.log("El número llegit és parell");
    }
}

// 13.3.- Escriu un programa que, donat un número llegit amb prompt, escrigui "el número llegit
// és parell" si el número es parell, o "el número llegit és senar", si és senar. Fes servir un if
// per cada cas.
function exercici13_3() {
    let numero = parseInt(prompt("Introdueix un número:"));
    if (numero % 2 === 0) {
        console.log("El número llegit és parell");
    }
    if (numero % 2 !== 0) {
        console.log("El número llegit és senar");
    }
}

// 13.4.- Escriu un programa que, donat dos números llegits amb prompt, escrigui a la consola
// el més gran de tots dos. Pista: fes servir dos if un per comprovar si el primer número és més
// gran que el segon i l'altre per comprovar si el segon número és més gran que el primer.
function exercici13_4() {
    let numero1 = parseInt(prompt("Introdueix el primer número:"));
    let numero2 = parseInt(prompt("Introdueix el segon número:"));
    if (numero1 >= numero2) {
        console.log("El número més gran és: " + numero1);
    }
    if (numero2 > numero1) {
        console.log("El número més gran és: " + numero2);
    }
}

// 13.5.- Escriu un programa que, donat tres número llegits amb prompt, escrigui a la consola
// el més gran dels tres. Pista: fes servir tres if cadascun d'ells per comprovar si un dels
// números és el més gran.
function exercici13_5() {
    let numero1 = parseInt(prompt("Introdueix el primer número:"));
    let numero2 = parseInt(prompt("Introdueix el segon número:"));
    let numero3 = parseInt(prompt("Introdueix el tercer número:"));
    if (numero1 >= numero2 && numero1 >= numero3) {
        console.log("El número més gran és: " + numero1);
    }
    if (numero2 > numero1 && numero2 >= numero3) {
        console.log("El número més gran és: " + numero2);
    }
    if (numero3 > numero1 && numero3 > numero2) {
        console.log("El número més gran és: " + numero3);
    }
}

// 13.6.- Fent servir només if, escriure un programa que donat amb prompt un número de mes,
// entre 1 i 12, escrigui per pantalla el nom del mes que correspon.
function exercici13_6() {
    let mes = parseInt(prompt("Introdueix el número del mes (1-12):"));
    if (mes === 1) { console.log("El mes és: Gener"); }
    if (mes === 2) { console.log("El mes és: Febrer"); }
    if (mes === 3) { console.log("El mes és: Març"); }
    if (mes === 4) { console.log("El mes és: Abril"); }
    if (mes === 5) { console.log("El mes és: Maig"); }
    if (mes === 6) { console.log("El mes és: Juny"); }
    if (mes === 7) { console.log("El mes és: Juliol"); }
    if (mes === 8) { console.log("El mes és: Agost"); }
    if (mes === 9) { console.log("El mes és: Setembre"); }
    if (mes === 10) { console.log("El mes és: Octubre"); }
    if (mes === 11) { console.log("El mes és: Novembre"); }
    if (mes === 12) { console.log("El mes és: Desembre"); }
    if (mes < 1 || mes > 12 || isNaN(mes)) { console.log("Número de mes no vàlid"); }
}

// 13.7.- Escriu un programa que, donat dos números llegits amb prompt, escrigui a la consola
// el resultat de restar al nombre més gran el nombre més petit.
function exercici13_7() {
    let numero1 = parseInt(prompt("Introdueix el primer número:"));
    let numero2 = parseInt(prompt("Introdueix el segon número:"));
    if (numero1 >= numero2) {
        console.log("La resta és: " + (numero1 - numero2));
    }
    if (numero2 > numero1) {
        console.log("La resta és: " + (numero2 - numero1));
    }
}

// Condicional doble: if - else

// 14.1.- Escriu un programa que, donat un número llegit amb prompt, escrigui el missatge "el
// número llegit és negatiu" si el número és més petit que zero i escrigui el missatge "el
// número llegit és positiu" en cas contrari.
function exercici14_1() {
    let numero = parseInt(prompt("Introdueix un número:"));
    if (numero < 0) {
        console.log("El número llegit és negatiu");
    } else {
        console.log("El número llegit és positiu");
    }
}

// 14.2.- Escriu un programa que donat un número llegit amb prompt, escrigui el missatge "el
// número llegit és parell" si el número es parell i "el número llegit es senar" en cas contrari.
function exercici14_2() {
    let numero = parseInt(prompt("Introdueix un número:"));
    if (numero % 2 === 0) {
        console.log("El número llegit és parell");
    } else {
        console.log("El número llegit és senar");
    }
}

// 14.3.- Escriu un programa que, donat dos números llegits amb prompt, escrigui a la consola
// quin és el més gran. Només pots fer servir una instrucció if-else.
function exercici14_3() {
    let numero1 = parseInt(prompt("Introdueix el primer número:"));
    let numero2 = parseInt(prompt("Introdueix el segon número:"));
    if (numero1 > numero2) {
        console.log("El número més gran és: " + numero1);
    } else {
        console.log("El número més gran és: " + numero2);
    }
}

// 14.4.- Escriu un programa que, donat tres números llegits amb prompt, escrigui a la consola
// quin és el més gran. Només pots fer servir una instrucció if-else.
function exercici14_4() {
    let numero1 = parseInt(prompt("Introdueix el primer número:"));
    let numero2 = parseInt(prompt("Introdueix el segon número:"));
    let numero3 = parseInt(prompt("Introdueix el tercer número:"));
    if (numero1 >= numero2 && numero1 >= numero3) {
        console.log("El número més gran és: " + numero1);
    } else {
        console.log("El número més gran és: " + Math.max(numero2, numero3));
    }
}

// 14.5.- Escriu un programa que, donats tres números llegits amb prompt, escrigui a la
// consola els tres números ordenats.
function exercici14_5() {
    let a = parseInt(prompt("Introdueix el primer número:"));
    let b = parseInt(prompt("Introdueix el segon número:"));
    let c = parseInt(prompt("Introdueix el tercer número:"));
    let aux;
    if (a > b) {
        aux = a; a = b; b = aux;
    }
    if (b > c) {
        aux = b; b = c; c = aux;
    }
    if (a > b) {
        aux = a; a = b; b = aux;
    }
    console.log("Números ordenats: " + a + ", " + b + ", " + c);
}

// 14.6.- En un control d'alcoholèmia necessiten un programa que els hi digui si una persona
// pot conduir o no. El programa demanarà dues dades: Si la persona té carnet de conduir i el
// valor que ha sortit a la prova d'alcoholèmia. El programa ha de respondre que sí pot conduir
// si té carnet de conduir i la prova d'alcoholèmia ha donat un valor inferior a 0.25
function exercici14_6() {
    let carnet = prompt("Tens carnet de conduir? (si/no)").toLowerCase();
    let alcohol = parseFloat(prompt("Quin és el valor de la prova d'alcoholèmia?"));
    if (carnet === "si" && alcohol < 0.25) {
        console.log("Sí, pot conduir");
    } else {
        console.log("No pot conduir");
    }
}

// 14.8.- Escriu un programa que simuli la compra a una web. L'usuari haurà d'introduir una
// quantitat (el que cal pagar) per teclat fent servir la instrucció prompt. En cas que la quantitat
// sigui 30€ o més, es mostrarà a la consola un missatge indicant que el cost total és de 30€
// donat que el transport és gratis. En cas que la quantitat sigui inferior a 30€, es mostrarà un
// missatge dient el preu total que consistirà en l'introduït més 4.95€ en concepte de cost d'enviament.
function exercici14_8() {
    let quantitat = parseFloat(prompt("Introdueix la quantitat a pagar:"));
    if (quantitat >= 30) {
        console.log("El cost total és de " + quantitat.toFixed(2) + "€ (el transport és gratis)");
    } else {
        console.log("El cost total és de " + (quantitat + 4.95).toFixed(2) + "€ (inclou 4.95€ d'enviament)");
    }
}

// 14.9.- Un usuari va a una gelateria i per calcular el cost del seu gelat té un ordinador on
// posa dues dades:
// 1. Si vol un conus (c) o una terrina (t). El conus té un cost base de 3.45 i la terrina de 3.95
// 2. Quin d'aquests sabors vol:
//    1. Vainilla o Xocolata. No cal afegir res
//    2. Turró, Menta o Oreo. Caldrà afegir 0.5 al preu final.
//    3. Crema, Gerds o Ametlles. Caldrà afegir 1 al preu final.
// Si l'usuari posa alguna dada malament, el missatge que es posarà a la consola serà "Error
// dades mal introduïdes". Si totes les dades són correctes, escriurà el preu final.
function exercici14_9() {
    let tipus = prompt("Vols un conus (c) o una terrina (t)?").toLowerCase();
    let sabor = prompt("Quin sabor vols? (vainilla, xocolata, turró, menta, oreo, crema, gerds, ametlles)").toLowerCase();
    let preu = 0;
    let correcte = true;

    if (tipus === "c") {
        preu = 3.45;
    } else if (tipus === "t") {
        preu = 3.95;
    } else {
        correcte = false;
    }

    if (sabor === "vainilla" || sabor === "xocolata") {
        preu = preu + 0;
    } else if (sabor === "turró" || sabor === "turro" || sabor === "menta" || sabor === "oreo") {
        preu = preu + 0.5;
    } else if (sabor === "crema" || sabor === "gerds" || sabor === "ametlles") {
        preu = preu + 1;
    } else {
        correcte = false;
    }

    if (correcte) {
        console.log("El preu final és: " + preu.toFixed(2) + "€");
    } else {
        console.log("Error dades mal introduïdes");
    }
}
