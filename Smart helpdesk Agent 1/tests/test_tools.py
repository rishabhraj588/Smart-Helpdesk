from tools.ticket_tool import create_ticket
from tools.troubleshooting import troubleshoot_issue

def test_ticket_creation():
    ticket = create_ticket("Internet not working", "high")
    assert ticket["status"] == "open"

def test_troubleshooting():
    response = troubleshoot_issue("internet issue")
    assert "router" in response.lower()