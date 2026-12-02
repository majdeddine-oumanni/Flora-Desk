import { createPlant, updatePlant, deletePlant } from "../services/plantsService.js";

const DEFAULT_PLANT_IMAGE =
  "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=600&q=80";

function getFormFields(form) {
  return {
    name: form.querySelector("#plant-name, #modal-plant-name"),
    scientificName: form.querySelector("#plant-scientific-name, #modal-scientific-name"),
    category: form.querySelector("#plant-category, #modal-category"),
    exposition: form.querySelector("#plant-exposition, #modal-exposure"),
    watering: form.querySelector("#plant-watering, #modal-watering"),
    quantity: form.querySelector("#plant-quantity, #modal-quantity"),
    price: form.querySelector("#plant-price, #modal-price"),
    image: form.querySelector("#plant-image, #modal-image"),
    submitBtn: form.querySelector("#save-plant-btn, #modal-submit-btn"),
    feedback: form.querySelector("#form-feedback"),
  };
}

function showError(input, errorIds, message) {
  if (!input) return;
  const errorEl = errorIds.map((id) => document.getElementById(id)).find(Boolean);

  if (message) {
    input.classList.add("input-error");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove("hidden");
    }
  } else {
    input.classList.remove("input-error");
    if (errorEl) {
      errorEl.classList.add("hidden");
    }
  }
}

function showMessage(feedbackEl, type, text) {
  if (!feedbackEl) return;

  feedbackEl.classList.remove("hidden", "form-feedback-success", "form-feedback-error");
  if (type === "success") {
    feedbackEl.classList.add("form-feedback-success");
  } else {
    feedbackEl.classList.add("form-feedback-error");
  }
  feedbackEl.textContent = text;
}

function clearMessage(feedbackEl) {
  if (!feedbackEl) return;
  feedbackEl.classList.add("hidden");
  feedbackEl.classList.remove("form-feedback-success", "form-feedback-error");
  feedbackEl.textContent = "";
}

export function updateImagePreview(url) {
  const previewImg = document.getElementById("image-preview");
  const placeholder = document.getElementById("image-preview-placeholder");
  if (!previewImg || !placeholder) return;

  const trimmed = (url || "").trim();
  if (!trimmed) {
    previewImg.src = "";
    previewImg.classList.add("hidden");
    placeholder.classList.remove("hidden");
    return;
  }

  previewImg.onload = () => {
    previewImg.classList.remove("hidden");
    placeholder.classList.add("hidden");
  };
  previewImg.onerror = () => {
    previewImg.classList.add("hidden");
    placeholder.classList.remove("hidden");
  };
  previewImg.src = trimmed;
}

// validateing the form inputs and return a plant object or null if invalid
function readAndValidateForm(form) {
  const fields = getFormFields(form);
  clearMessage(fields.feedback);

  const name = fields.name.value.trim();
  const scientificName = fields.scientificName.value.trim();
  const category = fields.category.value.trim();
  const exposition = fields.exposition.value.trim();
  const watering = fields.watering.value.trim();
  const quantity = Number(fields.quantity.value);
  const price = Number(fields.price.value);
  const image = fields.image.value.trim();

  let isValid = true;

  if (!name) {
    showError(fields.name, ["error-name", "error-plant-name"], "Common name is required.");
    isValid = false;
  } else {
    showError(fields.name, ["error-name", "error-plant-name"], "");
  }

  if (!category) {
    showError(fields.category, ["error-category"], "Please select a category.");
    isValid = false;
  } else {
    showError(fields.category, ["error-category"], "");
  }

  if (!exposition) {
    showError(fields.exposition, ["error-exposition", "error-exposure"], "Please select sun exposure.");
    isValid = false;
  } else {
    showError(fields.exposition, ["error-exposition", "error-exposure"], "");
  }

  if (!watering) {
    showError(fields.watering, ["error-watering"], "Please select watering frequency.");
    isValid = false;
  } else {
    showError(fields.watering, ["error-watering"], "");
  }

  if (fields.quantity.value === "" || Number.isNaN(quantity) || quantity < 0) {
    showError(fields.quantity, ["error-quantity"], "Quantity must be 0 or higher.");
    isValid = false;
  } else {
    showError(fields.quantity, ["error-quantity"], "");
  }

  if (fields.price.value === "" || Number.isNaN(price) || price <= 0) {
    showError(fields.price, ["error-price"], "Price must be greater than 0.");
    isValid = false;
  } else {
    showError(fields.price, ["error-price"], "");
  }

  if (!isValid) return null;

  return {
    name,
    scientificName,
    category,
    exposition,
    watering,
    quantity,
    price,
    image: image || DEFAULT_PLANT_IMAGE,
  };
}

