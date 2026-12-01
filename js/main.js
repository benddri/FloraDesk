import axios from "axios";
let plants=[]

async function chargerPlants() {
    try{
    const response= await axios.get('/plants.json')
    plants=response.data.plants
    
    console.log(plants)
    }catch(error){
        console.error('Erreur lors du chargement des plantes:', error)

    }
}
chargerPlants()