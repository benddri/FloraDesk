export function afficherCards(plants) {
    const container = document.getElementById('plants-container');
    container.textContent = "";

    plants.slice(0, 18).forEach(plant => {
        const card = document.createElement("div");

        card.classList.add(
            "relative", "overflow-hidden", "rounded-2xl", "shadow-md",
            "hover:shadow-xl","transition","duration-300","p-6","mt-4",
            "min-h-[340px]","flex", "flex-col", "justify-end","bg-cover","bg-center",
            "hover:scale-[1.02]"
        );

        card.style.backgroundImage = `
            linear-gradient(to bottom, rgba(0,0,0,0.05), rgba(0,0,0,0.75)),
            url("${plant.image}")
        `;

        const h3 = document.createElement("h3");
        h3.textContent = plant.name;
        h3.classList.add(
            "text-2xl",
            "font-bold",
            "text-white",
            "mb-3"
        );

        const p = document.createElement("p");
        p.textContent = plant.category;
        p.classList.add(
            "text-sm",
            "font-semibold",
            "text-green-900",
            "bg-green-100",
            "rounded-full",
            "px-3",
            "py-1",
            "w-fit",
            "mb-3"
        );

        const p2 = document.createElement("p");
        p2.textContent = `Exposition : ${plant.exposition}`;
        p2.classList.add(
            "text-sm",
            "font-medium",
            "text-white",
            "bg-white/20",
            "backdrop-blur-md",
            "rounded-lg",
            "px-3",
            "py-2",
            "w-fit",
            "mb-2"
        );

        const p3 = document.createElement("p");
        p3.textContent = `Quantité : ${plant.quantity}`;
        p3.classList.add(
            "text-sm",
            "font-medium",
            "text-white",
            "bg-white/20",
            "backdrop-blur-md",
            "rounded-lg",
            "px-3",
            "py-2",
            "w-fit",
            "mb-2"
        );
        const stockIndicator = document.createElement("span")
        stockIndicator.textContent = plant.quantity > 0 ? "● Stock disponible" : "● Stock vide";

        stockIndicator.classList.add(
            "text-sm",
            "font-bold",
            plant.quantity > 0 ? "text-green-600" : "text-red-600"
        );

        const p4 = document.createElement("p");
        p4.textContent = `${plant.price} MAD`;
        p4.classList.add(
            "text-xl",
            "font-bold",
            "text-green-300",
            "mb-3"
        );

        const buttons = document.createElement("div");
        buttons.classList.add("flex", "gap-2", "mt-2");

        const btnEdit = document.createElement("button");
        btnEdit.textContent = "Modifier";
        btnEdit.dataset.id = plant.id;
        btnEdit.dataset.action = "edit";
        btnEdit.classList.add(
            "flex-1",
            "bg-white",
            "text-green-900",
            "font-semibold",
            "hover:bg-green-100",
            "rounded-xl",
            "px-3",
            "py-2",
            "transition"
        );

        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Supprimer";
        btnDelete.dataset.id = plant.id;
        btnDelete.dataset.action = "delete";
        btnDelete.classList.add(
            "flex-1",
            "bg-red-400",
            "text-white",
            "font-semibold",
            "hover:bg-red-700",
            "rounded-xl",
            "px-3",
            "py-2",
            "transition"
        );

        buttons.appendChild(btnEdit);
        buttons.appendChild(btnDelete);

        card.appendChild(h3);
        card.appendChild(p);
        card.appendChild(p2);
        card.appendChild(p3);
        card.appendChild(stockIndicator)
        card.appendChild(p4);
        card.appendChild(buttons);

        container.appendChild(card);
    });
}