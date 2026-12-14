from rag.qa_chain import ask_question


def compare_papers(
    paper1,
    paper2
):

    comparison = {
        "objective": {
            paper1: ask_question(
                "What is the objective of this paper?",
                paper1
            ),
            paper2: ask_question(
                "What is the objective of this paper?",
                paper2
            )
        },

        "dataset": {
            paper1: ask_question(
                "Which dataset is used in this paper?",
                paper1
            ),
            paper2: ask_question(
                "Which dataset is used in this paper?",
                paper2
            )
        },

        "methodology": {
            paper1: ask_question(
                "What methodology is proposed?",
                paper1
            ),
            paper2: ask_question(
                "What methodology is proposed?",
                paper2
            )
        },

        "results": {
            paper1: ask_question(
                "What are the key results?",
                paper1
            ),
            paper2: ask_question(
                "What are the key results?",
                paper2
            )
        },

        "future_work": {
            paper1: ask_question(
                "What future work is suggested?",
                paper1
            ),
            paper2: ask_question(
                "What future work is suggested?",
                paper2
            )
        }
    }

    return comparison