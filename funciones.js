// Funcions

// 19.1.- Crea una funció que rebi un nombre i retorni aquest nombre elevat al quadrat.
function elevarAlQuadrat(num) {
    return num * num;
}
function exercici19_1() {
    console.log(elevarAlQuadrat(5));
}

// 19.2.- Crea una funció que rebi un nombre i retorni aquest nombre elevat al cub.
function elevarAlCub(num) {
    return num * num * num;
}
function exercici19_2() {
    console.log(elevarAlCub(3));
}

// 19.3.- Crea una funció que rebi dos nombres i retorni el primer nombre elevat al segon.
function elevarAlExponent(base, exponent) {
    return Math.pow(base, exponent);
}
function exercici19_3() {
    console.log(elevarAlExponent(2, 10));
}

// 19.4.- Crea una funció que donat un valor en milles retorni la seva equivalència en metres.
// 1 milla = 1852 metres.
function millesAMetres(milles) {
    return milles * 1852;
}
function exercici19_4() {
    console.log(millesAMetres(3) + " metres");
}

// 19.5.- Crea una funció que, donat un nombre del 0 al 10 retorni una cadena de caràcters
// amb el nom del nombre donat.
function nombreACadena(num) {
    let noms = ["zero", "un", "dos", "tres", "quatre", "cinc", "sis", "set", "vuit", "nou", "deu"];
    return noms[num];
}
function exercici19_5() {
    console.log(nombreACadena(7));
}

// 19.6.- Crea una funció que, rebut un nombre de segons retorni una cadena de caràcters on
// es digui quantes hores minuts i segons són.
function convertirSegons(segons) {
    let hores = Math.floor(segons / 3600);
    let minuts = Math.floor((segons % 3600) / 60);
    let segonsRestants = segons % 60;
    return hores + " hores, " + minuts + " minuts i " + segonsRestants + " segons";
}
function exercici19_6() {
    console.log(convertirSegons(3725));
}

// 19.7.- Crea una funció que, donades les hores treballades en una setmana i el salari brut
// per hora, calculi el seu salari. Si les hores treballades són més de 40, aquestes hores
// sobreres, es pagaran un 50% més cares que una hora normal.
function calcularSalari(hores, salariHora) {
    if (hores <= 40) {
        return hores * salariHora;
    } else {
        return 40 * salariHora + (hores - 40) * salariHora * 1.5;
    }
}
function exercici19_7() {
    console.log(calcularSalari(45, 10) + "€");
}

// 19.8.- Fer una funció que, donat un any, retorni si és de traspàs o no. Un any és de traspàs
// si és divisible per 4 i no per 100, però sí si és divisible per 400. El valor retornat per la funció
// haurà de ser un valor booleà.
function esAnyTraspas(any) {
    if ((any % 4 === 0 && any % 100 !== 0) || any % 400 === 0) {
        return true;
    } else {
        return false;
    }
}
function exercici19_8() {
    console.log("1900: " + esAnyTraspas(1900));
    console.log("2000: " + esAnyTraspas(2000));
    console.log("2024: " + esAnyTraspas(2024));
}

// 19.9.- La funció Math.random() de JavaScript retorna un valor dins del rang [0,1) (0 inclòs, 1
// no inclòs). La funció Math.floor(valor) ens retorna valor eliminant els decimals. Fent servir
// aquestes funcions, crear una funció que donats dos valors min i max ens calculi un nombre
// aleatori entre min i max, ambdós inclosos.
function aleatori(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function exercici19_9() {
    console.log(aleatori(1, 6));
}

// 19.10.- Crea una funció en la que donat un text, indiqui si és o no un palíndrom.
// Exemples de palíndroms: "amad a la dama", "anna", "azuza", "3003", "1001001"
function esPalindrom(text) {
    let net = text.toLowerCase().split(" ").join("");
    let alReves = "";
    for (let i = net.length - 1; i >= 0; i--) {
        alReves += net[i];
    }
    return net === alReves;
}
function exercici19_10() {
    console.log("amad a la dama: " + esPalindrom("amad a la dama"));
    console.log("1001001: " + esPalindrom("1001001"));
    console.log("hola: " + esPalindrom("hola"));
}

// 19.11.- Crea una funció que rebi una cadena de caràcters i retorni aquesta cadena
// codificada segons les següents regles:
// ● Es posaran les paraules en l'ordre invers
// ● Els caràcters que conformen les paraules també s'han d'invertir.
// ● Les vocals que apareguin s'han de canviar pel seu número equivalent (a=1, e=2, i=3,
// o=4 i u=5)
// Per exemple, donada la frase "The cat is in the roof."
// Es retornarà això: .f44r 2ht n3 s3 t1c 2hT
function codificar(frase) {
    let resultat = "";
    for (let i = frase.length - 1; i >= 0; i--) {
        let c = frase[i];
        if (c === "a") { c = "1"; }
        else if (c === "e") { c = "2"; }
        else if (c === "i") { c = "3"; }
        else if (c === "o") { c = "4"; }
        else if (c === "u") { c = "5"; }
        resultat += c;
    }
    return resultat;
}
function exercici19_11() {
    console.log(codificar("The cat is in the roof."));
}

// 19.12.- Crea una funció que rep els tres paràmetres següents: 2 nombres i un dels següents
// valors "+", "-", "*", "/", "%", "pot" i retorni el resultat de l'operació realitzada. Fes servir la
// instrucció switch.
function calculadora(a, b, operacio) {
    switch (operacio) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return a / b;
        case "%": return a % b;
        case "pot": return Math.pow(a, b);
        default: return "Operació no vàlida";
    }
}
function exercici19_12() {
    console.log("7 + 3 = " + calculadora(7, 3, "+"));
    console.log("7 % 3 = " + calculadora(7, 3, "%"));
    console.log("7 pot 3 = " + calculadora(7, 3, "pot"));
}

