
import { afficherCards } from "./affichage.js";
import { afficherDashboard } from "./dashboard.js";

export function initialiserFormulaire(plants) {
    const form = document.getElementById("plant-form");
    const showFormBtn = document.getElementById("show-form-btn");

    showFormBtn.addEventListener("click", () => {
        form.classList.remove("hidden");
        showFormBtn.classList.add("hidden")

    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const formData = new FormData(form);

        const name = formData.get("name");
        const scientificName = formData.get("scientificName");
        const category = formData.get("category");
        const exposition = formData.get("exposition");
        const watering = formData.get("watering");
        const quantity = Number(formData.get("quantity"));
        const price = Number(formData.get("price"));
        const image = formData.get("image");

        const dernierId = plants.reduce((max, plant) => {
            const numero = Number(plant.id.split("-")[1]);
            return Math.max(max, numero);
        }, 0);

        const id = `plant-${String(dernierId + 1).padStart(3, "0")}`;
        console.log(id);
        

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

        plants.push(nouvellePlante);

        afficherCards(plants);
        afficherDashboard(plants);

        form.reset();
        form.classList.add("hidden");
        showFormBtn.classList.remove("hidden");
    });
}
