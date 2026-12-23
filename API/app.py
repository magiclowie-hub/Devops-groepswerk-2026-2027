
from datetime import datetime
from pathlib import Path
from flask import Flask, jsonify, request, send_from_directory, url_for
from flask_cors import CORS
from werkzeug.utils import secure_filename
from uuid import uuid4

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = Path(__file__).parent / "uploads"
UPLOAD_FOLDER.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png", "gif", "webp"}
SORT_OPTIONS = {"newest", "oldest", "name-asc", "name-desc"}
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024


def get_original_name(filename):
    return filename.split("_", 1)[-1]


def get_photo_path(filename):
    """Resolve a stored filename and reject path traversal attempts."""
    safe_filename = secure_filename(filename)
    if not safe_filename or safe_filename != filename:
        return None

    path = (UPLOAD_FOLDER / safe_filename).resolve()
    if UPLOAD_FOLDER.resolve() not in path.parents:
        return None
    return path


def photo_metadata(file):
    uploaded_at = datetime.fromtimestamp(file.stat().st_mtime).astimezone()
    return {
        "id": file.name,
        "name": get_original_name(file.name),
        "uploadedAt": uploaded_at.isoformat(),
        "date": uploaded_at.date().isoformat(),
        "url": url_for("get_photo", filename=file.name, _external=True),
        "downloadUrl": url_for("download_photo", filename=file.name, _external=True),
    }


@app.route("/")
def home():
    return "API is online!"


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


# List photos
@app.route("/api/photos", methods=["GET"])
def get_photos():
    search = request.args.get("search", "").strip().casefold()
    date_filter = request.args.get("date", "").strip()
    sort = request.args.get("sort", "newest")

    if sort not in SORT_OPTIONS:
        return jsonify({"error": "Ongeldige sorteervolgorde"}), 400
    if date_filter:
        try:
            datetime.strptime(date_filter, "%Y-%m-%d")
        except ValueError:
            return jsonify({"error": "Ongeldige datum"}), 400

    photos = []

    for file in UPLOAD_FOLDER.iterdir():
        if not file.is_file() or file.suffix.lower().lstrip(".") not in ALLOWED_EXTENSIONS:
            continue

        metadata = photo_metadata(file)
        if search and search not in metadata["name"].casefold():
            continue
        if date_filter and metadata["date"] != date_filter:
            continue
        photos.append(metadata)

    if sort == "newest":
        photos.sort(key=lambda photo: photo["uploadedAt"], reverse=True)
    elif sort == "oldest":
        photos.sort(key=lambda photo: photo["uploadedAt"])
    elif sort == "name-asc":
        photos.sort(key=lambda photo: photo["name"].casefold())
    else:
        photos.sort(key=lambda photo: photo["name"].casefold(), reverse=True)

    return jsonify(photos)


# Upload a photo
@app.route("/api/photos", methods=["POST"])
def upload_photo():
    photo = request.files.get("photo")

    if not photo or not photo.filename:
        return jsonify({"error": "Geen foto geselecteerd"}), 400

    original_name = secure_filename(photo.filename)
    if not original_name:
        return jsonify({"error": "Ongeldige bestandsnaam"}), 400

    extension = Path(original_name).suffix.lower().lstrip(".")

    if extension not in ALLOWED_EXTENSIONS:
        return jsonify({"error": "Ongeldig bestandstype"}), 400

    filename = f"{uuid4().hex}_{original_name}"
    photo.save(UPLOAD_FOLDER / filename)

    return jsonify({"message": "Foto geupload", "id": filename}), 201


# Display a photo
@app.route("/uploads/<filename>")
def get_photo(filename):
    path = get_photo_path(filename)
    if path is None or not path.is_file():
        return jsonify({"error": "Foto niet gevonden"}), 404
    return send_from_directory(UPLOAD_FOLDER, path.name)


@app.route("/api/photos/<filename>/download")
def download_photo(filename):
    path = get_photo_path(filename)
    if path is None or not path.is_file():
        return jsonify({"error": "Foto niet gevonden"}), 404
    return send_from_directory(
        UPLOAD_FOLDER,
        path.name,
        as_attachment=True,
        download_name=get_original_name(path.name),
    )


# Delete a photo
@app.route("/api/photos/<filename>", methods=["DELETE"])
def delete_photo(filename):
    path = get_photo_path(filename)
    if path is None:
        return jsonify({"error": "Ongeldige bestandsnaam"}), 400

    if not path.is_file():
        return jsonify({"error": "Foto niet gevonden"}), 404

    path.unlink()

    return jsonify({"message": "Foto verwijderd"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
