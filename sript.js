// Script para mostrar/ocultar la calaverita y la imagen al hacer click en el botón
// Comentarios en español para facilitar la lectura.

document.addEventListener('DOMContentLoaded', function (){
	// Elementos del DOM
	const calaverita = document.getElementById('calaverita');
	const imagenCont = document.getElementById('imagenMuertos');
	const imgElem = imagenCont ? imagenCont.querySelector('img') : null;
	const btn = document.getElementById('verCalaveritaBtn');

	// Asegurarse que los elementos existen
	if(calaverita){
		calaverita.classList.add('hidden');
		calaverita.setAttribute('aria-hidden', 'true');
	}
	if(imagenCont){
		imagenCont.classList.add('hidden');
		imagenCont.setAttribute('aria-hidden', 'true');
	}

	// Si no hay botón, salir
	if(!btn) return;

	// Manejar el click del botón: mostrar/ocultar la calaverita y la imagen
	btn.addEventListener('click', function(){
		// Determinar si actualmente está oculta la calaverita
		const hidden = calaverita ? (calaverita.classList.contains('hidden') || getComputedStyle(calaverita).display === 'none') : true;

		if(hidden){
			// Mostrar elementos
			if(calaverita){
				calaverita.classList.remove('hidden');
				calaverita.classList.add('visible');
				calaverita.setAttribute('aria-hidden', 'false');
			}
			if(imagenCont){
				imagenCont.classList.remove('hidden');
				imagenCont.classList.add('visible');
				imagenCont.setAttribute('aria-hidden', 'false');
			}
			// Cambiar el texto del botón y atributo aria
			btn.textContent = 'Ocultar calaverita';
			btn.setAttribute('aria-expanded', 'true');
			// Si el botón contiene el atributo data-img, actualizar la ruta de la imagen
			const path = btn.dataset ? btn.dataset.img : null;
			if(path && imgElem) imgElem.src = path;
		}else{
			// Ocultar elementos
			if(calaverita){
				calaverita.classList.remove('visible');
				calaverita.classList.add('hidden');
				calaverita.setAttribute('aria-hidden', 'true');
			}
			if(imagenCont){
				imagenCont.classList.remove('visible');
				imagenCont.classList.add('hidden');
				imagenCont.setAttribute('aria-hidden', 'true');
			}
			// Restaurar texto del botón
			btn.textContent = 'Ver calavera literaria';
			btn.setAttribute('aria-expanded', 'false');
		}
	});
});

