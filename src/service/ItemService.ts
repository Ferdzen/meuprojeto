import type { Item } from "../model/Item";


const save = async (item?: Item) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/item`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(item),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const update = async (item?: Item, idItem?: number) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/item/${idItem}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(item),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const deleteById = async (idItem?: number) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/item/${idItem}`, {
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
    return await fetch(`http://localhost:9995/api/item`, {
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

const itemService = {
    save,
    update,
    deleteById,
    listar,
}

export default itemService;