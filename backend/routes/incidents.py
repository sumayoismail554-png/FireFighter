from flask import Blueprint, request, jsonify
from models import Incident, db

incidents = Blueprint("incidents", __name__)

@incidents.route("/incidents", methods=["GET"])
def get_incidents():
    all_incidents = Incident.query.all()
    return jsonify([
        {"id": i.id, "title": i.title, "status": i.status}
        for i in all_incidents
    ])

@incidents.route("/incidents", methods=["POST"])
def add_incident():
    data = request.json
    new_incident = Incident(title=data["title"], status=data.get("status", "Received"))
    db.session.add(new_incident)
    db.session.commit()
    return jsonify({"message": "Incident added successfully"})
