let cardsContainer = document.querySelector(".cards-container");

export async function plantsLoading(plants) {
    if (!cardsContainer) return;

    cardsContainer.innerHTML = "";

    const emptyState = document.getElementById("empty-state");
    if (emptyState) {
        if (plants.length === 0) {
            emptyState.classList.remove("hidden");
            emptyState.classList.add("flex");
        } else {
            emptyState.classList.add("hidden");
            emptyState.classList.remove("flex");
        }
    }

    plants.forEach(plant => {
        let isCriticalStock = plant.quantity < 5;
        cardsContainer.innerHTML += `
        <article
            class="bg-white rounded-2xl border border-charcoal-200 overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col group">
            <div class="relative h-48 w-full bg-charcoal-100 overflow-hidden">
              <img src="${plant.image}"
                alt="${plant.name}"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
              <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span
                  class="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-xs text-forest-800 shadow-2xs">${plant.category}</span>
              </div>
              ${isCriticalStock ? 
              `<div class="absolute top-3 right-3">
                <span
                  class="px-2.5 py-1 rounded-full text-xs font-bold bg-critical-600 text-white shadow-xs inline-flex items-center gap-1">
                  <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  Critical Stock
                </span>
              </div>` :  ""}
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 class="text-base font-bold text-charcoal-900 group-hover:text-forest-800 transition-colors">${plant.name}</h3>
                <p class="text-xs italic text-charcoal-500 mt-0.5">${plant.scientificName}</p>
                <div class="mt-3 flex items-center gap-1.5 text-xs text-charcoal-600">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-amber-500" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2" />
                    <path d="M12 20v2" />
                  </svg>
                  <span>Exposure: <strong>${plant.exposition}</strong></span>
                </div>
              </div>

              <div class="pt-3 border-t border-charcoal-100 flex items-center justify-between">
                <div>
                  <span class="block text-lg font-bold text-charcoal-900">${plant.price} <span
                      class="text-xs font-semibold text-forest-800">DH</span></span>
                  <span class="inline-flex items-center gap-1 text-xs font-medium text-forest-700">
                    <span class="w-1.5 h-1.5 rounded-full bg-forest-600"></span>
                    ${plant.quantity} units in stock
                  </span>
                </div>
                <div class="flex items-center gap-1">
                  <button type="button"
                    data-id="${plant.id}"
                    class="edit-btn p-2 rounded-lg text-charcoal-500 hover:text-forest-800 hover:bg-forest-50 transition-colors focus-ring cursor-pointer"
                    aria-label="Edit ${plant.name}">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                    </svg>
                  </button>
                  <button type="button"
                    data-id="${plant.id}"
                    class="delete-btn p-2 rounded-lg text-charcoal-500 hover:text-critical-600 hover:bg-critical-50 transition-colors focus-ring cursor-pointer"
                    aria-label="Delete ${plant.name}">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 6h18" />
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </article>
        `
    });
}