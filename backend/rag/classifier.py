from rag.qa_chain import ask_question

def classify_paper(paper):

    return {

        "domain": ask_question(
            "Which research domain does this paper belong to?",
            paper
        ),

        "subdomain": ask_question(
            "Which subdomain does this paper belong to?",
            paper
        ),

        "research_type": ask_question(
            "Is this theoretical, experimental, survey, review, or applied research?",
            paper
        ),

        "difficulty": ask_question(
            "Rate the difficulty level as Beginner, Intermediate, Advanced, or Expert.",
            paper
        )
    }