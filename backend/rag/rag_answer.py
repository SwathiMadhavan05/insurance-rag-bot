import numpy as np
import faiss
from sentence_transformers import SentenceTransformer
import os

model = SentenceTransformer('all-MiniLM-L6-v2')
EMBED_MODEL = model

def embed_query(query: str):
    vec = model.encode([query]).astype('float32')
    faiss.normalize_L2(vec)
    return vec

def retrieve(query, index, chunks, k=4):
    qvec = embed_query(query)
    _, ids = index.search(qvec, k)
    results = [chunks[i] for i in ids[0] if i != -1]
    return results

def generate_answer(user_question, retrieved_chunks):
    # Simple keyword-based answer (FREE - no LLM needed)
    context = "\n\n".join(retrieved_chunks)
    
    if "claim" in user_question.lower():
        return "Call our claims line at 1-800-INSURE or submit through the portal. Keep photos and receipts."
    elif "deductible" in user_question.lower():
        return "The deductible is the amount you pay out of pocket before insurance starts paying."
    elif "driver" in user_question.lower():
        return "Provide name, DOB, license number, and effective date. We'll send a quote."
    else:
        return f"Based on policy info: {context[:200]}..."
