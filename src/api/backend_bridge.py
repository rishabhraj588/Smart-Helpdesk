import sys
from pathlib import Path

# Add src to path
ROOT = Path(__file__).resolve().parents[2]
sys.path.append(str(ROOT / "src"))

from agent.decision_routing import handle_query

def process_query(user_query: str) -> str:
    return handle_query(user_query)