from fastapi import FastAPI
from pydantic import BaseModel
import torch
from transformers import DistilBertTokenizer, DistilBertForSequenceClassification
from semantic_model import semantic_predict

app = FastAPI()

# Load trained model
tokenizer = DistilBertTokenizer.from_pretrained("model")
model = DistilBertForSequenceClassification.from_pretrained("model")

class TextInput(BaseModel):
    text: str

@app.post("/predict")
def predict(data: TextInput):
    inputs = tokenizer(data.text, return_tensors="pt", truncation=True, padding=True)

    # ✅ Disable gradients (VERY IMPORTANT for performance)
    with torch.no_grad():
        outputs = model(**inputs)
        bert_probs = torch.sigmoid(outputs.logits).numpy()[0]

    # Semantic prediction
    semantic_scores = semantic_predict(data.text)

    # 🔥 Combine both (weighted)
    final = {
        "urgency": float(0.6 * bert_probs[0] + 0.4 * semantic_scores["urgency"]),
        "fear": float(0.6 * bert_probs[1] + 0.4 * semantic_scores["fear"]),
        "reward": float(0.6 * bert_probs[2] + 0.4 * semantic_scores["reward"]),
        "authority": float(0.6 * bert_probs[3] + 0.4 * semantic_scores["authority"]),
    }

    return final