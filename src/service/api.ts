import { toast } from "sonner";

const API_URL = "http://localhost:9995/api";

export const apiFetch = async (
    endpoint: string,
    options: RequestInit = {}
) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
    });

    if (response.status === 401) {
        localStorage.clear();

        toast.error("Sessão expirada. Faça login novamente.");

        setTimeout(() => {
            window.location.href = "/login";
        }, 1500);

        throw new Error("Unauthorized");
    }

    return response;
};
