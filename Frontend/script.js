
const API_URL = "http://" + window.location.hostname + ":5000/api/photos";

const uploadForm = document.getElementById("uploadForm");
const photoInput = document.getElementById("photoInput");
const gallery = document.getElementById("gallery");
const deleteSelected = document.getElementById("deleteSelected");
const status = document.getElementById("status");

// Foto's ophalen
async function loadPhotos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Ophalen mislukt");
        }

        const photos = await response.json();

        gallery.innerHTML = "";

        photos.forEach(photo => {
            const card = document.createElement("div");
            card.className = "photo-card";

            const image = document.createElement("img");
            image.src = photo.url;
            image.alt = photo.name;

            const name = document.createElement("p");
            name.textContent = photo.name;

            const button = document.createElement("button");
            button.textContent = "Verwijderen";
            button.className = "delete-button";

            button.addEventListener("click", () => {
                deletePhoto(photo.id);
            });

            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.className = "photo-checkbox";
            checkbox.value = photo.id;
            checkbox.setAttribute("aria-label", `Selecteer ${photo.name}`);

            checkbox.addEventListener("change", updateSelection);

            card.append(checkbox, image, name, button);
            gallery.appendChild(card);
            });

            updateSelection();

        } catch (error) {
        status.textContent = "Kan foto's niet ophalen.";
        }
    }

// Foto uploaden

// Meerdere foto's uploaden
uploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const files = Array.from(photoInput.files);

    if (files.length === 0) {
        return;
    }

    const button = uploadForm.querySelector("button");
    button.disabled = true;

    let uploaded = 0;
    let failed = 0;

    for (const file of files) {
        const formData = new FormData();
        formData.append("photo", file);

        status.textContent =
            `Foto ${uploaded + failed + 1} van ${files.length} uploaden...`;

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                throw new Error("Upload mislukt");
            }

            uploaded++;

        } catch (error) {
            failed++;
        }
    }

    uploadForm.reset();
    await loadPhotos();

    status.textContent =
        `${uploaded} foto(s) geüpload, ${failed} mislukt.`;

    button.disabled = false;
});


// Foto verwijderen
async function deletePhoto(id) {
    if (!confirm("Wil je deze foto verwijderen?")) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Verwijderen mislukt");
        }

        status.textContent = "Foto verwijderd!";

        await loadPhotos();

    } catch (error) {
        status.textContent = "Verwijderen mislukt.";
    }
}


// Geselecteerde foto's ophalen
function getSelectedPhotos() {
    return Array.from(
        document.querySelectorAll(".photo-checkbox:checked")
    ).map(checkbox => checkbox.value);
}

// Selectie bijwerken
function updateSelection() {
    const selected = getSelectedPhotos().length;

    deleteSelected.disabled = selected === 0;

    deleteSelected.textContent =
        `Selectie verwijderen (${selected})`;
}

// Geselecteerde foto's verwijderen
deleteSelected.addEventListener("click", async () => {
    const ids = getSelectedPhotos();

    if (ids.length === 0) {
        return;
    }

    if (!confirm(`Wil je ${ids.length} foto(s) verwijderen?`)) {
        return;
    }

    deleteSelected.disabled = true;

    let deleted = 0;
    let failed = 0;

    for (const id of ids) {
        try {
            const response = await fetch(
                `${API_URL}/${encodeURIComponent(id)}`,
                {
                    method: "DELETE"
                }
            );

            if (response.ok) {
                deleted++;
            } else {
                failed++;
            }

        } catch (error) {
            failed++;
        }
    }

    await loadPhotos();
    updateSelection();

    status.textContent =
        `${deleted} foto(s) verwijderd, ${failed} mislukt.`;
});


// Foto's laden wanneer de website opent
loadPhotos();
