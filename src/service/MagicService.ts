import type { Magic } from "../model/Magic";

const save = async (magic?: Magic) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/magic`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(magic),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const update = async (magic?: Magic, idMagic?: number) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/magic/${idMagic}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(magic),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const deleteById = async (idMagic?: number) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/magic/${idMagic}`, {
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
    return await fetch(`http://localhost:9995/api/magic`, {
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

const magicService = {
    save,
    update,
    deleteById,
    listar,
}

export default magicService;