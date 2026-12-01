import { plantsLoading } from "./ui/inventory.js";
import { getPlants } from "./services/plantsService.js";
import { alertItemsLoading } from "./ui/dashboard.js";
import { createElement, updateImagePreview } from "./ui/modal.js";

document.addEventListener("DOMContentLoaded", async () => {
  // Date formatting (Dashboard page)
  const dateEl = document.getElementById("date");
  if (dateEl) {
    const today = new Date();
    const formatted = today.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    dateEl.textContent = formatted;
  }

  // Add New Plant form submit & live image preview
  const plantForm = document.getElementById("plant-form");
  if (plantForm) {
    const imageInput = plantForm.querySelector("#plant-image, #modal-image");
    if (imageInput) {
      imageInput.addEventListener("input", (event) => {
        updateImagePreview(event.target.value);
      });
    }

    plantForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const createdPlant = await createElement(event);

      // If created from the inventory modal, refresh the inventory grid
      if (createdPlant && document.querySelector(".cards-container")) {
        try {
          const updatedPlants = await getPlants();
          plantsLoading(updatedPlants);
        } catch (error) {
          console.error("Failed to refresh inventory after creation:", error);
        }
      }
    });
  }

  // Load plants for Dashboard & Inventory pages
  const needsPlantsData =
    document.querySelector(".cards-container") ||
    document.querySelector(".alert-items-container") ||
    document.getElementById("plantVarietie");

  if (!needsPlantsData) return;

  try {
    const plants = await getPlants();

    plantsLoading(plants);

    const alertPlants = plants.filter((plant) => plant.quantity <= 5);
    alertItemsLoading(alertPlants);

    /////////// Dashboard Stats rendering /////////////
    const plantVarietieEl = document.getElementById("plantVarietie");
    if (plantVarietieEl) {
      const uniquePlants = new Set(plants.map((plant) => plant.category));
      plantVarietieEl.textContent = uniquePlants.size;
    }

    const totalStockEl = document.getElementById("totalStock");
    if (totalStockEl) {
      const totalItemsInStock = plants.reduce((sum, plant) => sum + Number(plant.quantity), 0);
      totalStockEl.textContent = totalItemsInStock;
    }

    const stockValueEl = document.getElementById("stock-value");
    if (stockValueEl) {
      const stockValue = plants.reduce(
        (sum, plant) => sum + Number(plant.quantity) * Number(plant.price),
        0
      );
      stockValueEl.innerHTML = `${stockValue} <span class="text-lg font-semibold text-forest-800">DH</span>`;
    }

    const alertPlantsEl = document.querySelector("#alert-plants");
    if (alertPlantsEl) {
      alertPlantsEl.textContent = alertPlants.length;
    }
  } catch (error) {
    console.error("Unable to load plants data:", error);
  }
});
