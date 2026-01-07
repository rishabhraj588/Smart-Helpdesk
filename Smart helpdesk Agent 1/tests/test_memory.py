from agent.memory_manager import save_interaction, get_memory

def test_memory_storage():
    save_interaction("test query", "test response")
    memory = get_memory()
    assert len(memory) > 0
    assert memory[-1][0] == "test query"