export function afficherCards(plants) {
    const container = document.getElementById('plants-container');
    container.textContent = "";
    plants.slice(0, 18).forEach(plant => {
        const card = document.createElement("div")
        card.classList.add("bg-white", "rounded-2xl", "shadow-sm", "border", "border-green-100", "hover:shadow-lg", "hover:shadow-blue-500", "transition", "duration-300", "p-6", "mt-4")
        const img = document.createElement("img");
        img.src = plant.image;
        img.alt = plant.name;
        img.classList.add("w-full", "h-50", "object-cover", "rounded-xl")
        const h3 = document.createElement("h3")
        h3.textContent = plant.name
        h3.classList.add(
            "text-xl",
            "font-bold",
            "text-green-950",
            "mb-2"
        )
        const p = document.createElement("p")
        p.textContent = plant.category
        p.classList.add(
            "text-sm",
            "font-medium",
            "text-green-700",
            "bg-green-50",
            "inline-block",
            "px-3",
            "py-1",
            "rounded-full",
            "mb-3"
        )
        const p2 = document.createElement("p")
        p2.textContent = plant.exposition
        p2.classList.add(
            "text-sm",
            "text-gray-600",
            "mb-3"
        )
        const p3 = document.createElement("p")
        p3.textContent = `Quantité : ${plant.quantity}`
        p3.classList.add(
            "text-sm",
            "text-gray-700",
            "font-medium",
            "mb-2"
        )

        const p4 = document.createElement("p")
        p4.textContent = `Prix : ${plant.price} MAD`
        p4.classList.add(
            "text-lg",
            "font-bold",
            "text-green-800",
            "mt-3"
        )
        const btnEdit = document.createElement("button")
        btnEdit.textContent = "Modifier";
        btnEdit.dataset.id = plant.id
        btnEdit.dataset.action = "edit";
        btnEdit.classList.add("bg-gray-600", "text-white", "hover:bg-green-800", "rounded-xl", "px-4", "py-2", "mt-4")
        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Supprimer";
        btnDelete.dataset.id = plant.id;
        btnDelete.dataset.action = "delete";
        btnDelete.classList.add(
            "bg-red-300",
            "text-white",
            "hover:bg-red-700",
            "rounded-xl",
            "px-4",
            "py-2",
            "mt-4",
            "ml-2"
        );
        card.appendChild(img);
        card.appendChild(h3)
        card.appendChild(p)
        card.appendChild(p2)
        card.appendChild(p3)
        card.appendChild(p4)
        card.appendChild(btnEdit)
        card.appendChild(btnDelete)

        container.appendChild(card)



    });


} 