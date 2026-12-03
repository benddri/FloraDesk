import { afficherCards } from "./affichage.js";

export function initialiserFiltres(plants) {
    const searchInput = document.getElementById("search-plant");
    const categoryFilter = document.getElementById("filter-category");
    function appliquerFilters(){
        const recherche=searchInput.value.toLowerCase()
        const categorie = categoryFilter.value;
        const plantqFilters = plants.filter(plant=>{
            const correspNom=plant.name.toLowerCase().includes(recherche) || (plant.scientificName||"").toLowerCase().includes(recherche)
            const correspCategorie=!categorie || plant.category === categorie
            return correspNom && correspCategorie
        })
        
        afficherCards(plantqFilters)
    }
    searchInput.addEventListener("input", appliquerFilters);

categoryFilter.addEventListener("change", appliquerFilters);

return appliquerFilters;
}