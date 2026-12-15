// Exercici 5.1
// A partir de la pàgina web proporcionada (ex5_1.html) fes servir el DOM per mostrar per pantalla amb la 
// funció alert() la següent informació: 
// a. Número d'enllaços que hi ha a la pàgina. 
// b. Adreça (URL) del penúltim enllaç. 
// c. Numero d'enllaços que ho fan a http://www.uab.cat 
// d. Número d'enllaços al tercer paràgraf.
function e51a(){
	var enllacos = document.getElementsByTagName("a");
	alert("Número d'enllaços: " + enllacos.length);
}

function e51b(){
	var enllacos = document.getElementsByTagName("a");
	alert("URL del penúltim enllaç: " + enllacos[enllacos.length - 2].getAttribute("href"));
}

function e51c(){
	var enllacos = document.getElementsByTagName("a");
	var comptador = 0;
	for (var i = 0; i < enllacos.length; i++) {
		var url = enllacos[i].getAttribute("href");
		if (url == "http://www.uab.cat" || url == "http://www.uab.cat/") {
			comptador++;
		}
	}
	alert("Enllaços a http://www.uab.cat: " + comptador);
}

function e51d(){
	var tercer = document.getElementById("aquest");
	alert("Enllaços al tercer paràgraf: " + tercer.getElementsByTagName("a").length);
}

// Exercici 5.2
// A partir de la pàgina web proporcionada (Ex5_1.html) afegeix un paràgraf nou, amb el text “Hola món!”: 
// a. Al final de dels paràgrafs existents. 
// b. Entre el segon i el tercer paràgraf.
function crearParagraf(){
	var nou = document.createElement("p");
	nou.appendChild(document.createTextNode("Hola món!"));
	return nou;
}

function e52a(){
	var titolLlista = document.getElementsByTagName("h2")[1];
	titolLlista.parentNode.insertBefore(crearParagraf(), titolLlista);
}

function e52b(){
	var tercer = document.getElementById("aquest");
	tercer.parentNode.insertBefore(crearParagraf(), tercer);
}

// Exercici 5.3
// Afegeix codi JavaScript al fitxer proporcionat (Ex5_4.html) per tal insereixi un nou element a la llista, en 
// penúltima posició, amb el text “Salve Mundi!”. A més cal canviar l’estil per defecte de tota la llista i fer 
// que no es mostrin els puntets al començament de cada element.
function e53a(){
	var llista = document.getElementById("llista");
	var nouItem = document.createElement("li");
	nouItem.appendChild(document.createTextNode("Salve Mundi!"));
	llista.insertBefore(nouItem, llista.lastElementChild);
}

function e53b(){
	var llista = document.getElementById("llista");
	llista.style.listStyleType = "none";
}

function e53c(){
	var elements = document.getElementById("llista").getElementsByTagName("li");
	var text = "";
	for (var i = 0; i < elements.length; i++) {
		text += (i + 1) + ". " + elements[i].textContent + "\n";
	}
	alert(text);
}

// Exercici 5.4
// Al document html tens un botó per a aquest exercici que es diu Amagar paràgraf. Quan es cliqui aquest 
// botó, cal amagar el paràgraf 2 (display: none) i canviar el text del botó per a que digui Mostrar paràgraf. 
// Al clicar de nou el botó es desfan els canvis. Es torna a mostrar el paràgraf i al botó torna a posar 
// Amagar paràgraf.
function e54(){
	var paragraf2 = document.getElementsByTagName("p")[1];
	var boto = document.getElementById("mostraAmaga");
	if (paragraf2.style.display == "none") {
		paragraf2.style.display = "";
		boto.textContent = "Amagar paràgraf";
	} else {
		paragraf2.style.display = "none";
		boto.textContent = "Mostrar paràgraf";
	}
}
