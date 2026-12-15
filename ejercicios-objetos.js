// Exercicis d'objectes

// Definició de la classe amb una funció
function Cotxe(m, c, cc) {
    this.marca = m;
    this.color = c;
    this.cc = cc;
    this.potent = function () {
        let text = "";
        if (this.cc > 1500) {
            text = "Molt potent!";
        } else {
            text = "Normalet";
        }
        return text;
    };
}

// Definició de la classe amb la paraula clau class (ES6)
class CotxeES6 {
    constructor(m, c, cc) {
        this.marca = m;
        this.color = c;
        this.cc = cc;
    }
    potent() {
        let text = "";
        if (this.cc > 1500) {
            text = "Molt potent!";
        } else {
            text = "Normalet";
        }
        return text;
    }
}

function exempleCotxes() {
    let cotxe1 = new Cotxe("Seat", "groc", 1500);
    let cotxe2 = new Cotxe("Opel", "blanc", 1800);
    console.log(cotxe1.marca + " " + cotxe1.cc + "cc: " + cotxe1.potent());
    console.log(cotxe2.marca + " " + cotxe2.cc + "cc: " + cotxe2.potent());
    let cotxe3 = new CotxeES6("Opel", "blanc", 1500);
    console.log(cotxe3.marca + " (class ES6): " + cotxe3.potent());
}

// Exemple guiat: empresa de paqueteria

// 1. Definició de les classes
class Empresa {
    constructor(nom, adreca) {
        this.nom = nom;
        this.adreca = adreca;
        this.deute = 0;
    }
    incrementaDeute(n) {
        this.deute += n;
    }
    totPagat() {
        this.deute = 0;
    }
}

class Paquet {
    constructor(origen, destinacio, cost) {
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

// 2. Funcions per llistar empreses i paquets
function llistarEmpreses(empreses) {
    for (let i = 0; i < empreses.length; i++) {
        console.log(empreses[i].nom + " - " + empreses[i].adreca + " - Deute: " + empreses[i].deute + "€");
    }
}

function llistarPaquets(paquets) {
    for (let i = 0; i < paquets.length; i++) {
        let estat = paquets[i].lliurat ? "lliurat" : "pendent";
        console.log(paquets[i].origen.nom + " → " + paquets[i].destinacio.nom + " - " + paquets[i].cost + "€ - " + estat);
    }
}

// 3. Dades
let empreses = [
    new Empresa("Transports Vallès", "C/ Major 12, Sabadell"),
    new Empresa("Llibres Bellaterra", "Plaça Cívica s/n, Bellaterra"),
    new Empresa("Fruites Maresme", "Av. del Mar 45, Mataró")
];

let paquets = [
    new Paquet(empreses[0], empreses[1], 12.5),
    new Paquet(empreses[1], empreses[2], 8),
    new Paquet(empreses[2], empreses[0], 20),
    new Paquet(empreses[0], empreses[2], 5.75)
];

// 4. Programa
function programaPaqueteria() {
    console.log("--- Empreses ---");
    llistarEmpreses(empreses);
    console.log("--- Paquets ---");
    llistarPaquets(paquets);

    paquets[0].lliuramentFet();
    paquets[2].lliuramentFet();

    console.log("--- Empreses després dels lliuraments ---");
    llistarEmpreses(empreses);
}

// Exercicis que podeu fer vosaltres

// Exercici 1: Fer un llistat de les empreses que tenen deutes pendents.
function empresesAmbDeute() {
    console.log("--- Empreses amb deutes pendents ---");
    let n = 0;
    for (let i = 0; i < empreses.length; i++) {
        if (empreses[i].deute > 0) {
            console.log(empreses[i].nom + " deu " + empreses[i].deute + "€");
            n++;
        }
    }
    if (n === 0) {
        console.log("Cap empresa té deutes pendents.");
    }
}

// Exercici 2: Fer un llistat dels paquets pendents de ser lliurats. Aquest llistat ha d'incloure nom de
// l'empresa origen, nom de l'empresa final i cost que té l'enviament del paquet.
function paquetsPendents() {
    console.log("--- Paquets pendents de lliurar ---");
    let n = 0;
    for (let i = 0; i < paquets.length; i++) {
        if (!paquets[i].lliurat) {
            console.log("Origen: " + paquets[i].origen.nom + " | Destinació: " + paquets[i].destinacio.nom + " | Cost: " + paquets[i].cost + "€");
            n++;
        }
    }
    if (n === 0) {
        console.log("No hi ha paquets pendents.");
    }
}
