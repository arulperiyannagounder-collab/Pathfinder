import math
from typing import List, Dict, Any
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

class VectorService:
    """
    Provides semantic search and similarity retrieval for learning resources.
    Uses TF-IDF / Cosine similarity locally with pluggable embedding backends.
    """
    def __init__(self):
        self.vectorizer = TfidfVectorizer(stop_words="english")
        self.corpus_docs: List[str] = []
        self.resource_ids: List[str] = []
        self.fitted = False

    def index_resources(self, resources: List[Dict[str, Any]]):
        if not resources:
            return
        
        self.corpus_docs = []
        self.resource_ids = []
        
        for r in resources:
            doc = f"{r.get('title', '')} {r.get('description', '')} {' '.join(r.get('skills', []))} {' '.join(r.get('tags', []))}"
            self.corpus_docs.append(doc)
            self.resource_ids.append(r.get("id"))
            
        self.tfidf_matrix = self.vectorizer.fit_transform(self.corpus_docs)
        self.fitted = True

    def search_similar(self, query: str, top_k: int = 5) -> List[Dict[str, Any]]:
        if not self.fitted or not self.corpus_docs:
            return []
        
        query_vec = self.vectorizer.transform([query])
        similarities = cosine_similarity(query_vec, self.tfidf_matrix).flatten()
        
        ranked_indices = similarities.argsort()[::-1][:top_k]
        
        results = []
        for idx in ranked_indices:
            score = float(similarities[idx])
            if score > 0.05:
                results.append({
                    "resource_id": self.resource_ids[idx],
                    "similarity_score": round(score, 4)
                })
        return results

vector_service = VectorService()
