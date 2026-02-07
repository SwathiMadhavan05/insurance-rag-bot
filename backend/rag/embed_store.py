from sentence_transformers import SentenceTransformer
import json
import numpy as np
import faiss

# FREE local embeddings (no OpenAI needed)
model = SentenceTransformer('all-MiniLM-L6-v2')

def embed_texts(texts):
    embeddings = model.encode(texts)
    return embeddings.astype('float32')

def build_and_save_index(chunks, index_path, meta_path):
    vectors = embed_texts(chunks)
    dim = vectors.shape[1]
    index = faiss.IndexFlatIP(dim)
    index.add(vectors)
    faiss.write_index(index, index_path)
    
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump({"chunks": chunks}, f, ensure_ascii=False, indent=2)

def load_index(index_path, meta_path):
    index = faiss.read_index(index_path)
    with open(meta_path, "r", encoding="utf-8") as f:
        meta = json.load(f)
    return index, meta["chunks"]
