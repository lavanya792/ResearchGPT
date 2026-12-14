from rag.qa_chain import ask_question


def review_paper(paper):

    return {

        "strengths":
        ask_question(
            "What are the strengths of this paper?",
            paper
        ),

        "weaknesses":
        ask_question(
            "What are the weaknesses of this paper?",
            paper
        ),

        "novelty":
        ask_question(
            "Rate the novelty of this paper from 1 to 10 and explain.",
            paper
        ),

        "technical_depth":
        ask_question(
            "Rate the technical depth from 1 to 10 and explain.",
            paper
        ),

        "publication_readiness":
        ask_question(
            "Is this paper ready for publication? Explain.",
            paper
        )
    }