from utils.helpers import generate_ticket_id, current_timestamp

tickets_db = []

def create_ticket(issue: str, priority: str = "medium"):
    ticket = {
        "ticket_id": generate_ticket_id(),
        "issue": issue,
        "priority": priority,
        "status": "open",
        "created_at": current_timestamp()
    }
    tickets_db.append(ticket)
    return ticket

def get_all_tickets():
    return tickets_db