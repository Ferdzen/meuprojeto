import type { Player } from "../model/Player";

const save = async (player?: Player) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(player),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const update = async (player?: Player, idPlayer?: number) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player/${idPlayer}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(player),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const deleteById = async (idPlayer?: number) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player/${idPlayer}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`
        },
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}


const listar = async () => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player/list`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    }).then(response => response.json())
        .then(data => {
            return data
        })
        .catch(error => console.error('Error:', error));
}

const playerService = {
    save,
    update,
    deleteById,
    listar,
}

export default playerService;