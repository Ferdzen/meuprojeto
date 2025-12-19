import type { Campaign } from "../model/Campaign";

const save = async (campaign?: Campaign) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/campaign`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(campaign),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const update = async (campaign?: Campaign, idCampaign?: number) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/campaign/${idCampaign}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(campaign),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const deleteById = async (idCampaign?: number) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/campaign/${idCampaign}`, {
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

const listarCampanha = async () => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/campaign`, {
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

const listarPlayersCampanha = async (idCampaign?: number) => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/player/campaign/${idCampaign}`, {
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

const listarSistema = async () => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/system_campaign`, {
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


const campaignService = {
    save,
    update,
    deleteById,
    listarCampanha,
    listarPlayersCampanha,
    listarSistema,
}

export default campaignService;