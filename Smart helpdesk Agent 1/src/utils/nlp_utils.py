from sklearn.feature_extraction.text import TfidfVectorizer

vectorizer = TfidfVectorizer()

def classify_text(text: str) -> str:
    """
    Simple rule + NLP-based intent classifier
    """
    text = text.lower()

    if any(word in text for word in ["error", "issue", "problem", "not working"]):
        return "troubleshooting"
    if any(word in text for word in ["how", "what", "where", "help"]):
        return "knowledge"
    return "general"