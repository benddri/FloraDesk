import axios from "axios";
import { afficherDashboard } from "./dashboard.js";
import { afficherCards } from "./affichage.js";
import { initialiserFormulaire } from "./crud.js";
let plants=[]

async function chargerPlants() {
    try{
    const response= await axios.get('/plants.json')
    plants=response.data.plants
    afficherDashboard(plants)
    afficherCards(plants);
    initialiserFormulaire(plants)
    }catch(error){
        console.error('Erreur lors du chargement des plantes:', error)

    }
}
chargerPlants()