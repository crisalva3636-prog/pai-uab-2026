// Exercici 3.1
//  Escriu un script que contingui una funció a la qual se li passa com a paràmetre un nombre enter i retorna com a resultat una cadena de text que indica si el número és parell o imparell. Mostra per pantalla el resultat retornat per la funció. 
 let numero = parseInt(prompt("Introdueix un número enter:"));
 function comprovarParellImparell(num) {
     if (num % 2 === 0) {   
            return "El número " + num + " és parell.";
        } else {
            return "El número " + num + " és imparell.";
        }   

// Exercici 3.2
// Escriu un script que comprovi si un any donat és de traspàs. Un any és de traspàs si és múltiple de 4, excloent els que siguin múltiples de 100, però no els que siguin múltiples de 400. Per exemple, l'any 1900 no va ser de traspàs, el 2000 sí i el 2100 no ho és. 
let any = parseInt(prompt("Introdueix un any:"));
function comprovarAnyTraspas(any) {
    if ((any % 4 === 0 && any % 100 !== 0) || (any % 400 === 0)) {  
        return "L'any " + any + " és de traspàs.";
    } else {
        return "L'any " + any + " no és de traspàs.";
    }
}

// Exercici 3.3
// Feu un script que inclogui una funció que, donat un enter N, retorni ∑ (1 / n2 ) per a 0 < n ≤ N.
let N = parseInt(prompt("Introdueix un enter N:"));
function calcularSuma(N) {
    let suma = 0;       
    for (let n = 1; n <= N; n++) {
        suma += 1 / (n * n);
    }   


// Exercici 3.4
// Feu una funció que calculi la nota final d'un alumne. L'script ha de rebre per teclat el següent:  Nota final d’avaluació continuada, Nota de pràctiques i Nota d’examen, i es mostrarà per pantalla la nota final en base a les formules donades.
let notaAC = parseFloat(prompt("Introdueix la nota d’avaluació continuada:"));
let notaPract = parseFloat(prompt("Introdueix la nota de pràctiques:"));
let notaExamen = parseFloat(prompt("Introdueix la nota d’examen:"));    

// El càlcul de la nota final serà diferent depenent de si l’estudiant ha seguit o no l’avaluació continuada, i de la nota d’aquesta:

// Si la nota d’avaluació continuada és més gran o igual que 5, la nota final la calcularem com:

// NOTA_FINAL = 0,2 * NOTA_AC + 0,4 * NOTA_PRACT + 0,4 * NOTA_EXAMEN 
let notaFinal;
if (notaAC >= 5) {
    notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;
} else {
    notaFinal = 0.4 * notaPract + 0.6 * notaExamen;
}   

// Si la nota d’avaluació continuada és menor que 5, la nota final la calcularem com: 

// >NOTA_FINAL = 0,4 * NOTA_PRACT + 0,6 * NOTA_EXAMEN 
let notaFinal;
if (notaAC >= 5) {
    notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;
} else {
    notaFinal = 0.4 * notaPract + 0.6 * notaExamen;
}   

// On NOTA_FINAL és la nota final de l’assignatura que hem de calcular, NOTA_AC és la nota d’avaluació continuada, NOTA_PRACT és la nota de pràctiques, i NOTA_EXAMEN és la nota de l’examen. 
let notaFinal;
if (notaAC >= 5) {
    notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;



// La funció ha de retornar una cadena que contingui el valor numèric de la nota final obtinguda per l’alumne, seguit de la nota però en format lletra, fent servir la següent taula de conversió:
let notaFinal;
if (notaAC >= 5) {
    notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;       
// Si la nota final és menor que 5 tindrà una D. 
let notaFinal;
if (notaAC >= 5) {
    notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;
} else {
    notaFinal = 0.4 * notaPract + 0.6 * notaExamen;
}   
// Si la nota final és major o igual que 5 i menor que 6,5 tindrà una C.
let notaFinal;
if (notaAC >= 5) {
    notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;  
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
// Si la nota final és major o igual que 6,5 i menor que 8 tindrà una B. 
let notaFinal;
if (notaAC >= 5) {
    notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;  
    let notaLletra; 
// Si la nota final és major o igual que 8 i menor que 10 tindrà una A.
let notaFinal;
if (notaAC >= 5) {
    notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;  
    let notaLletra; 
// I si la nota final és un 10 tindrà una H. 
let notaFinal;
if (notaAC >= 5) {
    notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;  
    let notaLletra;     
// Important: Totes tres notes seran valors numèrics, i podem suposar que sempre tindrem els tres valors i seran més grans o iguals que 0. 
let notaFinal;
if (notaAC >= 5) {
    notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;
} else {
    notaFinal = 0.4 * notaPract + 0.6 * notaExamen;
}       
// Exercici 3.5
// Hem organitzat un concurs a Twitter que consisteix en fer relats curs (màxim 280 caràcters) amb el màxim número de paraules de 5 caràcters. Per poder donar el premi, el que volem fer és classificar tots  els tuits segons el nombre de paraules de 5 caràcters que tenen i, per tant, necessitem una funció que, donada una frase, ens retorni el número de paraules de 5 caràcters que té.
// Per fer aquesta funció haurem de tenir en compte que:   
// Totes les frases acaben en un punt (.) y totes comencen sempre per una paraula.    
// Una paraula acaba quan apareix una coma (,) o un espai en blanc. 
// Dividim la frase en paraules utilitzant espais i comes com a separadors    
// Les frases només poden tenir lletres, comes, espais en blanc y el punt final. No tindrem en compte que pugui aparèixer cap altre caràcter. 
// Per conèixer la llargària de la frase (quants caràcters té) podem fer servir la propietat length del Strings de JavaScript (consulteu https://developer.mozilla.org/es/docs/Web/JavaScript/Referencia/Objetos_globales/Str ing/length per saber com fer-la servir) 
// Inicialitzem el comptador de paraules de 5 lletres a 0  
let frase = prompt("Introdueix una frase acabada en punt:");
function comptarParaulesDe5Lletres(frase) {
    let paraules = frase.split(/[\s,]+/); // Dividim la frase en paraules utilitzant espais i comes com a separadors
    let comptador = 0; // Inicialitzem el comptador de paraules de 5 lletres a 0
    for (let i = 0; i < paraules.length; i++) {
        if (paraules[i].length === 5) { // Comprovem si la paraula té 5 lletres
            comptador++; // Incrementem el comptador si és així
        }
    }
    return comptador; // Retornem el nombre de paraules de 5 lletres
}       

// Exercici 3.6
// A partir de l’experiència del concurs anterior hem decidir fer un concurs semblant cada setmana. Però cada setmana volem comptar paraules amb diferents números de lletres. Així aquesta setmana seran paraules de 7 lletres, la setmana vinent de 4 i l’altre de 3. Què cal modificar a la funció per a que puguem fer servir la mateixa funció totes les setmanes? 
let frase = prompt("Introdueix una frase acabada en punt:");
function comptarParaulesDeNLLetres(frase, n) {
    let paraules = frase.split(/[\s,]+/); // Dividim la frase en paraules utilitzant espais i comes com a separadors
    let comptador = 0; // Inicialitzem el comptador de paraules de n lletres a 0
    for (let i = 0; i < paraules.length; i++) {
        if (paraules[i].length === n) { // Comprovem si la paraula té n lletres
            comptador++; // Incrementem el comptador si és així
        }
    }
    return comptador; // Retornem el nombre de paraules de n lletres
}   

// Exercici 3.7 
// Un conegut que ha vist els nostres concursos ens ha preguntat com ho fem per comptar les paraules d’un determinat número de lletres. Un cop l’hem explicat ens ha demanat si li podíem fer una funció que, donada una frase, ens retorni a una taula quantes paraules hi ha amb 1, 2, 3, 4, 5, 6 o 7 lletres.
let frase = prompt("Introdueix una frase acabada en punt:");
function comptarParaulesPerLletres(frase) {
    let paraules = frase.split(/[\s,]+/); // Dividim la frase en paraules utilitzant espais i comes com a separadors
    let comptador = [0, 0, 0, 0, 0, 0, 0]; // Inicialitzem el comptador de paraules per lletres a 0
    for (let i = 0; i < paraules.length; i++) {
        let longitud = paraules[i].length; // Obtenim la longitud de la paraula
        if (longitud >= 1 && longitud <= 7) { // Comprovem si la longitud està entre 1 i 7
            comptador[longitud - 1]++; // Incrementem el comptador corresponent
        }
    }
    return comptador; // Retornem la taula amb el nombre de paraules per lletres
}   