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

export async function createPlant(plant) {
    try {
        const response = await fetch(url, {

            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(plant)
        })

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status} ${response.statusText}`);
        }
        const result = await response.json();

        return result;


    } catch (error) {
        console.error("Failed to create plant: ", error);
        throw error;
    }
}

export async function updatePlant(plant, id) {
    try {

        const response = await fetch(`${url}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(plant)
        })

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status} ${response.statusText}`);
        }

        const result = await response.json();

        return result;


    } catch (error) {
        console.error("Failed to update plant: ", error);
        throw error;
    }
}

export async function deletePlant(id) {
    try {
        const response = await fetch(`${url}/${id}`,
            {
                method: "DELETE"
            }
        );
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status} ${response.statusText}`);
        }

        const result = await response.json();

        return result;

    } catch (error) {
        console.error("Failed to delete plant: ", error);
        throw error;
    }
}

export async function searchByName(name) {
    try {
        const response = await fetch(`${url}?q=${encodeURIComponent(name)}`);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status} ${response.statusText}`);
        }

        const result = await response.json();

        return result;

    }catch(error){
        console.error("research was failed : ", error);
        throw error;
    }
    
}

export async function filterPlants(query = "", category = "all", sortValue = "name-asc") {
    try {
        const params = new URLSearchParams();

        if (query) {
            params.append("q", query);
        }

        if (category && category !== "all") {
            params.append("category", category);
        }

        if (sortValue) {
            const [sortField, sortOrder] = sortValue.split("-");
            params.append("_sort", sortField);
            params.append("_order", sortOrder);
        }

        const response = await fetch(`${url}?${params.toString()}`);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status} ${response.statusText}`);
        }

        const result = await response.json();
        return result;
    } catch (error) {
        console.error("Failed to filter plants: ", error);
        throw error;
    }
}