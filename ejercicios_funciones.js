// Exercici 3.1
// Escriu un script que contingui una funció a la qual se li passa com a paràmetre un nombre enter
// i retorna com a resultat una cadena de text que indica si el número és parell o imparell.
// Mostra per pantalla el resultat retornat per la funció.
function comprovarParellImparell(num) {
    if (num % 2 === 0) {
        return "El número " + num + " és parell.";
    } else {
        return "El número " + num + " és imparell.";
    }
}
function exercici3_1() {
    let numero = parseInt(prompt("Introdueix un número enter:"));
    alert(comprovarParellImparell(numero));
}

// Exercici 3.2
// Escriu un script que comprovi si un any donat és de traspàs. Un any és de traspàs si és múltiple
// de 4, excloent els que siguin múltiples de 100, però no els que siguin múltiples de 400. Per
// exemple, l'any 1900 no va ser de traspàs, el 2000 sí i el 2100 no ho és.
function comprovarAnyTraspas(any) {
    if ((any % 4 === 0 && any % 100 !== 0) || any % 400 === 0) {
        return "L'any " + any + " és de traspàs.";
    } else {
        return "L'any " + any + " no és de traspàs.";
    }
}
function exercici3_2() {
    let any = parseInt(prompt("Introdueix un any:"));
    alert(comprovarAnyTraspas(any));
}

// Exercici 3.3
// Feu un script que inclogui una funció que, donat un enter N, retorni ∑ (1 / n²) per a 0 < n ≤ N.
function calcularSuma(N) {
    let suma = 0;
    for (let n = 1; n <= N; n++) {
        suma += 1 / (n * n);
    }
    return suma;
}
function exercici3_3() {
    let N = parseInt(prompt("Introdueix un enter N:"));
    alert("La suma és: " + calcularSuma(N));
}

// Exercici 3.4
// Feu una funció que calculi la nota final d'un alumne. L'script ha de rebre per teclat el següent:
// Nota final d'avaluació continuada, Nota de pràctiques i Nota d'examen, i es mostrarà per pantalla
// la nota final en base a les fórmules donades.
// Si la nota d'avaluació continuada és més gran o igual que 5:
//     NOTA_FINAL = 0,2 * NOTA_AC + 0,4 * NOTA_PRACT + 0,4 * NOTA_EXAMEN
// Si la nota d'avaluació continuada és menor que 5:
//     NOTA_FINAL = 0,4 * NOTA_PRACT + 0,6 * NOTA_EXAMEN
// La funció ha de retornar una cadena que contingui el valor numèric de la nota final obtinguda per
// l'alumne, seguit de la nota però en format lletra:
// Si la nota final és menor que 5 tindrà una D.
// Si la nota final és major o igual que 5 i menor que 6,5 tindrà una C.
// Si la nota final és major o igual que 6,5 i menor que 8 tindrà una B.
// Si la nota final és major o igual que 8 i menor que 10 tindrà una A.
// I si la nota final és un 10 tindrà una H.
// Important: Totes tres notes seran valors numèrics, i podem suposar que sempre tindrem els tres
// valors i seran més grans o iguals que 0.
function calcularNotaFinal(notaAC, notaPract, notaExamen) {
    let notaFinal;
    if (notaAC >= 5) {
        notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;
    } else {
        notaFinal = 0.4 * notaPract + 0.6 * notaExamen;
    }

    let notaLletra;
    if (notaFinal < 5) {
        notaLletra = "D";
    } else if (notaFinal < 6.5) {
        notaLletra = "C";
    } else if (notaFinal < 8) {
        notaLletra = "B";
    } else if (notaFinal < 10) {
        notaLletra = "A";
    } else {
        notaLletra = "H";
    }

    return notaFinal.toFixed(2) + " " + notaLletra;
}
function exercici3_4() {
    let notaAC = parseFloat(prompt("Introdueix la nota d'avaluació continuada:"));
    let notaPract = parseFloat(prompt("Introdueix la nota de pràctiques:"));
    let notaExamen = parseFloat(prompt("Introdueix la nota d'examen:"));
    alert("Nota final: " + calcularNotaFinal(notaAC, notaPract, notaExamen));
}

// Exercici 3.5
// Hem organitzat un concurs a Twitter que consisteix en fer relats curts (màxim 280 caràcters) amb
// el màxim número de paraules de 5 caràcters. Necessitem una funció que, donada una frase, ens
// retorni el número de paraules de 5 caràcters que té.
// Totes les frases acaben en un punt (.) i totes comencen sempre per una paraula.
// Una paraula acaba quan apareix una coma (,) o un espai en blanc.
// Les frases només poden tenir lletres, comes, espais en blanc i el punt final.
function comptarParaulesDe5Lletres(frase) {
    let comptador = 0;
    let longitud = 0;
    for (let i = 0; i < frase.length; i++) {
        let c = frase[i];
        if (c === " " || c === "," || c === ".") {
            if (longitud === 5) {
                comptador++;
            }
            longitud = 0;
        } else {
            longitud++;
        }
    }
    return comptador;
}
function exercici3_5() {
    let frase = prompt("Introdueix una frase acabada en punt:");
    alert("Paraules de 5 lletres: " + comptarParaulesDe5Lletres(frase));
}

// Exercici 3.6
// A partir de l'experiència del concurs anterior hem decidit fer un concurs semblant cada setmana.
// Però cada setmana volem comptar paraules amb diferents números de lletres. Què cal modificar a
// la funció per a que puguem fer servir la mateixa funció totes les setmanes?
// Resposta: cal afegir un segon paràmetre amb el número de lletres.
function comptarParaulesDeNLletres(frase, n) {
    let comptador = 0;
    let longitud = 0;
    for (let i = 0; i < frase.length; i++) {
        let c = frase[i];
        if (c === " " || c === "," || c === ".") {
            if (longitud === n) {
                comptador++;
            }
            longitud = 0;
        } else {
            longitud++;
        }
    }
    return comptador;
}
function exercici3_6() {
    let frase = prompt("Introdueix una frase acabada en punt:");
    let n = parseInt(prompt("Quantes lletres han de tenir les paraules?"));
    alert("Paraules de " + n + " lletres: " + comptarParaulesDeNLletres(frase, n));
}

// Exercici 3.7
// Un conegut ens ha demanat si li podíem fer una funció que, donada una frase, ens retorni a una
// taula quantes paraules hi ha amb 1, 2, 3, 4, 5, 6 o 7 lletres.
function comptarParaulesPerLletres(frase) {
    let taula = [];
    for (let n = 1; n <= 7; n++) {
        taula[n - 1] = comptarParaulesDeNLletres(frase, n);
    }
    return taula;
}
function exercici3_7() {
    let frase = prompt("Introdueix una frase acabada en punt:");
    let taula = comptarParaulesPerLletres(frase);
    let text = "";
    for (let i = 0; i < taula.length; i++) {
        text += (i + 1) + " lletres: " + taula[i] + "\n";
    }
    alert(text);
}
