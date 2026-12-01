let alertItemsContainer = document.querySelector(".alert-items-container");

export async function alertItemsLoading(plants) {
    if (!alertItemsContainer) return;

    alertItemsContainer.innerHTML = "";

    plants.forEach(plant => {
        alertItemsContainer.innerHTML += `
            <div
              class="flex items-center justify-between p-3.5 rounded-xl bg-charcoal-50/70 border border-charcoal-200/60 hover:bg-white hover:border-charcoal-300 transition-colors">
              <div class="flex items-center gap-3">
                <img src="${plant.image}"
                  alt="Lavender" class="w-12 h-12 rounded-xl object-cover">
                <div>
                  <h4 class="text-sm font-bold text-charcoal-900">${plant.name}</h4>
                  <p class="text-xs text-charcoal-500 italic">${plant.scientificName} &bull; ${plant.category}</p>
                </div>
              </div>
              <div class="text-right">
                <span
                  class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-critical-100 text-critical-700 border border-critical-200">
                  ${plant.quantity} units left
                </span>
                <span class="block text-xs font-semibold text-charcoal-700 mt-1">${plant.price} DH</span>
              </div>
            </div>
        `
    });
} 