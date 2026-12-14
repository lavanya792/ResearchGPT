from langchain_chroma import Chroma

from rag.embeddings import get_embedding_model


def get_retriever(paper_name):

    embedding_model = get_embedding_model()

    vector_store = Chroma(
        persist_directory=f"chroma_db/{paper_name}",
        embedding_function=embedding_model,
    )

    return vector_store.as_retriever(
        search_kwargs={"k": 3}
    )