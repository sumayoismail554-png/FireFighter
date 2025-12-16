from flask import Blueprint, request, jsonify
from models import Equipment, db

equipment = Blueprint("equipment", __name__)

@equipment.route("/equipment", methods=["GET"])
def get_equipment():
    all_items = Equipment.query.all()
    return jsonify([
        {"id": e.id, "name": e.name, "condition": e.condition}
        for e in all_items
    ])

@equipment.route("/equipment", methods=["POST"])
def add_equipment():
    data = request.json
    new_equipment = Equipment(
        name=data["name"],
        condition=data.get("condition", "Working")
    )
    db.session.add(new_equipment)
    db.session.commit()
    return jsonify({"message": "Equipment added successfully"})
