// Exercicis d’objectes
// Introducció
// Farem uns exercicis per mirar de entendre millor com funcionen els objectes i la definció de classes a
// JavaScript. En realitat és un sol exercici del qual jo faré una part i deixaré una altra part per a que feu
// vosaltres.
// Primer començo amb un exercici que he fet a la classe virtual i que he fet malament:
function Cotxe(m,c,cc){
 // Propietats
 this.marca=m;
 this.color=c;
 this.cc=cc;
 // Métodes
 this.potent = function () {
 var text = "";
 if (this.cc > 1500) {
 text = "Molt potent!";
 } else {
 text = "Normalet";
 }
 return (text);
 }
}
cotxe1 = new Cotxe("Seat","groc",1500);
cotxe2 = new Cotxe("Opel","blanc",1800);
document.write(cotxe1.cc);
document.write("<br>");
document.write(cotxe1.potent());
// https://codepen.io/ccasadom/pen/rNVKGgy?editors=0011
// Amb aquest exercici el que pretenia era que veiéssiu un exemple d’un mètode. Malauradament amb els
// nervis del directe he comés un error greu... no he posat el return a la funció ��� per això no funcionava.
// La declaració de les característiques d’un objecte (la declaració de la funció on definim propietats i
// mètodes) és el que a altres llenguatges de programació diem declaració de la classe.
// Com que JavaScript no és ben bé un llenguatge orientat a objectes la manera com es fa la creació de
// classes era a través de les funcions.
// JavaScript no és un llenguatge fixe, hi ha un estàndard que es diu ECMAScript què és qui defineix les
// característiques del llenguatge. Actualment el estàndard va per la versió 10, però els navegadors,
// majoritàriament fan servir la versió 6. A aquesta pàgina 
// https://kangax.github.io/compat-table/es6/
// teniu la compatibilitat del JavaScript de diferents navegadors amb l’estàndard ECMAScript 6 (FF és
// Firefox, CH Chrome, OP Opera i SF Safari). Com podeu veure als principals navegadors la compatibilitat
// és gairebé completa.
// A la versió 6 d’ECMAScript es va afegir la paraula clau class que permet definir les classes d’una manera
// més semblant a com es fa a altres llenguatges (tot i que en la pràctica continua funcionant com abans).
// Així, una declaració com la que hem fet abans al ES6 es podria fer també (serveixen les dues maneres)
// així:
class Cotxe {
 constructor(m, c, cc) {
 // Propietats
 this.marca = m;
 this.color = c;
 this.cc = cc;
 }
 // Métodes
 potent = function() {
 var text = "";
 if (this.cc > 1500) {
 text = "Molt potent!";
 } else {
 text = "Normalet";
 }
 return text;
 };
}
var cotxe = new Cotxe("Opel", "blanc", 1500);
document.write(cotxe.marca);
// https://codepen.io/ccasadom/pen/abOKXyB?editors=0010
// Com veieu, els dos codis funcionen de la mateixa manera.
// Exemple guiat
// Bé, ara anem a fer un programa que faci servir objectes.
// Tenim una empresa que reparteix paqueteria entre diferents clients empresarials. Per a cada client
// guarda les següents dades:
// • Nom
// • Adreça
// • Deute // On guardarem el que tenim pendent de cobrar d’aquesta empresa
// A més tindrem dues operacions a fer amb l’empresa:
// • Incrementar el deute  quan l’empresa envia un paquet, el cost d’aquest enviament
// incrementa el deute pendent de l’empresa.
// • Tot pagat  Quan l’empresa paga a final de mes, el deute queda a zero
// Tenint aquesta informació ja podem fer la classe que farem servir per guardar les empreses:
class Empresa {
 constructor (nom,adreca){
 this.nom = nom;
 this.adreca = adreca;
 this.deute = 0; // Quan creem l'empresa té deute 0
}
 incrementaDeute(n){
 this.deute += n;
 }
 totPagat(){
 this.deute = 0;
 }
}
// Per altra banda, tenim els paquets, dels quals guardem:
// • Empresa origen
// • Empresa destinació
// • Cost del paquet
// I la operació que podem fer amb aquests paquets és:
// • Un cop lliurat el paquet, carregar el cost a l’empresa origen.
// Ara podem definir la classe Paquet:
class Paquet {
 constructor(origen,destinacio,cost){
 this.origen = origen;
 this.destinacio = destinacio;
 this.cost = cost;
 this.lliurat = false;
 }
 lliuramentFet() {
 this.origen.incrementaDeute(this.cost);
 this.lliurat = true;
 }
}
// Fixem-nos en el mètode lliuramentFet()
// Aquest mètode crida al mètode incrementaDeute() de la classe Empresa. Això vol dir que la propietat
// origen serà de tipus Empresa.
// Teniu aquest exemple desenvolupat a 
// He organitzat l’exemple amb 4 parts:
// https://codepen.io/ccasadom/pen/RwPJvdY?editors=0010
// 1. Definició de les classes Empresa i Paquet tal i com en vist
// 2. Definició de dues funcions per llistar totes les empreses i tots els paquets
// 3. Definició de les dades que farem servir: Defineixo dues taules, una amb 3 empreses i una
// altra amb 4 paquets.
// 4. El programa pròpiament dit. El programa és senzill perquè la majoria de la “feina” està
// fet a les classes i a les funcions ja definides.
// El programa fa tres coses:
// 1. Un llistat per pantalla de les empreses i els paquets (per a veure que realment les dades
// estan guardares.
// 2. El lliurament de dos paquets
// Programació d’Aplicacions a Internet
// Grau en Gestió de Ciutats Intel·ligents i Sostenibles (UAB)
// 3. Llistar de nou les empreses per veure com han afectat els lliuraments als deutes de les
// empreses.
// Exercicis que podeu fer vosaltres
// A partir del que ja tenim fet, us proposo dos exercicis:
// Un primer és fer un llistat de les empreses que tenen deutes pendents.
// Un segon és fer un llistat dels paquets pendents de ser lliurats. Aquest llistat ha d’incloure nom de
// l’empresa origen, nom de l’empresa final i cost que té l’enviament del paquet. 