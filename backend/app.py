# app.py
import uuid
from datetime import datetime, timedelta
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from flask_mail import Mail, Message
from flask_sqlalchemy import SQLAlchemy
import jwt
from functools import wraps

# ------------------------------------------------------
# APP SETUP
# ------------------------------------------------------
app = Flask(__name__)
CORS(app)

app.config["SECRET_KEY"] = "SUPER_SECRET_KEY_CHANGE_THIS"
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///firedatabase.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# ------------------------------------------------------
# EMAIL CONFIG (OPTIONAL)
# ------------------------------------------------------
EMAIL_ADDRESS = "youremail@gmail.com"
EMAIL_PASSWORD = "nnfxsvzzrkzvlxen"

app.config["MAIL_SERVER"] = "smtp.gmail.com"
app.config["MAIL_PORT"] = 587
app.config["MAIL_USE_TLS"] = True
app.config["MAIL_USERNAME"] = EMAIL_ADDRESS
app.config["MAIL_PASSWORD"] = EMAIL_PASSWORD
app.config["MAIL_DEFAULT_SENDER"] = EMAIL_ADDRESS

mail = Mail(app)

def send_welcome_email(to_email, first_name):
    try:
        msg = Message(
            subject="🎉 FireRescue — Registration Received",
            recipients=[to_email],
            html=f"<h2>Welcome to FireRescue, {first_name}!</h2>"
                 "<p>Your account is now active. You can log in now.</p>"
        )
        mail.send(msg)
    except:
        pass

# ------------------------------------------------------
# DATABASE MODELS
# ------------------------------------------------------
class User(db.Model):
    id = db.Column(db.String, primary_key=True)
    firstName = db.Column(db.String)
    lastName = db.Column(db.String)
    email = db.Column(db.String, unique=True)
    password = db.Column(db.String)
    phoneNumber = db.Column(db.String)
    stationName = db.Column(db.String)
    badgeNumber = db.Column(db.String)
    stationCode = db.Column(db.String)
    city = db.Column(db.String)
    rank = db.Column(db.String)
    role = db.Column(db.String)     # admin or user
    status = db.Column(db.String)
    created_at = db.Column(db.String)

class EmergencyReport(db.Model):
    id = db.Column(db.String, primary_key=True)
    reportType = db.Column(db.String)
    description = db.Column(db.String)
    location = db.Column(db.String)
    reportedBy = db.Column(db.String)
    priority = db.Column(db.String)
    severity = db.Column(db.String)
    created_at = db.Column(db.String)

class OverviewRequest(db.Model):
    id = db.Column(db.String, primary_key=True)
    subject = db.Column(db.String)
    message = db.Column(db.String)
    userEmail = db.Column(db.String)
    created_at = db.Column(db.String)

class UnitStatus(db.Model):
    id = db.Column(db.String, primary_key=True)
    unitName = db.Column(db.String)
    issue = db.Column(db.String)
    reportedBy = db.Column(db.String)
    created_at = db.Column(db.String)

class IncidentLog(db.Model):
    id = db.Column(db.String, primary_key=True)
    incidentId = db.Column(db.String)
    request = db.Column(db.String)
    requestedBy = db.Column(db.String)
    created_at = db.Column(db.String)

class TrainingRequest(db.Model):
    id = db.Column(db.String, primary_key=True)
    topic = db.Column(db.String)
    details = db.Column(db.String)
    requestedBy = db.Column(db.String)
    created_at = db.Column(db.String)

class ContactMessage(db.Model):
    id = db.Column(db.String, primary_key=True)
    name = db.Column(db.String)
    email = db.Column(db.String)
    phone = db.Column(db.String)
    subject = db.Column(db.String)
    message = db.Column(db.String)
    created_at = db.Column(db.String)

