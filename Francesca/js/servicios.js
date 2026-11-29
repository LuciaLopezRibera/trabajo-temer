//JavaScript de servicios. Responsable: Francesca González Marcet

//Datos de las fichas técnicas. 
const equipos = {
    estaca:{
        nombre: "Estaca sensorial", // Nombre del equipo. Lo voy a poner como título de la ficha
        imagen: "../img/estaca.jpg", // Ruta de la imagen del equipo
        ficha: ["Mide la humedad del suelo, la temperatura del suelo y el nivel de nutrientes.",
            "Puede medir hasta 30 cm de profundidad.",
            "Se alimenta mediante un panel solar integrado y una batería recargable, con una autonomía de hasta 30 días sin sol.",
            "Envía datos al nodo de conexión de forma inalámbrica, con un alcance de hasta 300 m.",
            "Dispone de una carcasa que la protege de la lluvia y del riego." 
        ]
    },
    nodo:{
        nombre: "Nodo de conexión",
        imagen: "../img/hub.jpg",
        ficha: ["Recoge los datos de las estacas sensoriales y de las cámaras y los envía a la nube.",
            "Puede tener hasta 20 equipos conectados.",
            "Se alimenta mediante un panel solar integrado y una batería de respaldo.",
            "Dispone de una carcasa que lo protege de la lluvia."
        ]
    },
    camara:{
        nombre: "Cámara",
        imagen: "../img/camara.jpg",
        ficha:[
            "Ofrece imagen en directo.",
            "Posee visión nocturna con infrarojos.",
            "Se alimenta mediante un panel solar integrado y una batería recargable, con una autonomía de hasta 30 días sin sol.",
            "Envía datos al nodo de conexión de forma inalámbrica, con un alcance de hasta 300 m."
        ]
    }
};


let zona = document.getElementById("zona-equipo"); //varible para la zona donde voy a arrastrar los equipos
let nombres = document.querySelectorAll(".nombre-equipo"); //todos los que son de clase nombre-equipo


for (const n of nombres){
    n.draggable = true; // Hago que cada nombre se pueda arrastrar
    n.addEventListener("dragstart", al_mover);
}

function al_mover(e) {
		e.dataTransfer.setData("text/plain", e.target.id);
}

//Prevenir la acción por defecto del navegador
zona.addEventListener("dragenter",function (e) { e.preventDefault();});
zona.addEventListener("dragover",function (e) { e.preventDefault();});
zona.addEventListener("drop",soltar);

function soltar(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain"); // Obtengo el id del elemento que he arrastrado
    const nombre = document.getElementById(id); // Con el id obtengo el elemento
    if(!nombre) return;
    this.style.backgroundColor = "";
    ficha_equipo(nombre.getAttribute("data-equipo")); //Función para mostrar la imagen y la ficha del equipo
}

function ficha_equipo(tipo) {
    const equipo = equipos[tipo];
    
    for (const ficha_vieja of zona.querySelectorAll(".contenido-zona, .aviso")) {
        ficha_vieja.remove(); //Borro la ficha que había en la zona
    }

    const contenedor = document.createElement("div"); //Creo el contenedor de la ficha
    contenedor.setAttribute("class","contenido-zona");

    const titulo = document.createElement("h3"); //Creo el título de la ficha
    titulo.innerHTML = equipo.nombre; //Asigno como título el nombre del equipo

    const contenido = document.createElement("div"); //Contenido de la ficha
    contenido.setAttribute("class", "contenido-ficha");

    const caja = document.createElement("div"); //Imagen del equipo
	caja.setAttribute("class", "imagen-equipo");
	const img = document.createElement("img");
	img.setAttribute("src", equipo.imagen);
	img.setAttribute("alt", equipo.nombre);
	caja.appendChild(img);

    const lista = document.createElement("ul");
	for (const linea of equipo.ficha) {
		const li = document.createElement("li");
		li.innerHTML = linea;
		lista.appendChild(li);
	}

    contenido.appendChild(caja);
	contenido.appendChild(lista);
	contenedor.appendChild(titulo);
	contenedor.appendChild(contenido);
	zona.appendChild(contenedor);
	zona.style.backgroundColor = "#ffffff"; //Cuando hay una ficha en la zona, el fondo lo pongo en blanco

    //Marco el elemento del cual estoy viendo la ficha
    for (const n of nombres) {
		if (n.getAttribute("data-equipo") === tipo) {
			n.style.backgroundColor = "#9cc488";
		} else {
			n.style.backgroundColor = "";
		}
	}
}