from flask import Blueprint, request, jsonify
from models import Training, db

trainings = Blueprint("trainings", __name__)

@trainings.route("/trainings", methods=["GET"])
def get_trainings():
    all_trainings = Training.query.all()
    return jsonify([
        {"id": t.id, "title": t.title, "date": t.date, "description": t.description}
        for t in all_trainings
    ])

@trainings.route("/trainings", methods=["POST"])
def add_training():
    data = request.json
    new_training = Training(
        title=data["title"],
        date=data.get("date", ""),
        description=data.get("description", "")
    )
    db.session.add(new_training)
    db.session.commit()
    return jsonify({"message": "Training added successfully"})
