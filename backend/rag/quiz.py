from rag.retriever import get_retriever
from rag.llm import llm

def generate_quiz(paper):

    retriever = get_retriever(paper)

    docs = retriever.invoke(
        "Generate quiz questions"
    )

    context = "\n\n".join(
        [doc.page_content for doc in docs]
    )

    prompt = f"""
Generate 5 MCQs from this paper.

Context:
{context}

Return:
Question
4 options
Correct answer
"""

    response = llm.invoke(prompt)

    return response.content