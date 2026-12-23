const API_URL = "http://" + window.location.hostname + ":5000/api/photos";

const uploadForm = document.getElementById("uploadForm");
const photoInput = document.getElementById("photoInput");
const gallery = document.getElementById("gallery");
const deleteSelected = document.getElementById("deleteSelected");
const searchInput = document.getElementById("searchInput");
const dateInput = document.getElementById("dateInput");
const clearDate = document.getElementById("clearDate");
const sortSelect = document.getElementById("sortSelect");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");
const status = document.getElementById("status");

let searchTimeout;

function formatDate(date) {
    return new Intl.DateTimeFormat("nl-BE", {
        dateStyle: "medium"
    }).format(new Date(`${date}T00:00:00`));
}

function filterAndSortPhotos(photos) {
    const search = searchInput.value.trim().toLocaleLowerCase("nl-BE");
    const selectedDate = dateInput.value;
    const sort = sortSelect.value;

    const filteredPhotos = photos.filter(photo => {
        const matchesName = !search || photo.name.toLocaleLowerCase("nl-BE").includes(search);
        const matchesDate = !selectedDate || photo.date === selectedDate;
        return matchesName && matchesDate;
    });

    return filteredPhotos.sort((first, second) => {
        if (sort === "name-asc" || sort === "name-desc") {
            const result = first.name.localeCompare(second.name, "nl-BE", { sensitivity: "base" });
            return sort === "name-asc" ? result : -result;
        }

        const firstTime = new Date(first.uploadedAt || 0).getTime();
        const secondTime = new Date(second.uploadedAt || 0).getTime();
        return sort === "oldest" ? firstTime - secondTime : secondTime - firstTime;
    });
}

async function loadPhotos() {
    const params = new URLSearchParams({ sort: sortSelect.value });
    if (searchInput.value.trim()) params.set("search", searchInput.value.trim());
    if (dateInput.value) params.set("date", dateInput.value);

    try {
        const response = await fetch(`${API_URL}?${params}`);
        if (!response.ok) throw new Error("Ophalen mislukt");

        const photos = filterAndSortPhotos(await response.json());
        gallery.innerHTML = "";

        if (photos.length === 0) {
            gallery.innerHTML = "<p class=\"empty-state\">Geen foto's gevonden.</p>";
            updateSelection();
            return;
        }

        photos.forEach(photo => {
            const card = document.createElement("article");
            card.className = "photo-card";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "photo-checkbox";
            checkbox.value = photo.id;
            checkbox.setAttribute("aria-label", `Selecteer ${photo.name}`);
            checkbox.addEventListener("change", updateSelection);

            const image = document.createElement("img");
            image.src = photo.url;
            image.alt = photo.name;
            image.loading = "lazy";
            image.addEventListener("click", () => openLightbox(photo));

            const details = document.createElement("div");
            details.className = "photo-details";
            const name = document.createElement("p");
            name.className = "photo-name";
            name.textContent = photo.name;
            const date = document.createElement("p");
            date.className = "photo-date";
            date.textContent = `Geüpload: ${formatDate(photo.date)}`;
            details.append(name, date);

            const actions = document.createElement("div");
            actions.className = "photo-actions";
            const enlargeButton = document.createElement("button");
            enlargeButton.type = "button";
            enlargeButton.textContent = "Vergroten";
            enlargeButton.addEventListener("click", () => openLightbox(photo));

            const downloadButton = document.createElement("a");
            downloadButton.className = "button download-button";
            downloadButton.href = photo.downloadUrl;
            downloadButton.download = photo.name;
            downloadButton.textContent = "Downloaden";

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-button";
            deleteButton.textContent = "Verwijderen";
            deleteButton.addEventListener("click", () => deletePhoto(photo.id));

            actions.append(enlargeButton, downloadButton, deleteButton);
            card.append(checkbox, image, details, actions);
            gallery.appendChild(card);
        });
        updateSelection();
    } catch (error) {
        status.textContent = "Kan foto's niet ophalen.";
    }
}

function openLightbox(photo) {
    lightboxImage.src = photo.url;
    lightboxImage.alt = photo.name;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
}

function closeLightboxView() {
    lightbox.hidden = true;
    lightboxImage.src = "";
    document.body.classList.remove("lightbox-open");
}

closeLightbox.addEventListener("click", closeLightboxView);
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightboxView();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightboxView();
});

uploadForm.addEventListener("submit", async event => {
    event.preventDefault();
    const files = Array.from(photoInput.files);
    if (files.length === 0) return;

    const button = uploadForm.querySelector("button");
    button.disabled = true;
    let uploaded = 0;
    let failed = 0;

    for (const file of files) {
        const formData = new FormData();
        formData.append("photo", file);
        status.textContent = `Foto ${uploaded + failed + 1} van ${files.length} uploaden...`;
        try {
            const response = await fetch(API_URL, { method: "POST", body: formData });
            if (!response.ok) throw new Error("Upload mislukt");
            uploaded++;
        } catch (error) {
            failed++;
        }
    }

    uploadForm.reset();
    await loadPhotos();
    status.textContent = `${uploaded} foto(s) geüpload, ${failed} mislukt.`;
    button.disabled = false;
});

async function deletePhoto(id) {
    if (!confirm("Wil je deze foto verwijderen?")) return;
    try {
        const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, { method: "DELETE" });
        if (!response.ok) throw new Error("Verwijderen mislukt");
        status.textContent = "Foto verwijderd!";
        await loadPhotos();
    } catch (error) {
        status.textContent = "Verwijderen mislukt.";
    }
}

function getSelectedPhotos() {
    return Array.from(document.querySelectorAll(".photo-checkbox:checked"))
        .map(checkbox => checkbox.value);
}

function updateSelection() {
    const selected = getSelectedPhotos().length;
    deleteSelected.disabled = selected === 0;
    deleteSelected.textContent = `Selectie verwijderen (${selected})`;
}

deleteSelected.addEventListener("click", async () => {
    const ids = getSelectedPhotos();
    if (ids.length === 0 || !confirm(`Wil je ${ids.length} foto(s) verwijderen?`)) return;
    deleteSelected.disabled = true;
    let deleted = 0;
    let failed = 0;

    for (const id of ids) {
        try {
            const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, { method: "DELETE" });
            response.ok ? deleted++ : failed++;
        } catch (error) {
            failed++;
        }
    }
    await loadPhotos();
    status.textContent = `${deleted} foto(s) verwijderd, ${failed} mislukt.`;
});

function refreshWithDebounce() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(loadPhotos, 250);
}

searchInput.addEventListener("input", refreshWithDebounce);
dateInput.addEventListener("change", loadPhotos);
sortSelect.addEventListener("change", loadPhotos);
clearDate.addEventListener("click", () => {
    dateInput.value = "";
    loadPhotos();
});

loadPhotos();
