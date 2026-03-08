let alertaEditant = null;

async function carregarAlertes() {

    const resposta = await fetch('/api/alertes');
    const alertes = await resposta.json();

    const container = document.getElementById("alertes");
    container.innerHTML = "";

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

function editarAlerta(id, tipus, nivell, area, descripcio) {

    alertaEditant = id;

    document.getElementById("tipus").value = tipus;
    document.getElementById("nivell").value = nivell;
    document.getElementById("area").value = area;
    document.getElementById("descripcio").value = descripcio;

}


async function crearAlerta(event) {

    event.preventDefault();

    const alerta = {

        tipus: document.getElementById("tipus").value,
        nivell: document.getElementById("nivell").value,
        area: document.getElementById("area").value,
        descripcio: document.getElementById("descripcio").value,
        activa: true

    };

    if (alertaEditant) {

        await fetch(`/api/alertes/${alertaEditant}`, {

            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(alerta)

        });

        alertaEditant = null;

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



async function eliminarAlerta(id) {

    await fetch(`/api/alertes/${id}`, {

        method: "DELETE"
        });

    carregarAlertes();
}



document.getElementById("formAlerta").addEventListener("submit", crearAlerta);

carregarAlertes();

