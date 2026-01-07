memory_store = []

def save_interaction(query, response):
    memory_store.append((query, response))

def get_memory():
    return memory_store