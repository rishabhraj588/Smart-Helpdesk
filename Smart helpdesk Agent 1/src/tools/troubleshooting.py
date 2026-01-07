def troubleshoot_issue(query):
    if "internet" in query:
        return "Please restart your router."
    if "login" in query:
        return "Try resetting your password."
    return "Please contact IT support."