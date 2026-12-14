from rag.retriever import get_retriever
from rag.llm import llm

def ask_question(question, paper_name):

    retriever = get_retriever(
        paper_name
    )

    docs = retriever.invoke(question)

    context = "\n\n".join(
        [doc.page_content for doc in docs]
    )

    prompt = f"""
Answer only from the provided context.

Context:
{context}

Question:
{question}
"""

    response = llm.invoke(prompt)
    answer = str(response.content)

    return answer

    return response.content