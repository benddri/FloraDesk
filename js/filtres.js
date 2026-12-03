import { afficherCards } from "./affichage.js";
import { trierPlantes } from "./tri.js";
export function initialiserFiltres(plants) {
    const searchInput = document.getElementById("search-plant");
    const categoryFilter = document.getElementById("filter-category");
    const sortSelect = document.getElementById("sort-plants");
    function appliquerFilters() {
        const recherche = searchInput.value.toLowerCase()
        const categorie = categoryFilter.value;
        const critere = sortSelect.value;
        const plantqFilters = plants.filter(plant => {
            const correspNom = plant.name.toLowerCase().includes(recherche) || (plant.scientificName || "").toLowerCase().includes(recherche)
            const correspCategorie = !categorie || plant.category === categorie
            return correspNom && correspCategorie
        })

        const plantesTriees = trierPlantes(plantqFilters, critere);

        afficherCards(plantesTriees);
    }
    searchInput.addEventListener("input", appliquerFilters);

    categoryFilter.addEventListener("change", appliquerFilters);
    sortSelect.addEventListener("change", appliquerFilters);

    return appliquerFilters;
    
}