// 19.13.- Crea una funció que rebi un nombre i retorni cert si aquest nombre és primer o fals
// en cas contrari. Per saber si un nombre és primer cal mirar si és divisible per algun dels
// nombres més petits que ell (menys l'u).
// (Nota: En realitat només cal provar si és divisible els n/2 nombres més petits que ell).
function esPrimer(n) {
    if (n < 2) {
        return false;
    }
    for (let i = 2; i <= n / 2; i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}
function exercici19_13() {
    console.log("11: " + esPrimer(11));
    console.log("12: " + esPrimer(12));
}

// 19.14.- Crea una funció que donat un nombre N, retorni en una taula tots els nombres
// primers des d'1 fins a N. Fes servir la funció que has creat a l'exercici 19.13.
function primersFins(n) {
    let primers = [];
    for (let i = 1; i <= n; i++) {
        if (esPrimer(i)) {
            primers.push(i);
        }
    }
    return primers;
}
function exercici19_14() {
    console.log(primersFins(30));
}

// 19.15.- Crea una funció que, donada una taula amb nombres, retorni quants primers hi ha
// dins la taula (fes servir la funció de l'exercici 19.13).
function comptarPrimers(taula) {
    let comptador = 0;
    for (let i = 0; i < taula.length; i++) {
        if (esPrimer(taula[i])) {
            comptador++;
        }
    }
    return comptador;
}
function exercici19_15() {
    console.log(comptarPrimers([2, 4, 5, 9, 11, 15, 17]));
}

// 19.16.- Crea una funció que, donada una cadena de caràcters tipus "abcdefghijklmn."
// acabada sempre en punt, retorni quantes a hi ha a la cadena.
function comptarA(cadena) {
    let comptador = 0;
    let i = 0;
    while (cadena[i] !== ".") {
        if (cadena[i] === "a") {
            comptador++;
        }
        i++;
    }
    return comptador;
}
function exercici19_16() {
    console.log(comptarA("abracadabra."));
}

// 19.17.- Crea una funció que, donada una cadena de caràcters amb una frase on les
// paraules estan separades només per un espai en blanc i acaba en un punt, comptar
// quantes paraules té la frase (en la pràctica és comptar el nombre d'espais en blanc més 1).
function comptarParaules(frase) {
    let espais = 0;
    for (let i = 0; i < frase.length; i++) {
        if (frase[i] === " ") {
            espais++;
        }
    }
    return espais + 1;
}
function exercici19_17() {
    console.log(comptarParaules("Avui fa un dia molt bonic."));
}

// 19.18.- Donada una cadena de caràcters on les paraules estan separades només per un
// espai en blanc i acabada en un punt, comptar quantes paraules de la frase tenen la ce
// trencada (ç).
function paraulesAmbC(frase) {
    let paraules = frase.replace(".", "").split(" ");
    let comptador = 0;
    for (let i = 0; i < paraules.length; i++) {
        if (paraules[i].indexOf("ç") !== -1) {
            comptador++;
        }
    }
    return comptador;
}
function exercici19_18() {
    console.log(paraulesAmbC("La plaça de la força té un caçador."));
}

// 19.19.- Donada una taula amb números entre 0 i 99, retorni una altra taula de 100 posicions,
// on hi hagi guardat a cada posició el número de vegades que apareix un determinat número.
// Exemple (amb números entre 0 i 9): Ens donen la taula [2,3,4,5,3,2,3,4,5,6,8,6,5,2,3,4,5,6,0]
// Ens hauria de tornar la taula[1,0,3,4,3,4,3,0,1,0,0]
function frequencies(taula) {
    let resultat = [];
    for (let i = 0; i < 100; i++) {
        resultat[i] = 0;
    }
    for (let i = 0; i < taula.length; i++) {
        resultat[taula[i]]++;
    }
    return resultat;
}
function exercici19_19() {
    let resultat = frequencies([2, 3, 4, 5, 3, 2, 3, 4, 5, 6, 8, 6, 5, 2, 3, 4, 5, 6, 0]);
    console.log(resultat.slice(0, 10));
}

// 19.20.- Donada una cadena de caràcters on les paraules estan separades només per un
// espai en blanc i acaba en un punt, comptar quantes paraules de 5 lletres hi ha.
function paraulesDe5(frase) {
    let paraules = frase.replace(".", "").split(" ");
    let comptador = 0;
    for (let i = 0; i < paraules.length; i++) {
        if (paraules[i].length === 5) {
            comptador++;
        }
    }
    return comptador;
}
function exercici19_20() {
    console.log(paraulesDe5("Avui anem a jugar al parc amb la Marta."));
}

// 19.21.- Donada una cadena de caràcters on les paraules estan separades per espais en
// blanc (un o més) i acabada en punt i un número N retorni quantes paraules hi ha amb N
// caràcters.
function paraulesDeN(frase, n) {
    let paraules = frase.replace(".", "").split(" ");
    let comptador = 0;
    for (let i = 0; i < paraules.length; i++) {
        if (paraules[i] !== "" && paraules[i].length === n) {
            comptador++;
        }
    }
    return comptador;
}
function exercici19_21() {
    console.log(paraulesDeN("Avui   anem a  jugar al parc.", 4));
}

// 19.22.- Donada una cadena de caràcters on les paraules estan separades per espais en
// blanc (un o més), comes, punts i comes i dos punts i acabada en punt, retorni el nombre de
// paraules que hi ha.
function comptarParaulesSeparadors(frase) {
    let comptador = 0;
    let dinsParaula = false;
    for (let i = 0; i < frase.length; i++) {
        let c = frase[i];
        if (c === " " || c === "," || c === ";" || c === ":" || c === ".") {
            dinsParaula = false;
        } else if (!dinsParaula) {
            dinsParaula = true;
            comptador++;
        }
    }
    return comptador;
}
function exercici19_22() {
    console.log(comptarParaulesSeparadors("Hola,  què tal;  jo bé: i tu."));
}

// Paràmetres

// 20.1.- Crea una funció suma que pugui rebre 1, 2, 3, 4, ... nombres. I que sempre torni la
// suma dels mateixos.
function suma(...nombres) {
    let total = 0;
    for (let i = 0; i < nombres.length; i++) {
        total += nombres[i];
    }
    return total;
}
function exercici20_1() {
    console.log(suma(5));
    console.log(suma(1, 2, 3));
    console.log(suma(1, 2, 3, 4, 5, 6));
}

// 20.2.- Crea una funció que calculi un nombre aleatori entre 0 i un valor donat. Fer-ho de tal
// manera que si no s'especifica el paràmetre prengui 100 per defecte.
function aleatoriFins(max = 100) {
    return Math.floor(Math.random() * (max + 1));
}
function exercici20_2() {
    console.log(aleatoriFins(10));
    console.log(aleatoriFins());
}

// 20.3.- Crea una funció que rebi una taula com a paràmetre i la modifiqui per tal que tots els
// valors emmagatzemats a ella es multipliquin per 10. Aquesta funció no ha de retornar res.
function multiplicarPer10(taula) {
    for (let i = 0; i < taula.length; i++) {
        taula[i] = taula[i] * 10;
    }
}
function exercici20_3() {
    let taula = [1, 2, 3, 4];
    multiplicarPer10(taula);
    console.log(taula);
}

// 20.4.- Crea una funció que rebi un objecte, del tipus que sigui i retorni una còpia d'aquest
// objecte (per fer-ho caldrà copiar tots els noms dels atributs de l'objecte).
function copiarObjecte(objecte) {
    let copia = {};
    for (let atribut in objecte) {
        copia[atribut] = objecte[atribut];
    }
    return copia;
}
function exercici20_4() {
    let original = { nom: "Cristina", ciutat: "Barcelona" };
    let copia = copiarObjecte(original);
    copia.ciutat = "Bellaterra";
    console.log(original);
    console.log(copia);
}
