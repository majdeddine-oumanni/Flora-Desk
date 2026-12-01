import { plantsLoading } from "./ui/inventory.js"
import { getPlants } from "./services/plantsService.js";
import { alertItemsLoading } from "./ui/dashboard.js";

const plants = await getPlants();

document.addEventListener("DOMContentLoaded", plantsLoading(plants));

let alertPlants = plants.filter(plant => plant.quantity < 5);

document.addEventListener("DOMContentLoaded", alertItemsLoading(alertPlants));

/////////// Dashboard Stats rendering /////////////

// Plant varieties in inventory

let uniquePlants = new Set(plants.map(plant => plant.category));

let totalTypes = uniquePlants.size;

document.getElementById("plantVarietie").textContent = totalTypes;

// Total Stock

const totalItemsInStock = plants.reduce((sum, plant) => sum + plant.quantity, 0);

document.getElementById("totalStock").textContent = totalItemsInStock;


// Stock Value

const stockValue = plants.reduce((sum, plant) => sum + (plant.quantity * plant.price), 0);

document.getElementById("stock-value").textContent = stockValue;


// Critical Stock

document.querySelector('#alert-plants').textContent = alertPlants.length;

// Date formating

const today = new Date();

const formatted = today.toLocaleDateString('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});


document.getElementById("date").textContent = formatted;
