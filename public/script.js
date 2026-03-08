let alertaEditant = null;

// Funcio per carregar les alertes des del servidor
async function carregarAlertes() {
    //peticio al servidor
    const resposta = await fetch('/api/alertes');
    const alertes = await resposta.json(); //Conversió a JSON

    const container = document.getElementById("alertes");
    container.innerHTML = "";

    // Recorrem les alertes i les mostrem al HTML
    alertes.forEach(alerta => {

        const div = document.createElement("div");

        div.innerHTML = `
            <h3>${alerta.tipus}</h3>
            <p>Nivell: ${alerta.nivell}</p>
            <p>Area: ${alerta.area}</p>
            <p>${alerta.descripcio}</p>

            <button onclick="editarAlerta('${alerta._id}', '${alerta.tipus}', '${alerta.nivell}', '${alerta.area}', '${alerta.descripcio}')">
            Editar
            </button>

            <button onclick="eliminarAlerta('${alerta._id}')">
            Eliminar
            </button>
            <hr>
                `;

        container.appendChild(div);
    });
}

// Funció per editar una alerta
function editarAlerta(id, tipus, nivell, area, descripcio) {

    alertaEditant = id;

    document.getElementById("tipus").value = tipus;
    document.getElementById("nivell").value = nivell;
    document.getElementById("area").value = area;
    document.getElementById("descripcio").value = descripcio;

}

// Funció crear Alerta
async function crearAlerta(event) {

    event.preventDefault();

    // Creem un objecte alerta amb les dades del formulari
    const alerta = {

        tipus: document.getElementById("tipus").value,
        nivell: document.getElementById("nivell").value,
        area: document.getElementById("area").value,
        descripcio: document.getElementById("descripcio").value,
        activa: true

    };
    // Si estem editant una alerta, fem un PUT per actualitzar-la
    if (alertaEditant) {

        await fetch(`/api/alertes/${alertaEditant}`, {

            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(alerta)

        });

        alertaEditant = null;
        // Si no, fem un POST per crear una nova alerta
    } else {

        await fetch('/api/alertes', {

            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(alerta)

        });

    }

    document.getElementById("formAlerta").reset();

    carregarAlertes();
}


// Funció Eliminar alerta
async function eliminarAlerta(id) {

    await fetch(`/api/alertes/${id}`, {

        method: "DELETE"
        });

    carregarAlertes();
}



document.getElementById("formAlerta").addEventListener("submit", crearAlerta);

carregarAlertes();

