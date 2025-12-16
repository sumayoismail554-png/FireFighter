from flask import Blueprint, request, jsonify
from werkzeug.security import check_password_hash
from models import User
import jwt, datetime
from config import JWT_SECRET

auth = Blueprint("auth", __name__)

@auth.route("/login", methods=["POST"])
def login():
    data = request.json
    user = User.query.filter_by(username=data["username"]).first()

    if not user:
        return jsonify({"error": "User not found"}), 404

    if not check_password_hash(user.password, data["password"]):
        return jsonify({"error": "Incorrect password"}), 401

    token = jwt.encode(
        {"user_id": user.id, "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=5)},
        JWT_SECRET,
        algorithm="HS256"
    )

    return jsonify({"token": token})
