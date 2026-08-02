import pandas as pd

df = pd.read_csv("spam.csv", encoding="latin-1")

# Keep only needed columns
df = df[["v1", "v2"]]
df.columns = ["label", "text"]

# Convert to our format
data = []

for _, row in df.iterrows():
    text = row["text"]
    label = row["label"]

    urgency = 1 if "now" in text.lower() or "urgent" in text.lower() else 0
    fear = 1 if "blocked" in text.lower() or "warning" in text.lower() else 0
    reward = 1 if "win" in text.lower() or "prize" in text.lower() else 0
    authority = 1 if "bank" in text.lower() or "government" in text.lower() else 0

    data.append([text, urgency, fear, reward, authority])

new_df = pd.DataFrame(data, columns=["text", "urgency", "fear", "reward", "authority"])

new_df.to_csv("final_data.csv", index=False)

print("✅ Dataset prepared!")