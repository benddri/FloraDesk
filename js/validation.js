export function validerFormulaire(form) {
    const formData = new FormData(form);

    const name = formData.get("name").trim();
    const category = formData.get("category");
    const exposition = formData.get("exposition");
    const quantity = Number(formData.get("quantity"));
    const price = Number(formData.get("price"));
    const image = formData.get("image").trim();

    const nameError = document.getElementById("name-error");
    const priceError = document.getElementById("price-error");
    const quantityError = document.getElementById("quantity-error");
    const imageError = document.getElementById("image-error");
    const categoryError = document.getElementById("category-error");
    const expositionError = document.getElementById("exposition-error");
    nameError.textContent = "";
    priceError.textContent = "";
    quantityError.textContent = "";
    imageError.textContent = "";
    categoryError.textContent = "";
    expositionError.textContent = "";
    let isValid = true
     if (!name) {
        nameError.textContent = "le nom est obligatoire";
        isValid = false;
    }

    if (!category) {
        categoryError.textContent = "Veuillez choisir une catégorie.";
        isValid = false;
    }

    if (!exposition) {
        expositionError.textContent = "Veuillez choisir une exposition.";
        isValid = false;
    }

    if (price <= 0 || !Number.isFinite(price)) {
        priceError.textContent = "le prix doit etre supérieur a 0";
        isValid = false;
    }

    if (formData.get("quantity") === "" || !Number.isInteger(quantity) || quantity < 0) {
        quantityError.textContent = "La quantité doit etre un nombre entier positif ou nul.";
        isValid = false;
    }

    if (image && !URL.canParse(image)) {
        imageError.textContent = "veulliez saisir une URLvalide";
        isValid = false;
    }

    return isValid;
}