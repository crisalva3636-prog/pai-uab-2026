// Funcions
// 19.1.- Crea una funció que rebi un nombre i retorni aquest nombre elevat al quadrat.
function elevarAlQuadrat(num) {
    return num * num;
}       
// 19.2.- Crea una funció que rebi un nombre i retorni aquest nombre elevat al cub.
function elevarAlCub(num) {
    return num * num * num;
}
// 19.3.- Crea una funció que rebi dos nombres i retorni el primer nombre elevat al segon.
function elevarAlExponent(base, exponent) {
    return Math.pow(base, exponent);
}
// 19.4.- Crea una funció que donat un valor en milles retorni la seva equivalència en metros.
// 1 milla = 1852 metros.
function millesAMetros(milles) {
    return milles * 1852;
}       
// 19.5.- Crea una funció que, donat un nombre del 0 al 10 retorni una cadena de caràcters
// amb el nom del nombre donat.
function nombreACadena(num) {
    const nombres = ["zero", "un", "dos", "tres", "quatre", "cinc", "sis", "set", "vuit", "nou", "deu"];        
    return nombres[num];
}       
// 19.6.- Crea una funció que, rebut un nombre de segons retorni una cadena de caràcters on
// es digui quantes hores minuts i segons són.
function convertirSegons(segons) {
    const hores = Math.floor(segons / 3600);
    const minuts = Math.floor((segons % 3600) / 60);
    const segonsRestants = segons % 60;
    return `${hores} hores, ${minuts} minuts i ${segonsRestants} segons`;
}   
// 19.7.- Crea una funció que, donades les hores treballades en una setmana i el salari brut
// per hora, calculi el seu salari. Si les hores treballades són més de 40, aquestes hores
// sobreres, es pagaran un 50% més cares que una hora normal.
function calcularSalari(horasTreballades, salariHora) {
    let salari = 0;     

    if (horasTreballades <= 40) {
        salari = horasTreballades * salariHora;
    } else {
        const horesExtra = horasTreballades - 40;
        salari = (40 * salariHora) + (horesExtra * salariHora * 1.5);
    }                       

    return salari;
}   
// 19.8.- Fer una funció que, donat un any, retorni si és de traspàs o no. Un any és de traspàs
function esAnyTraspas(any) {
    if ((any % 4 === 0 && any % 100 !== 0) || (any % 400 === 0)) {
        return true; // És de traspàs
    } else {
        return false; // No és de traspàs
    }       
// si és divisible per 4 i no per 100, però sí si és divisible per 400. El valor retornat per la funció
// haurà de ser un valor booleà.
// Anys de traspàs
// 1904, 1908, 1912, 1916, 1920, 1924, 1928, 1932, 1936, 1940, 1944, 1948, 1952, 1956,
// 1960, 1964, 1968, 1972, 1976, 1980, 1984, 1988, 1992, 1996, 2000
// 1900 no és de traspàs perquè és divisible per 100 però no per 400.
// 19.9.- La funció Math.random() de JavaScript retorna un valor dins del rang [0,1) (0 inclòs, 1
// no inclòs). La funció Math.floor(valor) ens retorna valor eliminant els decimals. Fent servir
// aquestes funcions, crear una funció que donats dos valors min i max ens calculi un nombre
// aleatori entre min i max, ambdòs inclosos.
// 19.10.- Crea una funció en la que donat un text, indiqui si és o no un palíndrom.
// Exemples de palíndroms:
// - "amad a la dama"
// - "anna"
// - "azuza"
// - "3003"
// - "1001001"
// 19.11.- Crea una funció que rebi una cadena de caràcters i retorni aquesta cadena
// codificada segons les següents regles:
// ● Es posaran les paraules en l’ordre invers
// ● Els caràcters que conformen les paraules també s’han d’invertir.
// ● Les vocals que apareguin s’han de canviar pel seu número equivalent (a=1, e=2, i=3,
// o=4 i u=5)
// Per exemple, donada la frase “The cat is in the roof.”
// Es retornarà això:
// .f44r 2ht n3 s3 t1c 2hT
// 19.12.- Crea una funció que rep els tres paràmetres següents: 2 nombres i un dels següents
// valors "+", "-", "*", "/", "%", "pot" i retorni el resultat de l'operació realitzada. Fes servir la
// instrucció switch.
// 19.13.- Crea una funció que rebi un nombre i retorni cert si aquest nombre és primer o fals
// en cas contrari. Per saber si un nombre és primer cal mirar si és divisible per algun dels
// nombres més petits que ell (menys l’u). Per exemple. Per saber si 11 és primer, miro si el
// residu de dividir 11 entre 2, 3, 4, 5, 6, 7, 8, 9 o 10 és 0. Si és 0 en algun cas, no és primer.
// (Nota: En realitat només cal provar si és divisible els n/2 nombres més petits que ell).
// 19.14.- Crea una funció que donat un nombre N, retorni en una taula tots els nombres
// primers des d'1 fins a N. Fes servir la funció que has creat a l’exercici 19.13 per saber si el
// número és primer.
// 19.15.- Crea una funció que, donada una taula amb nombres, retorni quants primers hi ha
// dins la taula (fes servir la funció de l’exercici 19.13 per decidir si un número és o no primer).
// 19.16.- Crea una funció que, donada una cadena de caràcters tipus "abcdefghijklmn."
// acabada sempre en punt, retorni quantes a hi ha a la cadena (podem decidir que la cadena
// s’acaba quan arribem al punt o fer servir la propietat .length)
// 19.17.- Crea una funció que, donada una cadena de caràcters amb una frase on les
// paraules estan separades només per un espai en blanc i acaba en un punt, comptar
// quantas paraules té la frase (en la pràctica és comptar el nombre d’espais en blanc més 1.
// Comprova-ho).
// 19.18.- Donada una cadena de caràcters on les paraules estan separades només per un
// espai en blanc i acabada en un punt, comptar quantas paraules de la frase tenen la ce
// trencada (ç).
// 19.19.- Donada una taula amb números entre 0 i 99, retorni una altra taula de 100 posicions,
// on hi hagi guardat a cada posició el número de vegades que apareix un determinat número.
// Exemple (amb números entre 0 i 9): Ens donen la taula [2,3,4,5,3,2,3,4,5,6,8,6,5,2,3,4,5,6,0]
// Ens hauria de tornar la taula[1,0,3,4,3,4,3,0,1,0,0]
// 19.20.- Donada una cadena de caràcters on les paraules estan separades només per un
// espai en blanc i acaba en un punt, comptar quantes paraules de 5 lletres hi ha.
// 19.21.- Donada una cadena de caràcters on les paraules estan separades per espais en
// blanc (un o més) i acabada en punt i un número N retorni quantes paraules hi ha amb N
// caràcters.
// 19.22.- Donada una cadena de caràcters on les paraules estan separades per espais en
// blanc (un o més), comes, punts i comes i dos punts i acabada en punt, retorni el nombre de
// paraules que hi ha.
// Paràmetres
// 20.1.- Crea una funció suma que pugui rebre 1, 2, 3, 4, ... nombres. I que sempre torni la
// suma dels mateixos.
// 20.2.- Crea una funció que calculi un nombre aleatori entre 0 i un valor donat. Fer-ho de tal
// manera que si no s’especifica el paràmetre prengui 100 per defecte.
// 20.3.- Crea una funció que rebi una taula com a paràmetre i la modifiqui per tal que tots els
// valors emmagatzemats a ella es multipliquin per 10. Aquesta funció no ha de retornar res.
// 20.4.- Crea una funció que rebi un objecte, del tipus que sigui i retorni una còpia d’aquest
// objecte (per fer-ho caldrà copiar tots els noms dels atributs de l’objecte).