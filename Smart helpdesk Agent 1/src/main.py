from agent.decision_routing import handle_query

def main():
    print("🤖 Smart Helpdesk Agent Started")
    while True:
        query = input("\nUser: ")
        if query.lower() in ["exit", "quit"]:
            break
        response = handle_query(query)
        print("Agent:", response)

if __name__ == "__main__":
    main()