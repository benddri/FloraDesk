export function trierPlantes(plants, critere) {
    const plantesTriees = [...plants];

    switch (critere) {
        case "name-asc":
            plantesTriees.sort((a, b) => a.name.localeCompare(b.name));
            break;

        case "name-desc":
            plantesTriees.sort((a, b) => b.name.localeCompare(a.name));
            break;

        case "price-asc":
            plantesTriees.sort((a, b) => a.price - b.price);
            break;

        case "price-desc":
            plantesTriees.sort((a, b) => b.price - a.price);
            break;

        case "quantity-asc":
            plantesTriees.sort((a, b) => a.quantity - b.quantity);
            break;
    }

    return plantesTriees;
}