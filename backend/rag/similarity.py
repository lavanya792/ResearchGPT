from rag.insights import generate_insights

from difflib import SequenceMatcher


def compare_similarity(
    paper1,
    paper2
):

    p1 = generate_insights(paper1)

    p2 = generate_insights(paper2)

    text1 = " ".join(
        str(v)
        for v in p1.values()
    )

    text2 = " ".join(
        str(v)
        for v in p2.values()
    )

    score = round(
        SequenceMatcher(
            None,
            text1,
            text2
        ).ratio() * 100,
        2
    )

    return {

        "paper1": paper1,

        "paper2": paper2,

        "similarity_score": score
    }