import { plantsLoading } from "./ui/inventory.js";
import { getPlants, searchByName } from "./services/plantsService.js";
import { alertItemsLoading } from "./ui/dashboard.js";
import {
  createElement,
  updateElement,
  deleteElement,
  openEditModal,
  closeModal,
  updateImagePreview,
} from "./ui/modal.js";

let allPlants = [];

document.addEventListener("DOMContentLoaded", async () => {
  // Date formatting (Dashboard page)
  const dateEl = document.getElementById("date");
  if (dateEl) {
    const today = new Date();
    dateEl.textContent = today.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  // Modal close buttons
  const closeBtn = document.getElementById("modal-close-btn");
  const cancelBtn = document.getElementById("modal-cancel-btn");
  const modalBackdrop = document.getElementById("plant-modal");

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (cancelBtn) cancelBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) closeModal();
    });
  }

  // Open Edit modal or Delete plant when clicking card action buttons
  const cardsContainer = document.querySelector(".cards-container");
  if (cardsContainer) {
    cardsContainer.addEventListener("click", async (event) => {
      const editBtn = event.target.closest(".edit-btn");
      if (editBtn) {
        const plantId = editBtn.dataset.id;
        const selectedPlant = allPlants.find((plant) => plant.id === plantId);
        if (selectedPlant) {
          openEditModal(selectedPlant);
        }
        return;
      }

      const deleteBtn = event.target.closest(".delete-btn");
      if (deleteBtn) {
        const plantId = deleteBtn.dataset.id;
        const selectedPlant = allPlants.find((plant) => plant.id === plantId);
        const plantName = selectedPlant ? selectedPlant.name : "this plant";

        const deleted = await deleteElement(plantId, plantName);
        if (deleted) {
          allPlants = await getPlants();
          plantsLoading(allPlants);
        }
      }
    });
  }

  // Handle Add / Edit form submit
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

      // If editingId is set, update existing plant; otherwise create new plant
      if (plantForm.dataset.editingId) {
        const updated = await updateElement(event);
        if (updated) {
          allPlants = await getPlants();
          plantsLoading(allPlants);
        }
      } else {
        const created = await createElement(event);
        if (created && cardsContainer) {
          allPlants = await getPlants();
          plantsLoading(allPlants);
        }
      }
    });
  }

  // Load plants for Dashboard & Inventory pages
  const needsPlantsData =
    cardsContainer ||
    document.querySelector(".alert-items-container") ||
    document.getElementById("plantVarietie");

  if (!needsPlantsData) return;

  try {
    allPlants = await getPlants();

    plantsLoading(allPlants);

    const alertPlants = allPlants.filter((plant) => plant.quantity <= 5);
    alertItemsLoading(alertPlants);

    // Dashboard stats
    const plantVarietieEl = document.getElementById("plantVarietie");
    if (plantVarietieEl) {
      const uniqueCategories = new Set(allPlants.map((plant) => plant.category));
      plantVarietieEl.textContent = uniqueCategories.size;
    }

    const totalStockEl = document.getElementById("totalStock");
    if (totalStockEl) {
      const totalItems = allPlants.reduce((sum, plant) => sum + Number(plant.quantity), 0);
      totalStockEl.textContent = totalItems;
    }

    const stockValueEl = document.getElementById("stock-value");
    if (stockValueEl) {
      const totalValue = allPlants.reduce(
        (sum, plant) => sum + Number(plant.quantity) * Number(plant.price),
        0
      );
      stockValueEl.innerHTML = `${totalValue} <span class="text-lg font-semibold text-forest-800">DH</span>`;
    }

    const alertPlantsEl = document.querySelector("#alert-plants");
    if (alertPlantsEl) {
      alertPlantsEl.textContent = alertPlants.length;
    }
  } catch (error) {
    console.error("Unable to load plants data:", error);
  }
});

const searchInput = document.getElementById("plant-search");
let foundedItems = [];
searchInput.addEventListener("keydown", async (e)=>{
  if(searchInput.value){
    if(e.key === 'Enter'){
      foundedItems = await searchByName(searchInput.value);
      plantsLoading(foundedItems);
    }
  }
})