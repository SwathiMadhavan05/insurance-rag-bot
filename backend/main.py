from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
import numpy as np

app = FastAPI(title="Lia - Insurance AI", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

# COMPLETE Insurance Knowledge Base
INSURANCE_DATA = [
    "Health insurance claims process: 1) Fill claim form 2) Attach medical bills 3) Policy document 4) Doctor's prescription 5) Discharge summary. Submit within 30 days.",
    "Car insurance types: Comprehensive (accidents + theft), Third-party only (mandatory), Own damage only. NCB discount up to 50% for claim-free years.",
    "Life insurance policies: Term life (pure protection), Whole life (lifetime coverage + savings), ULIP (investment + insurance), Money-back (periodic returns).",
    "Claim settlement ratio: Policybazaar 99%, HDFC Ergo 98%, ICICI Lombard 97%. Higher ratio = better insurer reliability.",
    "Cashless treatment available at 10,000+ network hospitals for health insurance. Reimbursement for non-network hospitals.",
    "Car insurance documents needed: FIR, policy copy, DL, RC, photos of damage, repair bills, driving license.",
    "Health insurance waiting period: 30 days initial, 2-4 years pre-existing diseases, 1 year maternity.",
    "Free look period: 15 days for life insurance, 30 days health insurance to review and cancel policy.",
    "No Claim Bonus increases premium discount by 20% each claim-free year, maximum 50% discount.",
    "IRDAI regulates all insurance companies in India. Check solvency ratio > 1.5 for financial stability.",
    "Health insurance claims typically require policy number, claim form, medical bills, doctor's report, and hospital discharge summary.",
    "Third-party insurance is mandatory for all vehicles in India, covers damage to others only.",
    "Term life insurance is cheapest option, covers only death benefit during policy term.",
    "Whole life insurance builds cash value over time, covers death benefit for lifetime."
]

# Load embedding model
model = SentenceTransformer('all-MiniLM-L6-v2')
embeddings = model.encode(INSURANCE_DATA)

@app.on_event("startup")
async def startup_event():
    print("🚀 Lia Insurance AI Backend ready!")
    print(f"📚 Loaded {len(INSURANCE_DATA)} insurance facts")

@app.post("/chat")
async def chat(request: ChatRequest):
    user_message = request.message.lower().strip()
    
    # 👋 SPECIAL GREETINGS
    greetings = ['hi', 'hello', 'hey', 'lia', 'hii', 'helloo']
    if any(greeting in user_message for greeting in greetings):
        return {
            "response": "Hey! 👋 I'm Lia, your insurance AI assistant. I can help you with claims, coverage, policies, and more! What insurance question do you have?"
        }
    
    # RAG - Find best matching insurance knowledge
    query_emb = model.encode([request.message])
    scores = np.dot(embeddings, query_emb.T).flatten()
    best_match_idx = np.argmax(scores)
    best_context = INSURANCE_DATA[best_match_idx]
    
    # Format professional response
    response = f"💡 {best_context}"
    
    print(f"🤖 Query: '{request.message}' → Match: '{best_context[:60]}...'")
    return {"response": response}

@app.get("/")
async def root():
    return {
        "status": "Lia Insurance AI Backend LIVE!", 
        "message": "Try asking about health claims, car insurance, or life coverage!",
        "lia_ready": True
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