// opening the modal and fill the inputs with the selected plant
export function openEditModal(plant) {
  const modal = document.getElementById("plant-modal");
  const form = document.getElementById("plant-form");
  const modalTitle = document.getElementById("modal-title");
  if (!modal || !form || !plant) return;

  const fields = getFormFields(form);
  clearMessage(fields.feedback);

  fields.name.value = plant.name || "";
  fields.scientificName.value = plant.scientificName || "";
  fields.category.value = plant.category || "";
  fields.exposition.value = plant.exposition || "";
  fields.watering.value = plant.watering || "";
  fields.quantity.value = plant.quantity ?? "";
  fields.price.value = plant.price ?? "";
  fields.image.value = plant.image || "";

  form.dataset.editingId = plant.id;

  if (modalTitle) {
    modalTitle.textContent = "Edit Plant";
  }
  if (fields.submitBtn) {
    fields.submitBtn.textContent = "Update Plant";
  }

  modal.classList.remove("hidden");
}

// Close the modal and reset the form
export function closeModal() {
  const modal = document.getElementById("plant-modal");
  const form = document.getElementById("plant-form");
  if (!modal || !form) return;

  const fields = getFormFields(form);
  clearMessage(fields.feedback);
  form.reset();
  delete form.dataset.editingId;

  showError(fields.name, ["error-name", "error-plant-name"], "");
  showError(fields.category, ["error-category"], "");
  showError(fields.exposition, ["error-exposition", "error-exposure"], "");
  showError(fields.watering, ["error-watering"], "");
  showError(fields.quantity, ["error-quantity"], "");
  showError(fields.price, ["error-price"], "");

  modal.classList.add("hidden");
}

// Create a new plant
export async function createElement(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const fields = getFormFields(form);
  const plantData = readAndValidateForm(form);
  if (!plantData) return null;

  const newPlant = {
    id: `plt-${Date.now().toString().slice(-6)}`,
    ...plantData,
  };

  if (fields.submitBtn) {
    fields.submitBtn.disabled = true;
    fields.submitBtn.textContent = "Saving...";
  }

  try {
    const createdPlant = await createPlant(newPlant);
    form.reset();
    updateImagePreview("");
    showMessage(
      fields.feedback,
      "success",
      `${createdPlant.name} has been added to your inventory!`
    );
    return createdPlant;
  } catch (error) {
    showMessage(
      fields.feedback,
      "error",
      "Could not save plant. Make sure json-server is running (npm run server)."
    );
    return null;
  } finally {
    if (fields.submitBtn) {
      fields.submitBtn.disabled = false;
      fields.submitBtn.textContent = "Save Plant to Inventory";
    }
  }
}

// Update an existing plant
export async function updateElement(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const fields = getFormFields(form);
  const id = form.dataset.editingId;
  if (!id) return null;

  const plantData = readAndValidateForm(form);
  if (!plantData) return null;

  const updatedPlant = {
    id,
    ...plantData,
  };

  if (fields.submitBtn) {
    fields.submitBtn.disabled = true;
    fields.submitBtn.textContent = "Updating...";
  }

  try {
    const result = await updatePlant(updatedPlant, id);
    closeModal();
    return result;
  } catch (error) {
    showMessage(
      fields.feedback,
      "error",
      "Could not update plant. Make sure json-server is running (npm run server)."
    );
    return null;
  } finally {
    if (fields.submitBtn) {
      fields.submitBtn.disabled = false;
      fields.submitBtn.textContent = "Update Plant";
    }
  }
}

// Delete a plant after user confirmation
export async function deleteElement(id, plantName) {
  const confirmed = confirm(`Are you sure you want to delete "${plantName}"?`);
  if (!confirmed) return false;

  try {
    await deletePlant(id);
    return true;
  } catch (error) {
    alert("Could not delete plant. Make sure json-server is running (npm run server).");
    return false;
  }
}