# ------------------------------------------------------
# CREATE TABLES SAFELY
# ------------------------------------------------------
with app.app_context():
    db.create_all()

    # --------------------------------------------------
    # CREATE DEFAULT ADMIN IF NONE EXISTS
    # --------------------------------------------------
    if not User.query.filter_by(role="admin").first():
        admin_user = User(
            id=str(uuid.uuid4()),
            firstName="Admin",
            lastName="Fire",
            email="suufirefighter22@gmail.com",
            password=generate_password_hash("adminpass"),
            role="admin",
            status="active",
            created_at=datetime.utcnow().isoformat()
        )
        db.session.add(admin_user)
        db.session.commit()
        print("Admin user created: suufirefighter22@gmail.com / adminpass")

# ------------------------------------------------------
# JWT FUNCTIONS
# ------------------------------------------------------
def generate_token(user):
    payload = {
        "id": user.id,
        "role": user.role,
        "exp": datetime.utcnow() + timedelta(days=3)
    }
    return jwt.encode(payload, app.config["SECRET_KEY"], algorithm="HS256")

def decode_token(token):
    try:
        return jwt.decode(token, app.config["SECRET_KEY"], algorithms=["HS256"])
    except:
        return None

# ------------------------------------------------------
# AUTH DECORATORS
# ------------------------------------------------------
def auth_required(role=None):
    def wrapper(f):
        @wraps(f)
        def decorated(*args, **kwargs):
            token = request.headers.get("Authorization")
            if not token:
                return jsonify({"error": "Missing Authorization token"}), 401

            if token.startswith("Bearer "):
                token = token.split(" ")[1]

            data = decode_token(token)
            if not data:
                return jsonify({"error": "Invalid or expired token"}), 401

            if role and data["role"] != role:
                return jsonify({"error": f"{role.capitalize()}s only"}), 403

            request.user_id = data["id"]
            request.user_role = data["role"]
            return f(*args, **kwargs)
        return decorated
    return wrapper

# ------------------------------------------------------
# SIGNUP
# ------------------------------------------------------
@app.route("/api/signup", methods=["POST"])
def signup():
    data = request.json or {}

    if User.query.filter_by(email=data["email"]).first():
        return jsonify({"error": "Email already registered"}), 400

    new_user = User(
        id=str(uuid.uuid4()),
        firstName=data["firstName"],
        lastName=data["lastName"],
        email=data["email"].lower(),
        password=generate_password_hash(data["password"]),
        phoneNumber=data.get("phoneNumber"),
        stationName=data.get("stationName"),
        badgeNumber=data.get("badgeNumber"),
        stationCode=data.get("stationCode"),
        city=data.get("city"),
        rank=data.get("rank", "Firefighter"),
        role="user",
        status="active",
        created_at=datetime.utcnow().isoformat()
    )

    db.session.add(new_user)
    db.session.commit()
    send_welcome_email(new_user.email, new_user.firstName)

    return jsonify({"message": "Registration successful"}), 201

# ------------------------------------------------------
# LOGIN
# ------------------------------------------------------
@app.route("/api/login", methods=["POST"])
def login():
    data = request.json or {}
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    role = data.get("role", "user")

    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400

    user = User.query.filter_by(email=email).first()

    if not user or not check_password_hash(user.password, password):
        return jsonify({"error": "Invalid email or password"}), 401

    if role == "admin" and user.role != "admin":
        return jsonify({"error": "Invalid email or password"}), 401

    token = generate_token(user)
    redirect = "/dashboard/trainingdashboard" if user.role == "admin" else "/dashboard/operationsdashboard"

    return jsonify({
        "authToken": token,
        "role": user.role,
        "email": user.email,
        "name": f"{user.firstName} {user.lastName}",
        "redirect": redirect
    })

# ------------------------------------------------------
# CONTACT FORM
# ------------------------------------------------------
@app.route("/api/contact", methods=["POST"])
def contact():
    data = request.json or {}

    new_msg = ContactMessage(
        id=str(uuid.uuid4()),
        name=data["name"],
        email=data["email"],
        phone=data.get("phone"),
        subject=data["subject"],
        message=data["message"],
        created_at=datetime.utcnow().isoformat()
    )
    db.session.add(new_msg)
    db.session.commit()

    return jsonify({"message": "Message received"}), 201

