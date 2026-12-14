import os

from rag.qa_chain import ask_question


def generate_insights(paper):

    path = f"chroma_db/{paper}"

    if not os.path.exists(path):

        return {
            "error": "Paper not found"
        }

    return {

        "objective":
            ask_question(
                "What is the objective of this research paper?",
                paper
            ),

        "dataset":
            ask_question(
                "Which dataset or datasets are used in this paper?",
                paper
            ),

        "methodology":
            ask_question(
                "What methodology, architecture, model, or approach is proposed in this paper?",
                paper
            ),

        "results":
            ask_question(
                "What are the main results and findings of this research paper?",
                paper
            ),

        "limitations":
            ask_question(
                "What limitations, challenges, or drawbacks are mentioned in this paper?",
                paper
            ),

        "future_work":
            ask_question(
                "What future work or improvements are suggested by the authors?",
                paper
            ),

    }