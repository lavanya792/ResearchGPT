from rag.retriever import get_retriever
from rag.llm import llm

def summarize_paper(paper_name):

    retriever = get_retriever(
        paper_name
    )

    docs = retriever.invoke(
        "Give me a summary of this paper"
    )

    context = "\n\n".join(
        [doc.page_content for doc in docs]
    )

    prompt = f"""
Summarize this research paper.

Context:
{context}

Provide:
1. Objective
2. Methodology
3. Results
4. Conclusion
"""

    response = llm.invoke(prompt)

    return response.content