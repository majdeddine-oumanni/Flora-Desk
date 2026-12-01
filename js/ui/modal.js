import { createPlant } from "../services/plantsService.js";

const DEFAULT_PLANT_IMAGE =
  "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=600&q=80";

/**
 * Resolve form field elements regardless of whether #plant-form is on add-plant.html or inventory.html modal.
 */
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


function setFieldError(input, errorIds, message) {
  if (!input) return;

  const errorEl = errorIds
    .map((id) => document.getElementById(id))
    .find(Boolean);

  if (message) {
    input.classList.add("input-error");
    input.setAttribute("aria-invalid", "true");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove("hidden");
    }
  } else {
    input.classList.remove("input-error");
    input.removeAttribute("aria-invalid");
    if (errorEl) {
      errorEl.classList.add("hidden");
    }
  }
}


function showFeedback(feedbackEl, type, htmlMessage) {
  if (!feedbackEl) return;

  feedbackEl.classList.remove("hidden", "form-feedback-success", "form-feedback-error");
  feedbackEl.classList.add(
    type === "success" ? "form-feedback-success" : "form-feedback-error"
  );
  feedbackEl.innerHTML = htmlMessage;
}

function clearFeedback(feedbackEl) {
  if (!feedbackEl) return;
  feedbackEl.classList.add("hidden");
  feedbackEl.classList.remove("form-feedback-success", "form-feedback-error");
  feedbackEl.innerHTML = "";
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

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error("Invalid protocol");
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
  } catch {
    previewImg.classList.add("hidden");
    placeholder.classList.remove("hidden");
  }
}

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}


export async function createElement(event) {
  if (event && typeof event.preventDefault === "function") {
    event.preventDefault();
  }

  const form =
    (event && event.currentTarget instanceof HTMLFormElement
      ? event.currentTarget
      : null) || document.getElementById("plant-form");

  if (!form) return null;

  const fields = getFormFields(form);
  clearFeedback(fields.feedback);

  const name = fields.name?.value.trim() || "";
  const scientificName = fields.scientificName?.value.trim() || "";
  const category = fields.category?.value.trim() || "";
  const exposition = fields.exposition?.value.trim() || "";
  const watering = fields.watering?.value.trim() || "";
  const quantityRaw = fields.quantity?.value.trim() || "";
  const priceRaw = fields.price?.value.trim() || "";
  const image = fields.image?.value.trim() || "";

  let isValid = true;

  if (!name) {
    setFieldError(fields.name, ["error-name", "error-plant-name"], "Common name is required.");
    isValid = false;
  } else {
    setFieldError(fields.name, ["error-name", "error-plant-name"], "");
  }

  setFieldError(fields.scientificName, ["error-scientific-name"], "");

  if (!category) {
    setFieldError(fields.category, ["error-category"], "Please select a plant category.");
    isValid = false;
  } else {
    setFieldError(fields.category, ["error-category"], "");
  }

  if (!exposition) {
    setFieldError(fields.exposition, ["error-exposition", "error-exposure"], "Please select sun exposure.");
    isValid = false;
  } else {
    setFieldError(fields.exposition, ["error-exposition", "error-exposure"], "");
  }

  if (!watering) {
    setFieldError(fields.watering, ["error-watering"], "Please select watering frequency.");
    isValid = false;
  } else {
    setFieldError(fields.watering, ["error-watering"], "");
  }

  const quantityNum = Number(quantityRaw);
  if (quantityRaw === "" || !Number.isInteger(quantityNum) || quantityNum < 0) {
    setFieldError(fields.quantity, ["error-quantity"], "Quantity must be 0 or higher.");
    isValid = false;
  } else {
    setFieldError(fields.quantity, ["error-quantity"], "");
  }

  const priceNum = Number(priceRaw);
  if (priceRaw === "" || Number.isNaN(priceNum) || priceNum <= 0) {
    setFieldError(fields.price, ["error-price"], "Price must be greater than 0.");
    isValid = false;
  } else {
    setFieldError(fields.price, ["error-price"], "");
  }

  if (image && !isValidHttpUrl(image)) {
    setFieldError(fields.image, ["error-image"], "Please enter a valid http/https image URL.");
    isValid = false;
  } else {
    setFieldError(fields.image, ["error-image"], "");
  }

  if (!isValid) {
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return null;
  }

  const newPlant = {
    id: `plt-${Date.now().toString().slice(-6)}`,
    name,
    scientificName,
    category,
    exposition,
    watering,
    quantity: quantityNum,
    price: priceNum,
    image: image || DEFAULT_PLANT_IMAGE,
  };

  const submitBtn = fields.submitBtn;
  const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.classList.add("btn-loading");
    submitBtn.innerHTML = `
      <svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg>
      <span>Saving Plant...</span>
    `;
  }

  try {
    const createdPlant = await createPlant(newPlant);
    form.reset();
    updateImagePreview("");

    const isAddPage = Boolean(document.getElementById("add-plant-content"));

    if (fields.feedback) {
      fields.feedback.classList.remove("hidden", "form-feedback-success", "form-feedback-error");
      fields.feedback.classList.add("form-feedback-success");
      fields.feedback.innerHTML = `
        <div class="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span class="feedback-text"></span>
        </div>
      `;
      const textSpan = fields.feedback.querySelector(".feedback-text");
      const strongName = document.createElement("strong");
      strongName.textContent = createdPlant.name;
      textSpan.append(strongName, " has been added to your inventory!");
      if (isAddPage) {
        const link = document.createElement("a");
        link.href = "inventory.html";
        link.className = "underline font-bold ml-1 hover:text-forest-900";
        link.textContent = "View in Inventory \u2192";
        textSpan.append(" ", link);
      }
    }

    return createdPlant;
  } catch (error) {
    showFeedback(
      fields.feedback,
      "error",
      `<div class="flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <span>Could not save plant. Please make sure the local JSON server is running (<code>npm run server</code>).</span>
      </div>`
    );
    return null;
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove("btn-loading");
      submitBtn.innerHTML = originalBtnHtml;
    }
  }
}