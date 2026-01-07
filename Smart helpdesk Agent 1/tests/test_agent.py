from agent.decision_routing import handle_query

def test_basic_query():
    response = handle_query("How do I reset my password?")
    assert "reset" in response.lower()