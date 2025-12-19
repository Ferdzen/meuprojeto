import type { PlayerItem } from "../model/PlayerItem";
import type { PlayerMagic } from "../model/PlayerMagic";



const listarMagias = async (idPlayer: Number) => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player-magics/player/${idPlayer}`, {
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

const saveMagia = async (magicPlayer: PlayerMagic) => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player-magics`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(magicPlayer),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}


const deleteMagiaById = async (idPlayer: Number) => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player-magics/${idPlayer}`, {
        method: "DELETE",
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


//// SECAO ITENS
const listarItens = async (idPlayer?: number) => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player-items/player/${idPlayer}`, {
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

const saveItem = async (playerItem?: PlayerItem) => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player-items`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(playerItem),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const updateItem = async (playerItem?: PlayerItem) => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player-items/quantity`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(playerItem),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const deleteItemById = async (idPlayerItem?: number) => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player-items/${idPlayerItem}`, {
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




const tableService = {
    saveItem,
    saveMagia,
    updateItem,
    deleteItemById,
    deleteMagiaById,
    listarItens,
    listarMagias,
}

export default tableService;