const url = "http://localhost:3000/plants";

export async function getPlants() {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Failed to fetch plants: ", error);
        throw error;
    }
}

