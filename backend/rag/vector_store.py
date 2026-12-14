from langchain_community.vectorstores import Chroma
from rag.embeddings import get_embedding_model

def create_vector_store(chunks, paper_name):

    embedding_model = get_embedding_model()

    persist_directory = f"chroma_db/{paper_name}"

    vector_store = Chroma.from_documents(
        documents=chunks,
        embedding=embedding_model,
        persist_directory=persist_directory
    )

    return vector_store