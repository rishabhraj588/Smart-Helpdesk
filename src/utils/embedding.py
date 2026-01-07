import numpy as np
from sentence_transformers import SentenceTransformer

# Load embedding model once (efficient)
_model = SentenceTransformer("all-MiniLM-L6-v2")

def embed_text(text: str) -> np.ndarray:
    """
    Converts input text into a vector embedding.

    Args:
        text (str): Input text

    Returns:
        np.ndarray: 384-dimensional embedding vector
    """
    embedding = _model.encode(text)
    return np.array(embedding, dtype="float32")