# ------------------------------------------------------
# EMERGENCY REPORT
# ------------------------------------------------------
@app.route("/api/emergency-report", methods=["POST"])
@auth_required()
def emergency_report():
    data = request.json or {}

    report = EmergencyReport(
        id=str(uuid.uuid4()),
        reportType=data["reportType"],
        description=data["description"],
        location=data["location"],
        reportedBy=data.get("reportedBy", "Anonymous"),
        priority=data.get("priority", "Medium"),
        severity=data.get("severity", "Moderate"),
        created_at=datetime.utcnow().isoformat()
    )
    db.session.add(report)
    db.session.commit()

    return jsonify({"message": "Emergency report submitted"}), 201

@app.route("/api/emergency-report/all", methods=["GET"])
@auth_required(role="admin")
def all_emergencies():
    reports = EmergencyReport.query.all()
    return jsonify([{
        "id": r.id,
        "reportType": r.reportType,
        "description": r.description,
        "location": r.location,
        "priority": r.priority,
        "severity": r.severity,
        "reportedBy": r.reportedBy,
        "created_at": r.created_at
    } for r in reports])

# ------------------------------------------------------
# OVERVIEW / INQUIRY
# ------------------------------------------------------
@app.route("/api/inquiry", methods=["POST"])
@auth_required()
def inquiry():
    data = request.json or {}

    entry = OverviewRequest(
        id=str(uuid.uuid4()),
        subject=data.get("subject", "No subject"),
        message=data["message"],
        userEmail=data.get("email", "Unknown"),
        created_at=datetime.utcnow().isoformat()
    )
    db.session.add(entry)
    db.session.commit()

    return jsonify({"message": "Inquiry submitted"}), 201

@app.route("/api/overview-request/all", methods=["GET"])
@auth_required(role="admin")
def all_overview():
    entries = OverviewRequest.query.all()
    return jsonify([{
        "id": e.id,
        "subject": e.subject,
        "message": e.message,
        "userEmail": e.userEmail,
        "created_at": e.created_at
    } for e in entries])

# ------------------------------------------------------
# TRAINING REQUEST
# ------------------------------------------------------
@app.route("/api/training-request", methods=["POST"])
@auth_required()
def training_request():
    data = request.json or {}

    entry = TrainingRequest(
        id=str(uuid.uuid4()),
        topic=data["topic"],
        details=data["details"],
        requestedBy=data.get("requestedBy", "Anonymous"),
        created_at=datetime.utcnow().isoformat()
    )
    db.session.add(entry)
    db.session.commit()

    return jsonify({"message": "Training request submitted"}), 201

@app.route("/api/training-request/all", methods=["GET"])
@auth_required(role="admin")
def training_all():
    entries = TrainingRequest.query.all()
    return jsonify([{ 
        "id": t.id,
        "topic": t.topic,
        "details": t.details,
        "requestedBy": t.requestedBy,
        "created_at": t.created_at 
    } for t in entries])

# ------------------------------------------------------
# ADMIN: ALL DATA
# ------------------------------------------------------
@app.route("/api/admin/all-reports", methods=["GET"])
@auth_required(role="admin")
def all_reports():
    return jsonify({
        "emergency_reports": [e.__dict__ for e in EmergencyReport.query.all()],
        "overview_requests": [o.__dict__ for o in OverviewRequest.query.all()],
        "unit_statuses": [u.__dict__ for u in UnitStatus.query.all()],
        "incident_logs": [i.__dict__ for i in IncidentLog.query.all()],
        "training_requests": [t.__dict__ for t in TrainingRequest.query.all()],
        "contact_messages": [c.__dict__ for c in ContactMessage.query.all()]
    })

# ------------------------------------------------------
# RUN SERVER
# ------------------------------------------------------
if __name__ == "__main__":
    app.run(debug=True)
