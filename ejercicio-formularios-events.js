// ejercicio-formularios-events:
// A partir de la pàgina web que teniu a la pàgina següent, poseu JavaScript per a què:
// a) Quan es faci clic sobre l'enllaç, s'oculti el paràgraf. (pista: propietat style)
// b) Quan es torni a fer clic sobre l'enllaç, es mostri una altra vegada el text ocultat.
// c) Quan s'oculta el text, ha de canviar el missatge de l'enllaç associat (pista: propietat innerHTML)
// (per exemple si al començament posa JavaScript, quan es cliqui es pot canviar per Prem per veure i,
// de nou, al clicar es torna a canviar i es torna a posar JavaScript)

function amagarMostrar() {
	var text = document.getElementById("text");
	var enllac = document.getElementById("enllac");

	if (text.style.display == "none") {
		// b) tornar a mostrar el text
		text.style.display = "block";
		// c) tornar a posar el missatge original
		enllac.innerHTML = "JavaScript";
	} else {
		// a) ocultar el paràgraf
		text.style.display = "none";
		// c) canviar el missatge de l'enllaç
		enllac.innerHTML = "Prem per veure";
	}
}
