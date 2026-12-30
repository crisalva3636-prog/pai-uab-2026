// Exercici 6.2:
// Afegeix JavaScript al codi HTML de l'exercici anterior de manera que quan es cliqui el botó:

// a) Del formulari i mostri a la consola els continguts dels dos camps del formulari.
function executarF1() {
	var nom = document.getElementById("nom").value;
	var cognom = document.getElementById("cognom").value;
	console.log("First name: " + nom);
	console.log("Last name: " + cognom);
}

// b) Del formulari ii mostri a la consola quin valor hi ha seleccionat
// (recorda que els radiobuttons són excloents).
function executarF2() {
	var opcions = document.getElementsByName("resposta");
	for (var i = 0; i < opcions.length; i++) {
		if (opcions[i].checked) {
			console.log("Valor seleccionat: " + opcions[i].value);
		}
	}
}

// c) Del formulari iii mostri a la consola quins valors estan seleccionats.
function executarF3() {
	var opcions = document.getElementsByName("opcio");
	var algun = false;
	for (var i = 0; i < opcions.length; i++) {
		if (opcions[i].checked) {
			console.log("Seleccionat: " + opcions[i].value);
			algun = true;
		}
	}
	if (!algun) {
		console.log("No hi ha cap valor seleccionat");
	}
}

// d) Del formulari iv mostri a la consola el valor del tercer element de la llista desplegable.
function executarF4() {
	var llista = document.getElementById("llista");
	console.log("Tercer element de la llista: " + llista.options[2].value);
}


// Exercici 6.3:

// a) Modifica el formulari i del primer exercici de manera que al carregar-se no presenti valors per
// defecte, tingui un nou camp de text per el correu electrònic i que el focus estigui en aquest tercer
// element.
function posarFocus() {
	document.getElementById("correu").focus();
}

// b) Afegeix codi JavaScript per tal que, al clicar el botó comprovi si el correu electrònic és correcte.
// Si no ho és, ha de mostrar un missatge per pantalla avisant que el correu no és vàlid i ha d'esborrar
// el text proporcionat. Assumint que el domini serà correcte, només caldrà comprovar si existeix el
// caràcter @ (feu servir el mètode indexOf() dels strings).

// c) Afegeix codi JavaScript per tal que, al fer click sobre el botó, mostri sota el formulari el
// missatge "Processant la seva petició" i desactivi el botó per evitar peticions repetides.
function executarF1b() {
	var correu = document.getElementById("correu");

	// b) comprovar el correu
	if (correu.value.indexOf("@") == -1) {
		alert("El correu electrònic no és vàlid");
		correu.value = "";
		correu.focus();
	} else {
		// c) missatge sota el formulari i desactivar el botó
		document.getElementById("missatge").innerHTML = "Processant la seva petició";
		document.getElementById("botoEnviar").disabled = true;
	}
}
