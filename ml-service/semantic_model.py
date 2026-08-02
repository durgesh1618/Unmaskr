from sentence_transformers import SentenceTransformer, util

# load model
model = SentenceTransformer('all-MiniLM-L6-v2')

# reference patterns (VERY IMPORTANT)
patterns = {
    "urgency": [
        "act fast", "urgent action required", "immediately respond",
        "limited time", "do it now"
    ],
    "reward": [
        "win money", "earn cash", "get reward", "free prize",
        "bonus offer"
    ],
    "fear": [
        "account blocked", "legal action", "security warning",
        "your account is at risk"
    ],
    "authority": [
        "bank notice", "government message", "official alert"
    ]
}

# encode patterns
pattern_embeddings = {
    key: model.encode(value, convert_to_tensor=True)
    for key, value in patterns.items()
}

def semantic_predict(text):
    text_embedding = model.encode(text, convert_to_tensor=True)

    scores = {}

    for category, embeddings in pattern_embeddings.items():
        similarity = util.cos_sim(text_embedding, embeddings)
        max_score = similarity.max().item()
        scores[category] = max_score

    return scores