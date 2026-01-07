from agent.langgraph_nodes import (
    understand_query,
    classify_issue,
    retrieve_knowledge,
    troubleshoot,
    generate_response,
    verify_resolution
)

def handle_query(user_query: str):
    intent = understand_query(user_query)
    issue_type = classify_issue(intent)

    if issue_type == "knowledge":
        context = retrieve_knowledge(user_query)
    else:
        context = troubleshoot(user_query)

    response = generate_response(user_query, context)
    resolved = verify_resolution(response)

    return response if resolved else "Issue escalated to human support."