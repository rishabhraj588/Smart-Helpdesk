import faiss
import numpy as np
from utils.embeddings import embed_text

index = faiss.IndexFlatL2(384)
documents = ["Reset your password via settings.", "Check network connection."]

for doc in documents:
    index.add(np.array([embed_text(doc)]))

def search_kb(query):
    vector = np.array([embed_text(query)])
    _, idx = index.search(vector, 1)
    return documents[idx[0][0]]