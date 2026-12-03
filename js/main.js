import { afficherDashboard } from "./dashboard.js";
import { afficherCards } from "./affichage.js";
import { initialiserFormulaire } from "./crud.js";

let plants = [];

async function chargerPlants() {
    try {
        const response = await fetch("/plants.json");

        if (!response.ok) {
            throw new Error(response.status);
        }

        const data = await response.json();
        console.log(data)

        plants = data.plants;
        console.log(plants);
        afficherDashboard(plants);
        afficherCards(plants);
        initialiserFormulaire(plants);

    } catch (error) {
        console.error("Erreur lors du chargement des plantes:", error);
    }
}

chargerPlants();