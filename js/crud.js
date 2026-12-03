
import { afficherDashboard } from "./dashboard.js";
import { validerFormulaire } from "./validation.js";

export function initialiserFormulaire(plants, appliquerFilters) {
    const form = document.getElementById("plant-form");
    const showFormBtn = document.getElementById("show-form-btn");
    let plantEncoureDeModification = null
    const submitBtn = form.querySelector('button[type="submit"]');


    showFormBtn.addEventListener("click", () => {
        form.classList.remove("hidden");
        showFormBtn.classList.add("hidden")

    });
    const container = document.getElementById("plants-container")
    container.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]")
        if (!btn) return;
        const id = btn.dataset.id
        if (btn.dataset.action === "delete") {
            const confirmation = confirm("voulez-vous vraiment supprimer cette plant ?")
            if (!confirmation) return;

            const indexSupp = plants.findIndex(p => p.id === id)
            if (indexSupp === -1) return;
             
                plants.splice(indexSupp, 1)
                appliquerFilters()
                afficherDashboard(plants)
                return ;
          
        }

        const plant = plants.find(p => p.id === id)
        

        if (!plant) return;
        plantEncoureDeModification = id
        submitBtn.textContent = "Modifier la plante"
       
        form.elements.namedItem("name").value = plant.name
        form.elements.namedItem("scientificName").value = plant.scientificName
        form.elements.namedItem("category").value = plant.category;
        form.elements.namedItem("exposition").value = plant.exposition;
        form.elements.namedItem("watering").value = plant.watering;
        form.elements.namedItem("quantity").value = plant.quantity;
        form.elements.namedItem("price").value = plant.price;
        form.elements.namedItem("image").value = plant.image;
        form.classList.remove("hidden");
        showFormBtn.classList.add("hidden");


    })



    form.addEventListener("submit", (e) => {
        e.preventDefault();

        if(!validerFormulaire(form)) return;

        const formData = new FormData(form);

        const name = formData.get("name").trim();
        const scientificName = formData.get("scientificName");
        const category = formData.get("category");
        const exposition = formData.get("exposition");
        const watering = formData.get("watering");
        const quantity = Number(formData.get("quantity"));
        const price = Number(formData.get("price"));
        const image = formData.get("image").trim();
        
       




        if (plantEncoureDeModification) {
            const index = plants.findIndex(p => p.id === plantEncoureDeModification);

            if (index === -1) return;   
            plants[index] = {
                id: plantEncoureDeModification,
                name: name,
                scientificName: scientificName,
                category: category,
                exposition: exposition,
                watering: watering,
                quantity: quantity,
                price: price,
                image: image
            };
            appliquerFilters();
            afficherDashboard(plants)
            
            plantEncoureDeModification = null;
            submitBtn.textContent = "Ajouter la plante";
            form.reset();
            form.classList.add("hidden");
            showFormBtn.classList.remove("hidden");
            return;

        }
        const dernierId = plants.reduce((max, plant) => {
            const numero = Number(plant.id.split("-")[1]);
            return Math.max(max, numero);
        }, 0);

        const id = `plant-${String(dernierId + 1).padStart(3, "0")}`;
        

        const nouvellePlante = {
            id: id,
            name: name,
            scientificName: scientificName,
            category: category,
            exposition: exposition,
            watering: watering,
            quantity: quantity,
            price: price,
            image: image
        };

        plants.unshift(nouvellePlante);

        appliquerFilters();
        afficherDashboard(plants);

        form.reset();
        form.classList.add("hidden");
        showFormBtn.classList.remove("hidden");

    });
}
