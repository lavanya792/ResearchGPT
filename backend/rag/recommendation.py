from rag.qa_chain import ask_question


def recommend_related_papers(paper):

    topic = ask_question(
        "What is the main research topic of this paper?",
        paper
    )

    methodology = ask_question(
        "What methodology is proposed in this paper?",
        paper
    )

    keywords = ask_question(
        "What are the important keywords of this paper?",
        paper
    )

    recommendations = [
        f"Recent papers on {topic}",
        f"Survey papers on {topic}",
        f"{methodology} based research papers",
        f"State-of-the-art methods for {topic}",
        f"Benchmark datasets for {topic}",
        f"Review articles on {topic}",
        f"Future trends in {topic}"
    ]

    return {
        "topic": topic,
        "methodology": methodology,
        "keywords": keywords,
        "recommended_searches": recommendations
    }