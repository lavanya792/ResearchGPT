from rag.qa_chain import ask_question

def generate_graph(paper):

    return {

        "dataset":
        ask_question(
            "Which dataset is used?",
            paper
        ),

        "preprocessing":
        ask_question(
            "What preprocessing is performed?",
            paper
        ),

        "model":
        ask_question(
            "Which model is proposed?",
            paper
        ),

        "evaluation":
        ask_question(
            "Which evaluation metrics are used?",
            paper
        ),

        "results":
        ask_question(
            "What are the main results?",
            paper
        )
    }