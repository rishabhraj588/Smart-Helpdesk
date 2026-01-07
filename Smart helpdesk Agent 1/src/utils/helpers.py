import uuid
from datetime import datetime

def generate_ticket_id():
    return str(uuid.uuid4())

def current_timestamp():
    return datetime.utcnow().isoformat()

def normalize_text(text: str) -> str:
    return text.strip().lower()