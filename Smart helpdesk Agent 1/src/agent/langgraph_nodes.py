from utils.nlp_utils import classify_text
from tools.kb_retrieval import search_kb
from tools.troubleshooting import troubleshoot_issue

def understand_query(query):
    return query.lower()

def classify_issue(intent):
    if "error" in intent or "not working" in intent:
        return "troubleshooting"
    return "knowledge"

def retrieve_knowledge(query):
    return search_kb(query)

def troubleshoot(query):
    return troubleshoot_issue(query)

def generate_response(query, context):
    return f"Based on your issue, here is the solution:\n{context}"

def verify_resolution(response):
    return True