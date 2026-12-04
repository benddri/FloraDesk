import { afficherDashboard } from "./dashboard.js";
import { initialiserFormulaire } from "./crud.js";
import { initialiserFiltres } from "./filtres.js";
import { initialiserMeteo } from "./meteo.js";

let plants = [];

async function chargerPlants() {
    try {
        //const response = await fetch("/plants.json");
        const response = await fetch(`${import.meta.env.BASE_URL}plants.json`);

        if (!response.ok) {
            throw new Error(response.status);
        }

        const data = await response.json();


        plants = data.plants;

        afficherDashboard(plants);

        const appliquerFilters = initialiserFiltres(plants);
        appliquerFilters();
        
        initialiserFormulaire(plants, appliquerFilters);
        
        
    } catch (error) {
        console.error("Erreur lors du chargement des plantes:", error);
    }
}
initialiserMeteo();
chargerPlants();