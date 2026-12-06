
from flask import Flask, jsonify, request, send_from_directory, url_for
from flask_cors import CORS
from pathlib import Path
from werkzeug.utils import secure_filename
from uuid import uuid4

app = Flask(__name__)
CORS(app, origins=["http://localhost:8080"])

UPLOAD_FOLDER = Path(__file__).parent / "uploads"
UPLOAD_FOLDER.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png", "gif", "webp"}
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024


@app.route("/")
def home():
    return "API is online!"


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


# Foto's ophalen
@app.route("/api/photos", methods=["GET"])
def get_photos():
    photos = []

    for file in UPLOAD_FOLDER.iterdir():
        if file.is_file():
            photos.append({
                "id": file.name,
                "name": file.name.split("_", 1)[-1],
                "url": url_for(
                    "get_photo",
                    filename=file.name,
                    _external=True
                )
            })

    return jsonify(photos)


# Foto uploaden
@app.route("/api/photos", methods=["POST"])
def upload_photo():
    photo = request.files.get("photo")

    if not photo or not photo.filename:
        return jsonify({"error": "Geen foto geselecteerd"}), 400

    filename = secure_filename(photo.filename)
    extension = Path(filename).suffix.lower().lstrip(".")

    if extension not in ALLOWED_EXTENSIONS:
        return jsonify({"error": "Ongeldig bestandstype"}), 400

    filename = f"{uuid4().hex}_{filename}"
    photo.save(UPLOAD_FOLDER / filename)

    return jsonify({"message": "Foto geupload"}), 201


# Foto weergeven
@app.route("/uploads/<filename>")
def get_photo(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)


# Foto verwijderen
@app.route("/api/photos/<filename>", methods=["DELETE"])
def delete_photo(filename):
    if filename != secure_filename(filename):
        return jsonify({"error": "Ongeldige bestandsnaam"}), 400

    path = UPLOAD_FOLDER / filename

    if not path.is_file():
        return jsonify({"error": "Foto niet gevonden"}), 404

    path.unlink()

    return jsonify({"message": "Foto verwijderd"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
