
const API_URL = "http://localhost:5000/api/photos";

const uploadForm = document.getElementById("uploadForm");
const photoInput = document.getElementById("photoInput");
const gallery = document.getElementById("gallery");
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

            card.append(image, name, button);
            gallery.appendChild(card);
        });

    } catch (error) {
        status.textContent = "Kan foto's niet ophalen.";
    }
}

// Foto uploaden
uploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const file = photoInput.files[0];

    if (!file) {
        return;
    }

    const formData = new FormData();
    formData.append("photo", file);

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Upload mislukt");
        }

        status.textContent = "Foto succesvol geüpload!";
        uploadForm.reset();

        await loadPhotos();

    } catch (error) {
        status.textContent = "Upload mislukt.";
    }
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

// Foto's laden wanneer de website opent
loadPhotos();
